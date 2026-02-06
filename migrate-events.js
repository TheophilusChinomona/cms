#!/usr/bin/env node
/**
 * Migrate events only (schema has been updated)
 */
const fs = require('fs');
const path = require('path');

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';
const API_TOKEN = process.env.STRAPI_API_TOKEN;

if (!API_TOKEN) {
    console.error('Error: STRAPI_API_TOKEN environment variable is required');
    process.exit(1);
}

async function createEntry(endpoint, data) {
    const response = await fetch(`${STRAPI_URL}/api/${endpoint}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${API_TOKEN}`,
        },
        body: JSON.stringify({ data }),
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Failed to create ${endpoint}: ${error}`);
    }

    return response.json();
}

async function main() {
    console.log('Migrating events...\\n');

    const dataDir = path.join(__dirname, '../BlackEagleGroup.React/src/data');
    const eventsData = JSON.parse(fs.readFileSync(path.join(dataDir, 'events.json'), 'utf-8'));
    const events = eventsData.events || eventsData;

    console.log(`Found ${events.length} events to migrate\\n`);

    for (const event of events) {
        try {
            await createEntry('events', {
                type: event.type || 'other',
                title: event.title,
                subtitle: event.subtitle || '',
                description: event.description || '',
                date: event.date,
                location: event.location || '',
                venue: event.venue || null,
                contact: event.contact || null,
                hero: event.hero || null,
                content: event.content || null,
            });
            console.log(`  ✅ Created: ${event.title}`);
        } catch (err) {
            console.log(`  ❌ Failed: ${event.title} - ${err.message}`);
        }
    }

    console.log('\\nEvents migration complete!');
}

main();
