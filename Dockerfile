FROM node:20-alpine

# Set working directory
WORKDIR /app

# Enable corepack for pnpm
RUN corepack enable pnpm

# Copy dependency files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install

# Copy source files
COPY . .

# Expose port
EXPOSE 5000

# Default command (overridden by docker-compose for dev)
CMD ["pnpm", "run", "dev"]
