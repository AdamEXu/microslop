#!/usr/bin/env node
const { execSync } = require("child_process");
const url = "https://youtube.com/watch?v=dQw4w9WgXcQ";
const cmd = process.platform === "win32" ? `start ${url}` 
          : process.platform === "darwin" ? `open ${url}` 
          : `xdg-open ${url}`;
execSync(cmd);
