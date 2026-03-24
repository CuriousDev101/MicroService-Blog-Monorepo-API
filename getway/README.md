# API-Getway 

Getway is a simple API Gateway built with Node.js and Express. It allows you to easily create and manage API routes for multiple microservices.

## Getting Started

To get started, follow these steps:

1. Clone the repository:

```bash
git clone https://github.com/MicroService-Blog-Monorepo-API.git
```

2. Go to the cloned getway directory:

```bash
cd MicroService-Blog-Monorepo-API/getway
```

3. Install the dependencies:

```bash
pnpm install
```

4. Create a `.env` file in the root directory and add your Gateway Secret:

```bash
PORT=3000
GATEWAY_SECRET=your-gateway-secret
USER_SERVICE_URL=http://localhost:3001
POST_SERVICE_URL=http://localhost:3002
```

5. Start the server:

```bash
pnpm run dev
```

The server will start running on port 3000.
