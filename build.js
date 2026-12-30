// A build with no dependencies: writes dist/index.html, so a deploy shows that the build ran.
const fs = require('node:fs')
fs.mkdirSync('dist', { recursive: true })
fs.writeFileSync('dist/index.html', '<!doctype html><meta charset="utf-8"><title>Nautacloud test (public)</title><h1>Branch without pull request</h1><p>' + new Date().toISOString() + '</p>')
