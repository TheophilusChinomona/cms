#!/usr/bin/env node
/**
 * Data Migration Script
 * Import existing JSON data into Strapi CMS
 * 
 * Usage: node migrate-data.js
 */

const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';
const API_TOKEN = process.env.STRAPI_API_TOKEN;

if (!API_TOKEN) {
  console.error('Error: STRAPI_API_TOKEN environment variable is required');
  console.error('Run: export STRAPI_API_TOKEN=your-token');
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

async function migrateServices(services) {
  console.log(`Migrating ${services.length} services...`);

  for (const service of services) {
    await createEntry('services', {
      title: service.title,
      category: service.category,
      description: service.description,
      order: service.order || 0,
      featured: service.featured || false,
      featuredOrder: service.featuredOrder || 0,
      linkTo: service.linkTo || null,
    });
    console.log(`  - Created: ${service.title}`);
  }
}

async function migrateClients(clients) {
  console.log(`Migrating ${clients.length} clients...`);

  for (const client of clients) {
    await createEntry('clients', {
      name: client.name,
      industry: client.industry,
      location: client.location,
      referenceLink: client.referenceLink,
      phoneNumber: client.phoneNumber,
      featured: client.featured || false,
      order: client.order || 0,
      description: client.description || '',
    });
    console.log(`  - Created: ${client.name}`);
  }
}

async function migrateEvents(events) {
  console.log(`Migrating ${events.length} events...`);

  for (const event of events) {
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
    console.log(`  - Created: ${event.title}`);
  }
}

async function migrateStrategicPartners(partners) {
  console.log(`Migrating ${partners.length} strategic partners...`);

  for (const partner of partners) {
    await createEntry('strategic-partners', {
      name: partner.name,
      location: partner.location,
      referenceLink: partner.referenceLink,
      phoneNumber: partner.phoneNumber,
    });
    console.log(`  - Created: ${partner.name}`);
  }
}

async function main() {
  console.log('Starting data migration...\n');
  console.log(`Strapi URL: ${STRAPI_URL}\n`);

  try {
    // Load data files
    const dataDir = path.join(__dirname, '../BlackEagleGroup.React/src/data');

    // Services
    const servicesData = JSON.parse(fs.readFileSync(path.join(dataDir, 'services.json'), 'utf-8'));
    await migrateServices(servicesData.services);
    console.log('Services migrated!\n');

    // Clients
    if (fs.existsSync(path.join(dataDir, 'clients.json'))) {
      const clientsData = JSON.parse(fs.readFileSync(path.join(dataDir, 'clients.json'), 'utf-8'));
      await migrateClients(clientsData.clients || clientsData);
      console.log('Clients migrated!\n');
    }

    // Events
    if (fs.existsSync(path.join(dataDir, 'events.json'))) {
      const eventsData = JSON.parse(fs.readFileSync(path.join(dataDir, 'events.json'), 'utf-8'));
      await migrateEvents(eventsData.events || eventsData);
      console.log('Events migrated!\n');
    }

    // Strategic Partners
    if (fs.existsSync(path.join(dataDir, 'strategicPartners.js'))) {
      // Handle JS file export
      const partnersModule = require(path.join(dataDir, 'strategicPartners.js'));
      const partners = partnersModule.strategicPartners || partnersModule.default || partnersModule;
      await migrateStrategicPartners(partners);
      console.log('Strategic Partners migrated!\n');
    }

    console.log('Migration completed successfully! 🎉');
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

main();
