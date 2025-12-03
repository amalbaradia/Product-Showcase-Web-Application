// pages/api/posts.js
import { requireAuth } from '../../lib/auth';
import { getSpace, getProductEntry } from '../../lib/ContentfulCMA';

// This function handles the API request
const handler = async (req, res) => {
    const { user } = req;       // Get the logged-in user (from requireAuth)
    const { id } = req.query;   // Get the product ID (if provided)

    try {
        // --- 1. POST: Create a new Product ---
        if (req.method === 'POST') {
            // Rule: Viewers cannot create content
            if (user.role === 'viewer') {
                return res.status(403).json({ message: 'Forbidden: Viewers cannot create products.' });
            }

            // Get the Contentful Environment
            const space = await getSpace();
            const env = await space.getEnvironment('master');

            // Create the entry
            const entry = await env.createEntry('product', {
                fields: {
                    title: { 'en-US': req.body.title },
                    description: { 'en-US': req.body.description },
                    // Rule: Author is automatically set to the current user's email
                    author: { 'en-US': user.email },
                    category: { 'en-US': req.body.category || 'General' }
                }
            });

            // Publish it immediately so it appears on the site
            await entry.publish();
            return res.status(201).json({ message: 'Product created successfully' });
        }

        // --- 2. PUT: Update an existing Product ---
        if (req.method === 'PUT') {
            if (!id) return res.status(400).json({ message: 'Product ID required' });

            // Fetch the current entry from Contentful
            const entry = await getProductEntry(id);
            const authorEmail = entry.fields.author['en-US'];

            // Rule: Only Admin OR the Original Author can edit
            if (user.role !== 'admin' && user.email !== authorEmail) {
                return res.status(403).json({ message: 'Forbidden: You do not own this product.' });
            }

            // Update the fields
            entry.fields.title['en-US'] = req.body.title;
            entry.fields.description['en-US'] = req.body.description;
            if (req.body.category) {
                entry.fields.category['en-US'] = req.body.category;
            }

            // Save and Publish (Contentful handles the versioning automatically here)
            const updatedEntry = await entry.update();
            await updatedEntry.publish();
            return res.status(200).json({ message: 'Product updated successfully' });
        }

        // --- 3. DELETE: Remove a Product ---
        if (req.method === 'DELETE') {
            if (!id) return res.status(400).json({ message: 'Product ID required' });

            // Fetch the entry to check ownership
            const entry = await getProductEntry(id);
            const authorEmail = entry.fields.author['en-US'];

            // Rule: Only Admin OR the Original Author can delete
            if (user.role !== 'admin' && user.email !== authorEmail) {
                return res.status(403).json({ message: 'Forbidden: You do not own this product.' });
            }

            // Unpublish first, then delete
            await entry.unpublish();
            await entry.delete();
            return res.status(200).json({ message: 'Product deleted successfully' });
        }

        // If method is not POST, PUT, or DELETE
        return res.status(405).json({ message: 'Method Not Allowed' });

    } catch (error) {
        console.error('API Error:', error);
        return res.status(500).json({ message: error.message || 'Internal Server Error' });
    }
};

// Wrap the handler in "requireAuth" so only logged-in users can access it
export default requireAuth(handler);