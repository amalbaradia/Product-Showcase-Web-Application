// lib/ContentfulCMA.js
import * as contentful from 'contentful-management';

// Get keys from .env.local
const spaceId = process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID;
const managementToken = process.env.CONTENTFUL_MANAGEMENT_TOKEN;

// Safety check
if (!spaceId || !managementToken) {
    throw new Error('Missing CMA credentials. Check .env.local for CONTENTFUL_MANAGEMENT_TOKEN');
}

// Create the Management Client
const cmaClient = contentful.createClient({
    accessToken: managementToken,
});

// Helper: Get the specific Contentful Space
// We cache it so we don't reconnect every single time
let spaceCache = null;
export async function getSpace() {
    if (!spaceCache) {
        spaceCache = await cmaClient.getSpace(spaceId);
    }
    return spaceCache;
}

// Helper: Get a specific Product Entry to Edit/Delete
export async function getProductEntry(productId) {
    const space = await getSpace();
    // 'master' is the default environment name in Contentful
    const environment = await space.getEnvironment('master');
    return environment.getEntry(productId);
}