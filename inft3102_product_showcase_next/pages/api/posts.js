// pages/api/posts.js
import { requireAuth } from '../../lib/auth';
import { getSpace, getProductEntry } from '../../lib/ContentfulCMA';

const handler = async (req, res) => {
    const { user } = req;
    const { id } = req.query;

    try {
        // --- 1. POST: Create a new Product ---
        if (req.method === 'POST') {
            if (user.role === 'viewer') {
                return res.status(403).json({ message: 'Forbidden: Viewers cannot create products.' });
            }

            const space = await getSpace();
            const env = await space.getEnvironment('master');

            const entry = await env.createEntry('product', {
                fields: {
                    title: { 'en-US': req.body.title },
                    description: { 'en-US': req.body.description },
                    author: { 'en-US': user.email },
                    category: { 'en-US': req.body.category || 'General' },
                    price: { 'en-US': parseFloat(req.body.price) || 0 }
                }
            });

            await entry.publish();
            return res.status(201).json({ message: 'Product created successfully' });
        }

        // --- 2. PUT & DELETE Setup ---
        if (req.method === 'PUT' || req.method === 'DELETE') {
            if (!id) return res.status(400).json({ message: 'Product ID required' });

            const entry = await getProductEntry(id);

            // --- SAFETY FIX START ---
            // If author field is missing (deleted data), default to empty string to prevent crash
            const authorField = entry.fields.author;
            const authorEmail = authorField ? authorField['en-US'] : '';
            // --- SAFETY FIX END ---

            // Permission Check
            if (user.role !== 'admin' && user.email !== authorEmail) {
                return res.status(403).json({ message: 'Forbidden: You do not own this product.' });
            }

            // --- 3. DELETE ---
            if (req.method === 'DELETE') {
                await entry.unpublish();
                await entry.delete();
                return res.status(200).json({ message: 'Product deleted successfully' });
            }

            // --- 4. PUT (Update) ---
            if (req.method === 'PUT') {
                // Update Title
                if (!entry.fields.title) entry.fields.title = {}; // Safety check
                entry.fields.title['en-US'] = req.body.title;

                // Update Description
                if (!entry.fields.description) entry.fields.description = {}; // Safety check
                entry.fields.description['en-US'] = req.body.description;

                // Update Category (SAFETY FIX: Create object if it doesn't exist)
                if (req.body.category) {
                    entry.fields.category = { 'en-US': req.body.category };
                }

                // Update Price (SAFETY FIX: Create object if it doesn't exist)
                if (req.body.price !== undefined) {
                    entry.fields.price = { 'en-US': parseFloat(req.body.price) };
                }

                const updatedEntry = await entry.update();
                await updatedEntry.publish();
                return res.status(200).json({ message: 'Product updated successfully' });
            }
        }

        return res.status(405).json({ message: 'Method Not Allowed' });

    } catch (error) {
        console.error('API Error:', error);
        return res.status(500).json({ message: error.message || 'Internal Server Error' });
    }
};

export default requireAuth(handler);