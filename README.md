# Multi-Agent AI Platform

A full-stack AI workspace that brings multiple specialist AI agents into one platform. Users can chat with AI, search the web, generate code, work with PDFs and images, create presentations, and manage conversations through a unified interface.

## Live Demo

- **Frontend:** https://multi-agent-ai-platform-omega.vercel.app/
- **Backend API:** https://multi-agent-platform-8guz.onrender.com/

> Note: The backend is hosted on Render's free tier. The service may take some time to respond after periods of inactivity.

## Features

- **Google Authentication:** Secure sign-in using Firebase Authentication.
- **AI Chat:** Conversational AI with persistent chat history.
- **Multi-Agent Architecture:** Routes requests to specialized AI workflows.
- **Web Search:** Search-oriented AI workflow.
- **Coding Assistant:** AI-powered coding help and code generation.
- **PDF Workflows:** PDF processing and document-based question answering.
- **Presentation Generation:** Generate presentation artifacts.
- **Vision & Image Analysis:** Image-related AI workflows.
- **Conversation Management:** Store and retrieve conversations and messages.
- **Credit System:** Track and deduct user credits for AI usage.
- **Payment Integration:** Razorpay payment order creation and verification.
- **Vector Database:** Qdrant integration for document retrieval and RAG workflows.
- **Product Landing Page:** Responsive product overview, feature highlights, workspace preview, use cases, and FAQ.

## Frontend Routes

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | Landing page | Introduces the platform; the **Get Started**, **Login**, and **Try Workspace** links navigate to `/app`. |
| `/app` | Application workspace | Shows the sign-in experience or the authenticated AI workspace. |

## Technology Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, React Router, Vite, Tailwind CSS |
| State Management | Redux Toolkit |
| API Requests | Axios |
| UI | Lucide React, Motion, React Markdown, Monaco Editor |
| Authentication | Firebase Authentication, Firebase Admin |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI Orchestration | LangChain, LangGraph |
| LLM Provider | OpenRouter |
| AI Models | OpenRouter Free Model Router |
| Search | Tavily |
| Embeddings | Google Gemini Embeddings |
| Vector Database | Qdrant |
| File Processing | Multer, pdf-parse, PDFKit, PptxGenJS |
| Object Storage | AWS S3 SDK |
| Payments | Razorpay |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

## System Architecture

The platform follows a microservice-based backend architecture with a centralized API gateway.

```text
                  USER
                    |
                    v
             React + Vite
              (Vercel)
                    |
                    v
             Express Gateway
                (Render)
                    |
       +------------+------------+
       |            |            |
       v            v            v
   Auth Service  Chat Service  Agent Service
       |            |            |
       v            v            v
    MongoDB       MongoDB     LangGraph
                                 |
                    +------------+------------+
                    |            |            |
                    v            v            v
                OpenRouter    Tavily       Qdrant
                    |
                    v
                AI Models

              Billing Service
                    |
                    v
                 Razorpay
```

### Backend Services

| Service | Responsibility |
| --- | --- |
| Gateway | Public API entry point, session validation and service proxying |
| Auth | Firebase token verification, user management, sessions and credits |
| Chat | Conversation and message persistence |
| Agent | AI agent routing and workflow execution |
| Billing | Payment order creation and verification |

**Deployment architecture:** The current Render deployment runs the five backend processes (Gateway, Auth, Chat, Agent and Billing) inside one Render web service using `backend/start-all.sh`.

## AI Agent Workflows

The agent system uses LangGraph to route user requests to specialized workflows.

| Agent | Responsibility |
| --- | --- |
| Router | Determines the appropriate workflow |
| Chat | General-purpose AI conversations |
| Search | Web search and information retrieval |
| Coding | Programming assistance and code generation |
| PDF | PDF processing and document workflows |
| PDF RAG | Document-based retrieval and question answering |
| Presentation | Presentation generation |
| Vision | Image understanding |
| Image Analyzer | Image analysis |

### AI Model Configuration

The AI workflows currently use OpenRouter's `openrouter/free` model router through LangChain's OpenRouter integration.

The free model router selects an available free model. Availability, context limits and rate limits depend on the selected provider and model.

Google Gemini embeddings are used in the vector database integration.

## Authentication and Data Flow

1. Users sign in using Firebase Google Authentication.
2. The frontend sends the Firebase ID token to the backend.
3. The Auth service verifies the token using Firebase Admin.
4. User information and session data are stored in MongoDB.
5. The backend sets an HTTP-only session cookie.
6. The Gateway validates the session before forwarding protected requests.
7. The Chat service manages conversations and messages.
8. The Agent service executes the selected AI workflow.
9. User credits are managed through the Auth service.
10. The Billing service handles Razorpay payment verification and plan updates.

