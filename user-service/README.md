# User Service

This is a simple user service built with Node.js, Express, Prisma, and TypeScript.

## Getting Started

### Prerequisites

- Node.js
- NPM

### Installation

1. Clone the repository

```bash
git clone https://github.com/MicroService-Blog-Monorepo-API.git
```

2. Go to the cloned user-service directory:

```bash
cd MicroService-Blog-Monorepo-API/user-service
```

3. Install the dependencies:

```bash
pnpm install
```

4. Create a `.env` file in the root directory and add the following variables:

```bash
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/user
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

5. Create a database and run the migrations

```bash
pnpm run prisma:generate
pnpm run prisma:migrate
```

6. Run the server

```bash
pnpm run dev
```

## Usage

### Endpoints

- GET `/:id`: Get user by id
- PUT `/:id`: Update user by id
- POST `/auth/register`: Register user
- POST `/auth/login`: Login user


### Authentication

The server uses JWT (JSON Web Tokens) for authentication. To authenticate a request, include the following header in your request:

```
Authorization: Bearer <token>
```

Replace `<token>` with the token you received from the server.
