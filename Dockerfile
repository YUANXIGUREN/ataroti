# 使用官方 Node.js 20 镜像作为构建阶段
FROM node:20-slim AS builder

WORKDIR /app

# 复制 package.json 和 package-lock.json
COPY package*.json ./

# 安装依赖
RUN npm ci

# 复制所有源代码
COPY . .

# 执行打包构建（将前端编译成 HTML/JS/CSS，同时把 server.ts 编译成 dist/server.cjs）
RUN npm run build

# 使用更小的镜像作为生产运行环境
FROM node:20-slim

WORKDIR /app

# 只要生产依赖即可
COPY package*.json ./
RUN npm ci --only=production

# 拷贝构建后的静态资源以及编译好的后端服务
COPY --from=builder /app/dist ./dist

# 声明容器内部监听的端口
EXPOSE 3000

# 启动服务
CMD ["npm", "run", "start"]
