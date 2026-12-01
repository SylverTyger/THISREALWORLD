#!/bin/bash
set -e
cd "$(dirname "$0")"
echo 'ThisRealWorld — full deployment (website + secure AI function)'
if ! command -v node >/dev/null 2>&1 || ! command -v npx >/dev/null 2>&1; then
  echo 'Node.js 22 and npm are required. Install or activate them first.'
  exit 1
fi
if ! node -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 22 ? 0 : 1)'; then
  echo 'Please activate Node.js 22 or newer first.'
  exit 1
fi
echo 'Sign in to Netlify if prompted. Select your existing ThisRealWorld project, not another website.'
echo 'If the project does not yet exist, create a new one in the CLI.'
echo 'This publishes to production. Your environment variables must be set on that project.'
read -r -p 'Continue? [y/N] ' consent
case "$consent" in y|Y|yes|YES) ;; *) exit 0;; esac
npx --yes netlify-cli deploy --prod --dir=public --functions=netlify/functions
