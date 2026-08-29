# ConnectHub

Real-time chat and networking app. People can sign up with the service they offer, find others, and chat one-to-one or in communities.

![ConnectHub](frontend/public/screenshots/connecthub.png)

## Features

- Login / sign up with service tags
- Guest login (`guest@example.com` / `123456`)
- Search people by name, email, or service
- One-to-one chats and communities
- Live messages with Socket.IO

## Run locally

You need **Node.js** and **MongoDB** (local or Docker).

```bash
# optional: start MongoDB with Docker
docker compose up -d

cd connect-main
npm run install-all
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:3030

Copy `.env.example` to `.env` if you need to change the Mongo URI or JWT secret.

If port 3000 is already in use, start the frontend on another port:

```bash
cd frontend
set PORT=3002
npm start
```

## Guest account

- Email: `guest@example.com`
- Password: `123456`