## Repository Structure

```text
.
├── README.md
├── render.yaml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   │   ├── Landing/
│   │   │   │   ├── components/
│   │   │   │   ├── Landing.jsx
│   │   │   │   └── landing.css
│   │   │   └── Home.jsx
│   │   ├── redux/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── utils/
│   ├── .env.example
│   ├── vercel.json
│   └── vite.config.js
│
└── backend/
    ├── gateway/
    │   ├── controllers/
    │   ├── middleware/
    │   └── utils/
    │
    ├── services/
    │   ├── auth/
    │   ├── chat/
    │   ├── agent/
    │   │   ├── agents/
    │   │   ├── config/
    │   │   ├── controllers/
    │   │   ├── graph/
    │   │   ├── routes/
    │   │   └── utils/
    │   └── billing/
    │
    ├── shared/
    │   ├── serviceUrl.js
    │   └── sessionModel.js
    │
    └── start-all.sh
```

Each frontend/backend package has its own `package.json` and lockfile.

## Local Development

### Prerequisites

- Node.js and npm
- MongoDB database
- Firebase project and credentials
- OpenRouter API key
- Qdrant credentials
- Tavily API key (for search workflows)
- Razorpay credentials (for payment functionality)
- AWS S3 credentials (if using S3 storage)

### 1. Clone the Repository

```bash
git clone https://github.com/mdmaj/multi-agent-ai-platform.git

cd multi-agent-ai-platform
```

### 2. Install Dependencies

Install dependencies in the respective package directories:

```bash
cd frontend
npm ci
```

For the backend, install dependencies inside:

- `backend/gateway`
- `backend/services/auth`
- `backend/services/chat`
- `backend/services/agent`
- `backend/services/billing`

### 3. Configure Environment Variables

Create the required `.env` files in the frontend and backend package directories.

Use `frontend/.env.example` as a reference for frontend configuration.

Configure the required database, Firebase, AI provider, search, storage and payment credentials in the appropriate backend environment files.

Never commit real API keys, database credentials, Firebase service-account JSON files or other secrets.

### 4. Start Backend Services

Run each backend service in a separate terminal during local development:

```bash
cd backend/services/auth
npm run dev
```

Repeat for:

```text
backend/services/chat
backend/services/agent
backend/services/billing
backend/gateway
```

### 5. Start Frontend

```bash
cd frontend
npm run dev
```

The frontend development server will display its local URL in the terminal.

## Backend Routes

| Service | Main Endpoints |
| --- | --- |
| Gateway | `GET /`, `GET /api/me` |
| Auth | `POST /login`, `GET /logout`, `POST /update-plan`, `POST /deduct-credits` |
| Chat | `GET /create-conversation`, `GET /get-conversations`, `POST /update-conversation`, `POST /save-message`, `GET /get-message/:conversationId` |
| Agent | `POST /chat` |
| Billing | `POST /create`, `POST /verify` |

The Gateway exposes the public `/api/auth`, `/api/chat`, `/api/agent` and `/api/billing` routes and forwards requests to the corresponding backend services.

## Deployment

### Backend — Render

The backend is deployed on Render.

- Repository: GitHub
- Deployment configuration: `render.yaml`
- Start script: `backend/start-all.sh`
- Runtime: Node.js
- Region: Singapore

All five backend processes run within the same Render web service.

Configure backend environment variables in the Render dashboard.

### Frontend — Vercel

The frontend is deployed on Vercel.

- Root Directory: `frontend`
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

Configure the frontend environment variables in Vercel.

Add the deployed frontend domain to Firebase Authentication's authorized domains.

## Important Notes

- Render's free tier may cause cold starts after inactivity.
- OpenRouter free models have provider-specific availability and rate limits.
- API secrets must only be configured on the backend.
- Do not expose private credentials through frontend `VITE_*` environment variables.
- MongoDB is used for persistent application data and sessions.

## Future Improvements

- Improve agent routing and workflow reliability.
- Add more specialist AI agents.
- Improve document-based RAG capabilities.
- Add streaming AI responses.
- Improve error handling and observability.
- Add automated testing and CI/CD workflows.
- Optimize deployment and service scalability.

## Author

**Md Mazid Hussain**

- GitHub: https://github.com/mdmaj
- LinkedIn: https://www.linkedin.com/in/md-mazid-hussain-maj1707/
- Portfolio: https://www.mdmaj.in/

---

If you find this project interesting, consider giving the repository a star!
