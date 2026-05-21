# CodeLearn Frontend

Production-ready React frontend for the CodeLearn coding learning platform (accountability partners, streaks, gems, time-aware themes).

## Stack

- **React 18** + **Vite 5**
- **React Router 6**
- **Axios** (JWT interceptors)
- **SignalR** (`@microsoft/signalr`) — chat, partner status, collaboration hubs
- **Context API** — auth, user stats, theme

## Quick start

```bash
cd codelearn-frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env`:

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | ASP.NET Core API base URL (e.g. `http://localhost:5000/api`) |
| `VITE_SIGNALR_URL` | SignalR hubs base (e.g. `http://localhost:5000/hubs`) |
| `VITE_APP_NAME` | Display name |
| `VITE_DEFAULT_LANGUAGE` | Default locale |

> **Note:** Vite uses the `VITE_` prefix (not `REACT_APP_`). Values are read in `src/config/env.js`.

## Theme system

Four automatic themes by time of day:

| Time | Theme | Feel |
|------|-------|------|
| 06:00–11:00 | Dawn | Fresh, energetic |
| 11:00–17:00 | Day | Active, focused |
| 17:00–21:00 | Dusk | Calm, warm |
| 21:00–06:00 | Midnight | Deep, focused |

User override (saved to `localStorage`):

- **Auto** — full time-based cycle
- **Light** — Dawn / Day only
- **Dark** — Dusk / Midnight only

All colors use CSS variables in `src/styles/themes.css`. Transitions: 600ms ease (`src/styles/transitions.css`).

## API services → endpoints

| Service file | Endpoints |
|--------------|-----------|
| `authService.js` | `/auth/register`, `/login`, `/logout`, `/refresh`, `/me` |
| `onboardingService.js` | `/onboarding/*` |
| `taskService.js` | `/tasks/*` |
| `partnerService.js` | `/partners/*` |
| `groupService.js` | `/groups/*` |
| `chatService.js` | `/chat/messages` |
| `quizService.js` | `/quiz/*` |
| `miniProjectService.js` | `/mini-projects/*` |
| `leaderboardService.js` | `/leaderboard` |
| `profileService.js` | `/users/me/badges`, `/timeline` |
| `adminService.js` | `/admin/*` |

JWT is stored in `localStorage` (`codelearn_auth_token`) and attached via Axios interceptor in `src/services/api.js`.

## SignalR hubs

| Hub | Path | Events (expected from backend) |
|-----|------|------------------------------|
| Chat | `/hubs/chat` | `ReceiveMessage`, `UserTyping` |
| Partner | `/hubs/partner` | `PartnerCheckedIn`, `PartnerStatusChanged`, `GroupStatusChanged` |
| Collaboration | `/hubs/collaboration` | `CodeUpdated`, `CommentAdded`, `HintRequested` |

Use `useSignalR('chat')`, `useChat()`, `usePartnerStatus()` hooks.

## Project structure

```
src/
├── components/   # UI, layout, feature components
├── config/       # env, routes, constants
├── context/      # Auth, User, Theme providers
├── hooks/
├── pages/
├── router/
├── services/     # One file per API domain
├── styles/       # Global CSS + theme tokens
└── utils/
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build |

## Backend integration checklist

1. Enable CORS for `http://localhost:3000`
2. Return JWT as `token` or `accessToken` on login/register
3. Implement `/auth/me` for session bootstrap
4. Set `user.onboardingComplete` on user DTO
5. Set `user.role = 'admin'` or `user.isAdmin = true` for admin routes
6. Expose SignalR hubs at paths matching `VITE_SIGNALR_URL`
