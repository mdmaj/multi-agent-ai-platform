# Multi-Agent frontend

## Local development

1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env` and set the Firebase Web API key.
3. In separate terminals, start the auth service and API gateway with `npm run dev`
   from `backend/services/auth` and `backend/gateway`. The gateway reuses the MongoDB
   URI from the auth service's local `.env`; the auth service also needs Firebase
   Admin service-account credentials.
4. Start the frontend with `npm run dev`. The local API gateway is expected at
   `http://localhost:8000`.

## Production build

Run `npm run build`; Vite writes the static site to `dist/`. Configure these
environment variables in the hosting provider before building:

- `VITE_FIREBASE_API_KEY`: Firebase Web API key for the project.
- `VITE_SERVER_URL`: optional API base URL. Leave unset for the Render/Vercel
  setup below; for a direct cross-origin API call, set it to the public HTTPS
  gateway URL (never `localhost` in a deployed build).
- `VITE_RAZORPAY_KEY_ID`: Razorpay key ID for the environment being deployed.

## Deploy with Render and Vercel

1. Push the repository to GitHub. Import it in Vercel and set **Root Directory**
   to `frontend`, build command to `npm run build`, and output directory to
   `dist`. Set `VITE_FIREBASE_API_KEY` and `VITE_RAZORPAY_KEY_ID`; leave
   `VITE_SERVER_URL` unset. Deploy once to obtain the Vercel domain.
2. In Render, create a Blueprint from the repository root. `render.yaml` defines
   the gateway and private services without Redis. Provide its `sync: false` values:
   MongoDB URIs, `FIREBASE_SERVICE_ACCOUNT_JSON` (the complete service-account
   JSON), Google/OpenRouter/Tavily/Qdrant credentials, S3 settings, Razorpay
   credentials, and the Vercel origin for `FRONTEND_URL`.
3. Configure MongoDB Atlas network access to allow Render services. Wait for the
   Render services to deploy and copy the gateway's public HTTPS URL.
4. Set Vercel's `BACKEND_URL` environment variable to that gateway URL without a
   trailing slash, then redeploy Vercel. The same-origin `/api` routes in
   `vercel.json` proxy requests to Render, so session cookies don't depend on
   third-party cookies.
5. Add the deployed Vercel domain to Firebase Authentication's authorized
   domains.

Render's internal service references are host-and-port values; backend URL
handling adds the `http://` scheme for those private addresses. Locally, the
existing `http://localhost:800x` values continue to work. Use HTTPS public URLs
only for the Vercel-to-Render gateway connection.

Only frontend configuration belongs in `VITE_*` variables: Vite includes their
values in the public browser bundle. Keep database URLs, private keys, and
provider secrets in backend hosting secrets, never in frontend variables. Rotate
any credentials that were previously committed or shared, and remove exposed
secrets from Git history before making the repository public.

The gateway reads session snapshots from the same MongoDB database as the auth
service. Render wires its `MONGODB_URI` from the auth service setting. Agent
request limits are kept in process memory, so they reset on restart and are
per-instance when scaling the agent service.
