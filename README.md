# 派答 (PaiDa) - 企业级 AI 知识库管理系统

## 📖 项目简介

**派答 (PaiDa)** 是一个基于 **检索增强生成 (RAG)** 技术构建的企业级 AI 知识库管理系统。它旨在帮助企业和个人高效地管理私有知识数据，通过自然语言与知识库进行交互。

系统支持多租户架构，用户可以上传各种格式的文档，系统自动进行解析、分块和向量化索引。在查询时，系统结合语义检索与大模型生成能力，为用户提供基于私有数据的精准 AI 响应，有效解决了通用大模型在特定领域知识缺乏和幻觉问题。

## ✨ 核心特性

### 🧠 智能文档管理
- **多格式支持**: PDF、Word、Excel、PowerPoint、Markdown、TXT 等
- **分片上传**: 支持大文件分片上传和断点续传
- **自动解析**: 基于 Apache Tika 的智能文档内容提取
- **语义分块**: 保持上下文完整性的智能文本切分

### 🔍 混合检索机制
- **向量检索**: 基于 Elasticsearch 的语义相似度搜索
- **关键词检索**: 传统全文搜索与向量搜索结合
- **相关性排序**: 智能排序算法提升检索准确率

### 🏢 多租户架构
- **数据隔离**: 基于组织标签的完整数据隔离机制
- **权限控制**: 细粒度的用户权限管理体系
- **资源配额**: 支持按组织分配存储和计算资源

### 💬 智能对话体验
- **流式响应**: WebSocket 实现的实时打字机效果
- **上下文记忆**: 支持多轮对话上下文保持
- **会话管理**: 完整的对话历史记录和检索

## 🛠️ 技术栈

### 后端技术 (Backend)

| 技术领域 | 技术选型 | 版本 | 说明 |
| :--- | :--- | :--- | :--- |
| **核心框架** | Spring Boot | 3.4.2 | 基于 Java 17 |
| **数据库** | MySQL | 8.0 | 关系型数据存储 |
| **ORM 框架** | Spring Data JPA | 3.4.2 | 数据持久层框架 |
| **缓存** | Redis | 7.0+ | 高性能键值缓存 |
| **搜索引擎** | Elasticsearch | 8.10.0 | 向量检索与全文检索 |
| **消息队列** | Apache Kafka | 3.6+ | 异步解耦与削峰填谷 |
| **对象存储** | MinIO | RELEASE.2025-04-22 | 分布式文件存储 |
| **文档解析** | Apache Tika | 2.9.1 | 多格式文档内容提取 |
| **安全认证** | Spring Security + JWT | 6.3.0 | 认证与授权 |
| **AI 集成** | DeepSeek API | - | LLM 与 Embedding 服务 |
| **实时通信** | WebSocket | - | 响应式流式对话 |

### 前端技术 (Frontend)

| 技术领域 | 技术选型 | 说明 |
| :--- | :--- | :--- |
| **框架** | Vue 3 + TypeScript | 现代化前端框架 |
| **构建工具** | Vite | 快速构建和开发服务器 |
| **UI 组件库** | Naive UI | 企业级 UI 组件库 |
| **状态管理** | Pinia | Vue 官方状态管理 |
| **样式方案** | UnoCSS + SCSS | 原子化 CSS 框架 |
| **路由管理** | Vue Router | 单页面应用路由 |
| **HTTP 客户端** | Axios | RESTful API 调用 |
| **包管理** | pnpm | 快速、节省磁盘空间的包管理器 |

## 🏗️ 系统架构

### 整体架构图

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   前端应用层     │    │    API网关层     │    │   业务逻辑层     │
│  (Vue 3 + TS)   │◄──►│  (Spring Boot)   │◄──►│  (Service Layer) │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │                        │
                              ▼                        ▼
┌─────────────────┐    ┌─────────────────────────────────────────┐
│   数据存储层     │    │           外部服务集成层                 │
│  (MySQL+Redis)  │    │  (Elasticsearch+MinIO+Kafka+AI API)     │
└─────────────────┘    └─────────────────────────────────────────┘
```

### RAG 核心流程

1. **文档处理阶段**
   ```
   文档上传 → 格式验证 → Tika解析 → 语义分块 → 向量化 → 索引存储
   ```

2. **检索生成阶段**
   ```
   用户提问 → 查询向量化 → 混合检索 → 相关文档筛选 → Prompt组装 → LLM生成 → 流式响应
   ```

### 微服务模块划分

- **用户服务**: 认证、授权、用户管理
- **文档服务**: 文档上传、解析、存储管理
- **检索服务**: 向量检索、混合搜索
- **对话服务**: 会话管理、流式响应
- **任务服务**: 异步任务处理、消息队列

## 🚀 快速开始

### 前置环境要求

请确保本地或服务器已安装以下环境：

- **Java**: 17+
- **Maven**: 3.8+
- **Node.js**: 18+
- **pnpm**: 8.7+
- **Docker**: 20.10+ (推荐用于中间件部署)

### 中间件部署 (Docker Compose)

项目提供了完整的 Docker Compose 配置，一键启动所有依赖服务：

```bash
# 进入文档目录
cd docs

# 启动所有中间件服务
docker-compose up -d
```

启动的服务包括：
- MySQL 8.0 (端口: 3306)
- Redis (端口: 6379)
- MinIO (端口: 19000/19001)
- Elasticsearch (端口: 9200)
- Kafka + Zookeeper

### 后端启动

1. **配置数据库**
   ```sql
   -- 创建数据库
   CREATE DATABASE smart_pai CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. **配置应用属性**
   ```yaml
   # application.yml
   spring:
     datasource:
       url: jdbc:mysql://localhost:3306/smart_pai
       username: root
       password: your_password
   ```

