# A Monorepo MicroService Blog API Getway Architecture

## Introduction

This is a simple blog API using Getway and Node.js. It is a monorepo project that contains a blog service, a user service and a getway service.

## Prerequisites

- Node.js
- Getway

## Installation

1. Clone the repository

```bash
git clone https://github.com/MicroService-Blog-Monorepo-API.git
```

2. Go to the project directory

```bash
cd MicroService-Blog-Monorepo-API
```

3. Install the dependencies for all packages

```bash
pnpm install
```

4. Start the server: this will start the blog service, user service and getway service all at once

```bash
pnpm dev
```

5. Open your browser and navigate to http://localhost:3000/api/v1/posts

## Structure

The project is organized into a monorepo structure with the following packages:

- **blog-service**: This is the blog service that handles the posts and comments.
- **getway**: This is the getway service that handles the API requests.
- **user-service**: This is the user service that handles the user registration and authentication.

The project is structured as follows:

```
.
├── blog-service
├── user-service
├── getway
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── README.md
└── tsconfig.json
```

## Usage

### Blog Service

To create a new post, you can use the following command:

```bash
curl -X POST http://localhost:3000/api/v1/posts -H "Content-Type: application/json" Authorization:"Bearer <token>" -d '{"title": "My First Post", "content": "This is my first post", "authorId": "11a7180f-9abc-4b42-8b0a-453c062771fa"}'
```

To get all posts, you can use the following command:

```bash
curl http://localhost:3000/api/v1/posts
```

To get a specific post, you can use the following command:

```bash
curl http://localhost:3000/api/v1/posts/1
```

### User Service

To register a new user, you can use the following command:

```bash
curl -X POST http://localhost:3001/api/v1/users -H "Content-Type: application/json -d '{"name": "user1", "email": "user1@example.com", "password": "password"}'"

