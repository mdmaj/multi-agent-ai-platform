# Multi-Agent AI Platform

A full-stack AI workspace for chatting with specialist AI agents. It supports
conversation history, web search, coding help, PDF and image workflows,
presentation generation, and a credit-based payment flow.

## What it does

- Signs users in with Google through Firebase Authentication.
- Saves conversations and messages in MongoDB.
- Routes prompts to a chat, web-search, coding, PDF, presentation, or vision
  workflow. PDF and image uploads are routed to their corresponding workflows.
- Displays generated code and other artifacts in the chat interface.
- Tracks user credits and supports payments through Razorpay.

## Technology and integrations

| Area | Tools | Purpose |
| --- | --- | --- |
| Frontend | React, Vite, Tailwind CSS | UI, development server, styling, and production build |
| Frontend state and requests | Redux Toolkit, Axios | User, conversation, and message state; API calls with cookies |
| Frontend UI | Lucide React, Motion, React Markdown, remark-gfm, Monaco Editor | Icons, animations, Markdown rendering, and code/artifact UI |
| User authentication | Firebase Web SDK and Firebase Admin | Google sign-in in the browser and ID-token verification on the server |
| Backend | Node.js, Express, Mongoose | HTTP services and MongoDB models |
| AI orchestration | LangChain, LangGraph | Agent routing and AI workflow execution |
| AI models | Google Gemini, Groq, OpenRouter | Language and coding model integrations; Gemini is the default provider in the current configuration |
| Search and retrieval | Tavily, Google embeddings, Qdrant | Web search, embeddings, and vector retrieval for document workflows |
| Files and documents | Multer, AWS S3 SDK, pdf-parse, PDFKit, PptxGenJS | Upload handling, object storage, PDF processing/generation, and presentations |
| Billing | Razorpay | Payment order creation and signature verification |
| Development and hosting | npm, nodemon, Render, Vercel | Package management, backend auto-restart, backend hosting, and frontend hosting |

MongoDB stores users, sessions, conversations, messages, and payment records.
Redis and Docker are not required for the current Render/Vercel deployment.
Backend Dockerfiles may be present, but the Render Blueprint uses native Node
build and start commands.

## Repository structure

```text
.
├── README.md
├── render.yaml                 # Render Blueprint for the backend services
├── frontend/
│   ├── public/                 # Static frontend assets
│   ├── src/
│   │   ├── components/         # Chat, sidebar, billing, messages, artifacts
│   │   ├── features/           # Frontend API operations
│   │   ├── pages/              # Page-level UI (Home)
│   │   ├── redux/              # Redux store and state slices
│   │   ├── assets/             # Imported images and other assets
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── utils/                  # Axios and Firebase client setup
│   ├── .env.example            # Frontend environment variable template
│   ├── vercel.json             # API proxy and deployment headers
│   └── vite.config.js
└── backend/
    ├── gateway/
    │   ├── controllers/        # Current-user endpoint
    │   ├── middleware/         # MongoDB-backed session authentication
    │   └── utils/              # Internal service proxy helpers
    ├── services/
    │   ├── auth/
    │   │   ├── config/         # MongoDB and Firebase Admin setup
    │   │   ├── controllers/    # Login, logout, user, and credit operations
    │   │   ├── models/         # User model
    │   │   └── routes/
    │   ├── chat/
    │   │   ├── config/         # MongoDB connection
    │   │   ├── controllers/    # Conversation and message operations
    │   │   ├── models/         # Conversation and message models
    │   │   └── routes/
    │   ├── agent/
    │   │   ├── agents/         # Specialist AI agents
    │   │   ├── config/         # Models, search, embeddings, storage, limits
    │   │   ├── controllers/
    │   │   ├── graph/          # LangGraph workflow and agent router
    │   │   ├── routes/
    │   │   └── utils/
    │   └── billing/
    │       ├── config/         # MongoDB and Razorpay setup
    │       ├── controllers/
    │       ├── models/         # Payment model
    │       └── routes/
    └── shared/
        ├── serviceUrl.js       # Local and Render internal service URL handling
        └── sessionModel.js     # Shared MongoDB session schema
```

Each frontend/backend package has its own `package.json` and lockfile. Install
dependencies from that package's directory, not from the repository root.

## System design

