FROM node:18.20.3

# Install Bun
RUN apt-get update && apt-get install -y curl unzip && \
    curl -fsSL https://bun.sh/install | bash && \
    rm -rf /var/lib/apt/lists/*
ENV PATH="/root/.bun/bin:$PATH"

WORKDIR /app

# Install Dependencies Only (Leverage Docker cache)
COPY package.json bun.lockb* ./
RUN bun install

COPY . .
EXPOSE 8000

CMD ["bun", "run", "server.js"]
