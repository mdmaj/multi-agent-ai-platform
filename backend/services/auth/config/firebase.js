import { initializeApp, cert } from "firebase-admin/app";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const localCredentialsPath = fileURLToPath(
  new URL("../serviceAccountKey.json", import.meta.url)
);
const credentialsJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON ||
  (existsSync(localCredentialsPath)
    ? readFileSync(localCredentialsPath, "utf8")
    : undefined);

if (!credentialsJson) {
  throw new Error(
    "Set FIREBASE_SERVICE_ACCOUNT_JSON or provide services/auth/serviceAccountKey.json"
  );
}

const serviceAccount = JSON.parse(credentialsJson);
export const app = initializeApp({
  credential: cert(serviceAccount),
});
