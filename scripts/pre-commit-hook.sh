#!/usr/bin/env bash
set -euo pipefail

# VetProLine Pre-Commit Security & Governance Hook
# Ensures mandatory.md and .github/CODEOWNERS remain intact, blocks .env and IDE task injections,
# and scans staged files for obfuscated/malicious JS patterns and leaked secrets.

if [ ! -f "mandatory.md" ]; then
  echo "ERROR: mandatory.md is missing from repository root." >&2
  exit 1
fi

if [ ! -f ".github/CODEOWNERS" ]; then
  echo "ERROR: .github/CODEOWNERS is missing." >&2
  exit 1
fi

STAGED_FILES=$(git diff --cached --name-only --diff-filter=ACM)
if [ -z "$STAGED_FILES" ]; then
  exit 0
fi

# Block .env* files (except .env.example)
if echo "$STAGED_FILES" | grep -E '(^|/)\.env($|\.)' | grep -qvE '(^|/)\.env\.example$'; then
  echo "ERROR: Attempting to commit an .env file. Remove it from staging." >&2
  exit 1
fi

# Block .vscode/ and .idea/ directories
if echo "$STAGED_FILES" | grep -qE '(^|/)\.(vscode|idea)/'; then
  echo "ERROR: Attempting to commit .vscode/ or .idea/ files (blocked to prevent task/IDE injection)." >&2
  exit 1
fi

# Scan staged source/script files for obfuscated or malicious patterns
SCAN_FILES=$(echo "$STAGED_FILES" | grep -E '\.(ts|tsx|js|jsx|mjs|cjs|sh|yml|yaml)$' || true)
if [ -n "$SCAN_FILES" ]; then
  while IFS= read -r file; do
    [ -f "$file" ] || continue
    # Skip this hook and the CI workflow itself (they contain pattern definitions)
    case "$file" in
      scripts/pre-commit-hook.sh|.github/workflows/security-gate.yml) continue ;;
    esac

    if grep -nE '(\beval\s*\(|new\s+Function\s*\(|(\\x[0-9a-fA-F]{2}){4,}|(\\u[0-9a-fA-F]{4}){4,}|(curl|wget)[^|]*\|\s*(ba)?sh)' "$file"; then
      echo "ERROR: Suspicious obfuscated or remote-execution pattern detected in $file" >&2
      exit 1
    fi

    if grep -nE '(atob\s*\(|Buffer\.from\([^)]*,\s*["'\'']base64["'\'']\))' "$file"; then
      echo "ERROR: Suspicious base64 decoding pattern detected in $file" >&2
      exit 1
    fi

    # Scan for common leaked secret prefixes
    if grep -nE '(sk_live_[0-9a-zA-Z]{16,}|sk_test_[0-9a-zA-Z]{16,}|ghp_[0-9a-zA-Z]{30,}|AKIA[0-9A-Z]{16}|-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----)' "$file"; then
      echo "ERROR: Potential hardcoded secret or private key detected in $file" >&2
      exit 1
    fi
  done <<< "$SCAN_FILES"
fi

exit 0
