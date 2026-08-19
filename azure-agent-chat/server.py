# -*- coding: utf-8 -*-
"""
Azure AI Foundry 智能体网页会话 - 本地代理服务

浏览器无法直接调用 Azure AI Foundry 智能体 API（需要 Entra ID Bearer Token，
且服务端不开放 CORS），因此由本服务代理：
  网页 (index.html)  →  本服务 (/api/*)  →  Azure AI Foundry Agent Service

运行前准备:
  1. az login                       # 登录 Azure（或配置服务主体环境变量）
  2. pip install -r requirements.txt
  3. python server.py
  4. 浏览器打开 http://localhost:8000

环境变量（均可选，有默认值）:
  PROJECT_ENDPOINT  项目地址，默认 https://4dev-resource.services.ai.azure.com/api/projects/4dev
  API_VERSION       Agent API 版本，默认 v1
  PORT              监听端口，默认 8000
"""

import os
import time

import requests
from azure.identity import DefaultAzureCredential
from flask import Flask, jsonify, request, send_from_directory

PROJECT_ENDPOINT = os.environ.get(
    "PROJECT_ENDPOINT",
    "https://4dev-resource.services.ai.azure.com/api/projects/4dev",
).rstrip("/")
API_VERSION = os.environ.get("API_VERSION", "v1")
TOKEN_SCOPE = "https://ai.azure.com/.default"
PORT = int(os.environ.get("PORT", "8000"))

app = Flask(__name__, static_folder=None)
credential = DefaultAzureCredential()

# 简单的 token 缓存，过期前 5 分钟刷新
_token_cache = {"token": None, "expires_on": 0}


def get_token():
    now = time.time()
    if _token_cache["token"] is None or now > _token_cache["expires_on"] - 300:
        access_token = credential.get_token(TOKEN_SCOPE)
        _token_cache["token"] = access_token.token
        _token_cache["expires_on"] = access_token.expires_on
    return _token_cache["token"]


def foundry(method, path, **kwargs):
    """调用 Foundry Agent REST API，返回 (json, status_code)。"""
    url = f"{PROJECT_ENDPOINT}{path}"
    params = kwargs.pop("params", {})
    params["api-version"] = API_VERSION
    headers = {"Authorization": f"Bearer {get_token()}"}
    resp = requests.request(method, url, headers=headers, params=params, timeout=60, **kwargs)
    try:
        body = resp.json()
    except ValueError:
        body = {"error": {"message": resp.text}}
    return body, resp.status_code


@app.get("/")
def home():
    return send_from_directory(os.path.dirname(os.path.abspath(__file__)), "index.html")


@app.get("/api/agents")
def list_agents():
    """列出项目下的所有智能体，供网页下拉选择。"""
    body, status = foundry("GET", "/assistants", params={"limit": 100})
    if status != 200:
        return jsonify(body), status
    agents = [
        {"id": a.get("id"), "name": a.get("name") or a.get("id"), "model": a.get("model")}
        for a in body.get("data", [])
    ]
    return jsonify({"agents": agents})


@app.post("/api/threads")
def create_thread():
    """新建一个会话（thread）。"""
    body, status = foundry("POST", "/threads", json={})
    if status != 200:
        return jsonify(body), status
    return jsonify({"thread_id": body.get("id")})


@app.post("/api/chat")
def chat():
    """向会话发送一条用户消息，运行智能体，等待完成后返回回复。"""
    data = request.get_json(force=True)
    thread_id = data.get("thread_id")
    agent_id = data.get("agent_id")
    message = (data.get("message") or "").strip()
    if not thread_id or not agent_id or not message:
        return jsonify({"error": {"message": "thread_id / agent_id / message 均不能为空"}}), 400

    body, status = foundry(
        "POST",
        f"/threads/{thread_id}/messages",
        json={"role": "user", "content": message},
    )
    if status != 200:
        return jsonify(body), status

    body, status = foundry(
        "POST",
        f"/threads/{thread_id}/runs",
        json={"assistant_id": agent_id},
    )
    if status != 200:
        return jsonify(body), status
    run_id = body.get("id")

    # 轮询运行状态，最长等待 120 秒
    deadline = time.time() + 120
    run_status = body.get("status")
    while run_status in ("queued", "in_progress", "requires_action") and time.time() < deadline:
        time.sleep(1)
        body, status = foundry("GET", f"/threads/{thread_id}/runs/{run_id}")
        if status != 200:
            return jsonify(body), status
        run_status = body.get("status")

    if run_status != "completed":
        err = (body.get("last_error") or {}).get("message") or f"运行未完成，状态: {run_status}"
        return jsonify({"error": {"message": err}}), 502

    body, status = foundry(
        "GET",
        f"/threads/{thread_id}/messages",
        params={"order": "desc", "limit": 10},
    )
    if status != 200:
        return jsonify(body), status

    for msg in body.get("data", []):
        if msg.get("role") == "assistant":
            parts = []
            for part in msg.get("content", []):
                if part.get("type") == "text":
                    parts.append(part.get("text", {}).get("value", ""))
            return jsonify({"reply": "\n".join(parts) or "(空回复)"})

    return jsonify({"error": {"message": "未找到智能体回复"}}), 502


if __name__ == "__main__":
    print(f"项目地址: {PROJECT_ENDPOINT}")
    print(f"浏览器打开: http://localhost:{PORT}")
    app.run(host="0.0.0.0", port=PORT, debug=False)
