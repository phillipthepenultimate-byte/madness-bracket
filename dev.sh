#!/bin/bash
export PATH="/Users/ai/.nvm/versions/node/v20.20.1/bin:$PATH"
cd /Users/ai/Documents/madness_app/madness-bracket
exec node node_modules/.bin/next dev --port 3000
