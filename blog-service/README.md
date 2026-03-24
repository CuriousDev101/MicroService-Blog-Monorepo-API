# Blog Service

## Getting Started

### Prerequisites

- Node.js
- NPM

### Installation

1. Clone the repository

```bash
git clone https://github.com/MicroService-Blog-Monorepo-API.git
```

2. Go to the cloned blog-service directory:

```bash
cd MicroService-Blog-Monorepo-API/blog-service

3. Install dependencies

```bash
pnpm install
```

4. Create a `.env` file in the root directory and add the following variables:

```bash
PORT=3002
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/blog
JWT_SECRET=secret
JWT_EXPIRES_IN=1d
```

5. Create a database and run migrations

```bash
pnpm run prisma:generate
pnpm run prisma:migrate
```

6. Run the server

```bash
pnpm run dev
```

7. Open your browser and navigate to `http://localhost:3002`

## Usage

### Endpoints

- `GET /`: Get all posts
- `GET /:id`: Get a specific post by its ID
- `POST /`: Create a new post
- `PUT /:id`: Update a specific post by its ID
- `DELETE /:id`: Delete a specific post by its ID

### Authentication

The server uses JWT (JSON Web Tokens) for authentication. To authenticate a request, include the following header in your request:

```
Authorization: Bearer <token>
```

Replace `<token>` with the token you received from the server.
