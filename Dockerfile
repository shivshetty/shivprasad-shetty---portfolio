## Build stage: compile the Vite/React app
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the source and build
COPY . .
RUN npm run build

## Runtime stage: serve static files with nginx
FROM nginx:alpine

# Copy built assets from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 for Azure Container Apps ingress
EXPOSE 80

# Start nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]

