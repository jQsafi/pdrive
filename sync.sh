#!/bin/bash

# A script to add and commit changes.
# The post-commit hook will handle pushing.

# Add all files in the current directory
git add .

# Commit the changes with a timestamp
git commit -m "Sync at $(date)"

echo "Files committed. The post-commit hook will now handle tagging and pushing."
