'use strict';

const path = require('path');
const fs = require('fs');

// Ensure data/ exists — SQLite will crash if the directory is missing
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const strapi = require('@strapi/strapi');

const app = strapi();

app.start();
