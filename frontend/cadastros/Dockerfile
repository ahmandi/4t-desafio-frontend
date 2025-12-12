# Stage 1: Build Angular app
FROM node:20.19.0-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build Angular app
RUN npm run build:docker

# Verify build output
RUN echo "=== Checking dist structure ===" && \
    find /app/dist -type f && \
    echo "=== End of dist structure ==="

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Remove default Nginx static files
RUN rm -rf /usr/share/nginx/html/*

# Copy Angular build output to Nginx (CORRECTED PATH)
COPY --from=builder /app/dist/cadastros/browser /usr/share/nginx/html

# Copy custom Nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Verify files were copied
RUN echo "=== Nginx html directory ===" && \
    ls -la /usr/share/nginx/html/ && \
    echo "=== Checking index.html ===" && \
    cat /usr/share/nginx/html/index.html | head -n 5

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