```text
Browser (React)
  ├── Firebase Google sign-in
  └── /api/* requests with an HTTP-only session cookie
          │
          ▼
Vercel static frontend and same-origin API proxy
          │
          ▼
Render public Express gateway
  ├── Reads and validates the session in MongoDB
  ├── /api/auth    ──► Auth service
  ├── /api/chat    ──► Chat service
  ├── /api/agent   ──► Agent service
  └── /api/billing ──► Billing service
```

### Request and data flow

1. The browser signs in with Firebase and sends its Firebase ID token to the auth
   service through the gateway.
2. Auth verifies the token, creates or updates the MongoDB user, stores a
   session snapshot in MongoDB, and sets an HTTP-only session cookie.
3. For protected requests, the gateway reads the session from MongoDB and
   forwards the user's ID to the private service in an internal request header.
4. The chat service saves conversations and messages. The agent service loads
   recent chat history, routes the prompt, runs the selected workflow, deducts
   credits through auth, and saves the response.
5. Billing creates Razorpay orders, verifies payment signatures, and asks auth
   to update the user's plan and credits.

Agent rate limits are held in process memory. They reset when an agent process
restarts and are separate per running instance.

## Backend services and routes

The local default ports are gateway `8000`, auth `8001`, chat `8002`, agent
`8003`, and billing `8004`. In Render, the gateway and private services use
internal service references instead.

| Service | Responsibility | Main endpoints |
| --- | --- | --- |
| Gateway | Public API entry point, session checks, and proxying | `GET /`, `GET /api/me`; proxies `/api/auth/*`, `/api/chat/*`, `/api/agent/*`, `/api/billing/*` |
| Auth | Firebase token verification, users, sessions, credits | `POST /login`, `GET /logout`, `POST /update-plan`, `POST /deduct-credits` |
| Chat | Conversation and message persistence | `GET /create-conversation`, `GET /get-conversations`, `POST /update-conversation`, `POST /save-message`, `GET /get-message/:conversationId` |
| Agent | Routes a prompt or uploaded file to an AI workflow | `POST /chat` |
| Billing | Creates payment orders and verifies payments | `POST /create`, `POST /verify` |

### AI workflows

The agent graph includes chat, search, coding, PDF, PDF retrieval (RAG),
presentation, vision, and image-analysis workflows. Its router uses the selected
agent, prompt intent, or uploaded file type to choose a workflow. Depending on
the workflow and environment configuration, integrations include Gemini, Groq,
OpenRouter, Tavily, Qdrant, and AWS S3.

## Local development

Prerequisites: Node.js/npm, a reachable MongoDB database, Firebase credentials,
and any provider credentials needed for the features you want to run. The app
does not require a local Redis server or Docker.

Install dependencies with `npm ci` in `frontend/`, `backend/gateway/`, and each
directory under `backend/services/`. Configure local secrets in the appropriate
service `.env` files; use [frontend/.env.example](frontend/.env.example) for the
frontend variables. The gateway reuses `MONGODB_URI` or `MONGO_URI` from the
auth service's local `.env` if no gateway URI is set.

Run each backend service in a separate terminal from its directory:

```powershell
cd backend\services\auth
npm run dev
```

Repeat for `backend\services\chat`, `backend\services\agent`,
`backend\services\billing`, and `backend\gateway`. Then start the frontend:

```powershell
cd frontend
npm run dev
```

Frontend scripts: `npm run dev`, `npm run build`, `npm run lint`, and
`npm run preview`. Backend packages provide `npm run dev` and `npm start`.

## Deployment

- **Render:** Create a Blueprint from the repository root using
  [render.yaml](render.yaml). Set the requested database, Firebase, AI provider,
  search, storage, payment, and frontend-origin variables in Render's
  environment settings.
- **Vercel:** Deploy `frontend/` with build command `npm run build` and output
  directory `dist`. Set `VITE_FIREBASE_API_KEY` and `VITE_RAZORPAY_KEY_ID`.
  Leave `VITE_SERVER_URL` unset when using the same-origin API proxy.
- Set Vercel's `BACKEND_URL` to the public Render gateway URL, and add the
  deployed Vercel domain to Firebase Authentication's authorized domains.

See [frontend/README.md](frontend/README.md) for the full deployment checklist
and environment variable guidance. Never put database URIs, service-account
JSON, or provider secrets in frontend `VITE_*` variables or commit them to Git.