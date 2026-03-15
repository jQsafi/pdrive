#!/bin/bash

# Termux Control Center: Automated Sync Script
# Redirects output to sync.log for web visibility.

# Configuration
LOG_FILE="sync.log"

# Add all files in the current directory
git add .

# Check if there are changes to commit
if git diff-index --quiet HEAD --; then
  echo "✅ $(date): No changes to sync." | tee -a "$LOG_FILE"
  exit 0
fi

# Commit the changes with a timestamp
if git commit -m "Sync at $(date)"; then
  echo "🚀 $(date): Files committed. Triggering post-commit hook..." | tee -a "$LOG_FILE"
else
  echo "❌ $(date): Commit failed." | tee -a "$LOG_FILE"
  exit 1
fi