3. **启动应用**
   ```bash
   # 使用 Maven 编译并运行
   mvn clean compile
   mvn spring-boot:run
   
   # 或直接运行主类
   java -jar target/SmartPAI-0.0.1-SNAPSHOT.jar
   ```

### 前端启动

1. **安装依赖**
   ```bash
   cd frontend
   pnpm install
   ```

2. **配置环境变量**
   ```bash
   # .env 文件
   VITE_API_BASE_URL=http://localhost:8080
   VITE_WS_BASE_URL=ws://localhost:8080
   ```

3. **启动开发服务器**
   ```bash
   pnpm run dev
   ```

4. **构建生产版本**
   ```bash
   pnpm run build
   ```

## 📁 项目结构

### 后端项目结构

```
src/main/java/com/kunkuns/smartpai/
├── client/           # 外部API客户端 (AI模型接口等)
├── config/           # 全局配置类
├── consumer/         # Kafka消费者 (处理文档异步解析)
├── controller/       # REST API 接口层
├── entity/           # 数据库实体
├── handler/          # WebSocket 处理器 (实时对话)
├── repository/       # DAO 层 (Spring Data JPA)
├── service/          # 核心业务逻辑层
└── utils/            # 通用工具类
```

### 前端项目结构

```
frontend/
├── packages/         # 模块化包管理
│   ├── alova/        # HTTP 客户端封装
│   ├── axios/        # Axios 配置
│   ├── hooks/        # 自定义 Hooks
│   ├── materials/    # UI 组件库
│   └── utils/        # 工具函数
├── public/           # 静态资源
└── src/              # 源代码
    ├── api/          # API 接口
    ├── components/   # 通用组件
    ├── layouts/      # 布局组件
    ├── router/       # 路由配置
    ├── stores/       # 状态管理
    └── views/        # 页面视图
```

## 🔧 配置说明

### 核心配置文件

#### 后端配置 (application.yml)

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/smart_pai
    username: root
    password: your_password
  
  elasticsearch:
    uris: http://localhost:9200
    
  redis:
    host: localhost
    port: 6379

ai:
  deepseek:
    api-key: your_deepseek_api_key
    base-url: https://api.deepseek.com
```

#### 前端配置 (.env)

```env
# API 基础地址
VITE_API_BASE_URL=http://localhost:8080

# WebSocket 地址
VITE_WS_BASE_URL=ws://localhost:8080

# 应用标题
VITE_APP_TITLE=PaiDa
```

## 🧪 开发指南

### 代码规范

- **后端**: 遵循 Spring Boot 最佳实践，使用 Lombok 简化代码
- **前端**: 使用 ESLint + Prettier 统一代码风格
- **提交规范**: 使用 Conventional Commits 规范

### 测试指南

```bash
# 后端测试
mvn test

# 前端测试
pnpm run test

# 代码质量检查
pnpm run lint
pnpm run typecheck
```

### 数据库迁移

项目使用 JPA 自动生成表结构，首次启动时会自动创建所有必要的表。

## 📊 性能优化

### 缓存策略
- **Redis 缓存**: 用户会话、热点数据、向量索引缓存
- **本地缓存**: 配置信息、组织标签等静态数据

### 异步处理
- **Kafka 消息队列**: 文档解析、向量化等耗时操作
- **线程池优化**: 合理配置核心线程数和队列容量

### 搜索优化
- **索引优化**: Elasticsearch 索引分片和副本配置
- **查询优化**: 结合向量搜索和关键词搜索提升召回率

## 🔒 安全特性

### 认证授权
- **JWT Token**: 无状态认证机制
- **Spring Security**: 完整的权限控制框架
- **多租户隔离**: 基于组织标签的数据隔离

### 数据安全
- **文件加密**: MinIO 服务端加密
- **传输安全**: HTTPS/TLS 加密传输
- **访问控制**: 基于角色的访问控制 (RBAC)

## 🚢 部署方案

### 开发环境部署

使用 Docker Compose 快速搭建开发环境：

```bash
cd docs
docker-compose -f docker-compose-dev.yml up -d
```

### 生产环境部署

#### 传统部署
1. 构建后端 Jar 包
2. 构建前端静态资源
3. 配置 Nginx 反向代理
4. 使用 systemd 管理服务

#### 容器化部署
```dockerfile
# 使用多阶段构建
FROM openjdk:17-jdk-slim as backend
FROM nginx:alpine as frontend
```

#### 云原生部署
- **Kubernetes**: 使用 Helm Chart 部署
- **服务网格**: Istio 流量管理
- **监控告警**: Prometheus + Grafana

## 🤝 贡献指南

我们欢迎任何形式的贡献！请遵循以下步骤：

1. **Fork 项目**
2. **创建特性分支** (`git checkout -b feature/AmazingFeature`)
3. **提交更改** (`git commit -m 'Add some AmazingFeature'`)
4. **推送到分支** (`git push origin feature/AmazingFeature`)
5. **开启 Pull Request**

### 开发规范

- 遵循项目的代码风格
- 确保所有测试通过
- 更新相关文档
- 添加适当的注释

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

感谢以下开源项目为 PaiDa 提供的技术支持：

- [Spring Boot](https://spring.io/projects/spring-boot)
- [Vue.js](https://vuejs.org/)
- [Elasticsearch](https://www.elastic.co/)
- [Apache Tika](https://tika.apache.org/)
- [DeepSeek](https://www.deepseek.com/)


---

<div align="center">

**派答 (PaiDa)** - 让知识管理更智能

</div>