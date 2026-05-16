# 星际网咖管理系统 (NetCafe Management System)

## 🛠 技术栈
- **Frontend**: Vue 3 + Vite + Tailwind CSS v4 + Element Plus
- **Backend**: Node.js + Express + Prisma ORM
- **Database**: SQLite (集成在容器内)

## 🚀 启动指南 (How to Run)
1. 确保 Docker Desktop 已启动。
2. 在根目录（`environment` 目录）执行以下命令构建镜像：
   ```bash
   docker build -t netcafe-app .
   ```
3. 运行容器：
   ```bash
   docker run -d -p 3000:3000 --name netcafe netcafe-app
   ```

## 🔗 服务地址 (Services)
- **Frontend & API**: [http://localhost:3000](http://localhost:3000)
- **Database**: 容器内 `/app/prisma/dev.db` (SQLite)

## 🧪 测试账号
- **Admin**: admin / 123456

---

## 🐳 Docker 交付说明
- **零 Mock**: 系统使用真实 SQLite 数据库进行读写。
- **单容器部署**: 前端静态资源由后端 Express 服务统一代理。
- **一键启动**: 容器启动时会自动执行数据库迁移和数据填充 (Seed)。
