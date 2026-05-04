import { execSync } from 'child_process';
import dotenv from 'dotenv';
import fs from 'fs';

// Read .env securely
dotenv.config();

const keys = ["MONGO_URI", "GEMINI_API_KEY", "GEMINI_MODEL"];

const envVarsArray = keys
  .filter(k => process.env[k])
  .map(k => `${k}=${process.env[k]}`);

if (envVarsArray.length === 0) {
    console.error("No environment variables found in .env to deploy.");
    process.exit(1);
}

// gcloud uses ^###^ as a prefix to indicate that ### is the delimiter
const envVarsString = `^###^` + envVarsArray.join('###');

console.log("Starting secure deployment of backend to Google Cloud Run...");
console.log("Passing environment variables: " + keys.filter(k => process.env[k]).join(", "));

try {
  const cmd = `gcloud run deploy civicpath-api --source . --region us-central1 --allow-unauthenticated --set-env-vars="${envVarsString}" --clear-base-image --project civic-path-495108`;
  
  // stdio: inherit will pipe the deployment progress straight to the terminal
  execSync(cmd, { stdio: 'inherit' });
  console.log("\\n✅ Backend Deployment Successful!");
  
  // Grab the deployed URL
  const urlCmd = `gcloud run services describe civicpath-api --region us-central1 --project civic-path-495108 --format="value(status.url)"`;
  const url = execSync(urlCmd, { encoding: 'utf8' }).trim();
  console.log(`Live Backend URL: ${url}`);
  
} catch (error) {
  console.error("\\n❌ Deployment failed:", error.message);
  process.exit(1);
}
