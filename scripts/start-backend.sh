#!/bin/bash
export PATH="/Users/jeonghyun.hwang/.nvm/versions/node/v24.14.0/bin:$PATH"
cd "$(dirname "$0")/.."
npm run start:dev --prefix apps/backend
