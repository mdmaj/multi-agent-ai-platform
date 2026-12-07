#!/usr/bin/env bash

set -u

PIDS=()

cleanup() {
  local status=$?
  trap - EXIT INT TERM

  echo "Stopping all services..."

  for pid in "${PIDS[@]}"; do
    kill "$pid" 2>/dev/null || true
  done

  for pid in "${PIDS[@]}"; do
    wait "$pid" 2>/dev/null || true
  done

  exit "$status"
}

trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

start_service() {
  local name="$1"
  local directory="$2"
  local port="$3"

  echo "Starting $name..."

  (
    cd "$directory" &&
    exec env PORT="$port" node index.js
  ) &

  local pid=$!
  PIDS+=("$pid")

  echo "$name started with PID $pid"
}

start_service "Auth" "backend/services/auth" "8101"
start_service "Chat" "backend/services/chat" "8102"
start_service "Agent" "backend/services/agent" "8103"
start_service "Billing" "backend/services/billing" "8104"

echo "Starting Gateway..."

(
  cd backend/gateway &&
  exec node index.js
) &

GATEWAY_PID=$!
PIDS+=("$GATEWAY_PID")

echo "Gateway started with PID $GATEWAY_PID"

while true; do
  for pid in "${PIDS[@]}"; do
    if ! kill -0 "$pid" 2>/dev/null; then
      if wait "$pid"; then
        echo "Process $pid exited unexpectedly."
      else
        echo "Process $pid failed."
      fi

      exit 1
    fi
  done

  sleep 2
done
