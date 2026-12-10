#!/usr/bin/env bash
# HARNESS: starts every Microsoft Agent Framework (Python) + Angular server on its harness ports (QA-RULES §4: never 3000/8000).
#   8801 agent server (backend/agent_server.py: the Microsoft Agent Framework quickstart's main.py, HARNESS;
#        doc: 8000). One AG-UI endpoint per agent at /<name> (default, subagents, readables).
#   8800 Copilot Runtime (frontend/server.ts; doc: 8200), /threads mount with CopilotKit Intelligence
#   4800 ng serve (doc: 4200)
#   4801 ng serve for frontend-headless/ (Headless UI page only: its verbatim code fails to compile with
#        today's packages, FINDINGS.md minor notes, so it runs apart and the other pages still build)
#   4802 ng serve for frontend-genui/ (Components and surfaces pages: @copilotkit/angular 0.7.0 and a root
#        provideGenerativeUI per page) and 8802 its Copilot Runtime (frontend-genui/server.ts, runtime 1.91)
# Keys: backend/.env (OPENAI_API_KEY), frontend/.env.intelligence (CPK_INTELLIGENCE_API_KEY); see .env.example.
cd "$(dirname "$0")"
mkdir -p logs

(cd backend && uv run --env-file .env python agent_server.py > ../logs/backend-8801.log 2>&1) &
echo "waiting for the agent server on :8801 ..."
for _ in $(seq 1 90); do
  curl -sf http://localhost:8801/health > /dev/null 2>&1 && break
  sleep 2
done

(cd frontend && npx tsx server.ts > ../logs/runtime-8800.log 2>&1) &
(cd frontend && npm start > ../logs/angular-4800.log 2>&1) &
(cd frontend-headless && npm start > ../logs/angular-headless-4801.log 2>&1) &  # HARNESS: isolated Headless UI app
(cd frontend-genui && npx tsx server.ts > ../logs/runtime-genui-8802.log 2>&1) &  # HARNESS: Components and surfaces runtime
(cd frontend-genui && npm start > ../logs/angular-genui-4802.log 2>&1) &  # HARNESS: Components and surfaces app
wait
