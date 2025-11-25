# Frontend Documentation

React + Vite + TypeScript frontend for the Rewards Redemption App.

## 🚀 Quick Start (Docker)

The frontend is containerized and can be run independently from `rewards-app/frontend`.

### Build and Start

```bash
docker-compose build
docker-compose up
```

This starts the Vite dev server inside a container and exposes it on **port 5173**.

### Access the Application

**Frontend URL:** [http://localhost:5173](http://localhost:5173)

### Test Credentials

Login using the test user:

- **Email:** `test@example.com`
- **Password:** `password123`

---

## 🧪 Running Tests

The frontend uses **Vitest** for testing.

### Run Tests Inside Docker

```bash
# Enter the container
docker-compose exec frontend sh

# Run tests
npm run test:run
```

---

## 📦 Manual Dependency Installation

Dependencies are automatically installed during the Docker build. If you need to manually install:

```bash
docker-compose exec frontend sh
npm install
```

---

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Vitest + React Testing Library** - Testing

---

## 📁 Project Structure

```
src/
├── api/              # API client & endpoints
├── components/       # Reusable UI components
├── pages/            # Page-level components
├── redux/            # Redux store, actions, reducers
└── test/             # Test utilities & setup
```

---

## 🔗 API Integration

The frontend communicates with the backend API (Rails) via REST endpoints:

- `GET /api/rewards` - Fetch available rewards
- `GET /api/redemptions` - Fetch user redemption history
- `POST /api/redemptions` - Redeem a reward
- `GET /api/users/me` - Get current user & points balance

Base API URL is configured in `src/api/client.ts`.

---

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run test:run` | Run tests (non-watch) |
| `npm test` | Run tests in watch mode |
| `npm run lint` | Lint code with ESLint |

---

## 🐳 Docker Configuration

The frontend uses a multi-stage Dockerfile with:

- **Node 18 Alpine** base image
- Hot reload enabled for development
- Volume mounts for live code updates

See `docker-compose.yml` and `Dockerfile` for details.