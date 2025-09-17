# Stage 1: Build
FROM node:18 as build

WORKDIR /app

# Копируем файлы package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install --legacy-peer-deps

# Копируем все файлы проекта в контейнер
COPY . .

# Собираем приложение
RUN npm run build

# Проверяем существование директории dist
RUN ls -la /app/dist

# Stage 2: Serve with nginx
FROM nginx:alpine

# Копируем собранное приложение из стадии сборки в директорию nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Настраиваем nginx
RUN rm /etc/nginx/conf.d/default.conf
RUN echo "server { listen 80; server_name localhost; location / { root /usr/share/nginx/html; index index.html index.htm; try_files \$uri \$uri/ /index.html; } error_page 500 502 503 504 /50x.html; location = /50x.html { root /usr/share/nginx/html; } }" > /etc/nginx/conf.d/default.conf

# Открываем порт 80 для доступа к приложению
EXPOSE 80

# Запускаем nginx
CMD ["nginx", "-g", "daemon off;"]
