# Azure 智能体网页会话

一个调用 Azure AI Foundry 智能体（Agent Service）的网页聊天应用，项目地址：
`https://4dev-resource.services.ai.azure.com/api/projects/4dev`

由两部分组成：

- **`index.html`** — 网页聊天界面：选择智能体、新建会话（thread）、发送消息并显示回复。
- **`server.py`** — 本地代理服务（Flask）。浏览器不能直接调用 Foundry 智能体 API（需要
  Entra ID Bearer Token，且服务端不开放 CORS），所以由它代为转发并管理凭据。

## 使用前提

1. 已安装 Python 3.9+ 和 [Azure CLI](https://learn.microsoft.com/cli/azure/install-azure-cli)。
2. 你的 Azure 账号在该 Foundry 项目上有 **Azure AI User**（或更高）角色。
3. 项目里已创建至少一个智能体（Agent），网页会自动列出供选择。

## 运行步骤

```bash
cd azure-agent-chat

# 1. 登录 Azure（首次或凭据过期时）
az login

# 2. 安装依赖
pip install -r requirements.txt

# 3. 启动服务
python server.py

# 4. 浏览器打开
#    http://localhost:8000
```

## 可选配置（环境变量）

| 变量 | 默认值 | 说明 |
|---|---|---|
| `PROJECT_ENDPOINT` | `https://4dev-resource.services.ai.azure.com/api/projects/4dev` | Foundry 项目地址 |
| `API_VERSION` | `v1` | Agent Service REST API 版本 |
| `PORT` | `8000` | 本地服务端口 |

例如换一个项目：

```bash
PROJECT_ENDPOINT="https://xxx.services.ai.azure.com/api/projects/yyy" python server.py
```

## 工作原理

```
浏览器 index.html
   │  fetch /api/agents /api/threads /api/chat
   ▼
server.py（Flask，DefaultAzureCredential 获取 token，scope: https://ai.azure.com/.default）
   │  Bearer Token + REST (api-version=v1)
   ▼
Azure AI Foundry Agent Service
   POST /threads                    创建会话
   POST /threads/{id}/messages      写入用户消息
   POST /threads/{id}/runs          运行智能体
   GET  /threads/{id}/runs/{rid}    轮询直到 completed
   GET  /threads/{id}/messages      取回最新回复
```

`DefaultAzureCredential` 会依次尝试环境变量（服务主体）、托管标识、Azure CLI 登录等方式，
本地开发时通常走 `az login` 的凭据。

## 常见问题

- **网页提示「获取智能体列表失败」/ 401/403**：先确认 `az login` 已登录，且账号在该项目上有
  Azure AI User 角色（在 Azure AI Foundry 门户 → 项目 → 访问控制中分配）。
- **回复超时**：`server.py` 中默认最长等待 120 秒，可按需调整。
- **想部署给他人使用**：把 `server.py` 部署到 Azure App Service / Container Apps 并启用托管标识，
  给该托管标识分配项目的 Azure AI User 角色即可，无需改代码。
