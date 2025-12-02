import { createClient } from "contentful";

const space =
    process.env.CONTENTFUL_SPACE_ID || process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID;

const accessToken =
    process.env.CONTENTFUL_ACCESS_TOKEN ||
    process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN;

console.log("DEBUG SPACE:", space);
console.log("DEBUG TOKEN:", accessToken ? "exists" : "missing");

if (!space || !accessToken) {
    throw new Error(
        'Missing Contentful credentials. Check NEXT_PUBLIC_CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN in .env.local'
    );
}

const client = createClient({
    space,
    accessToken,
});

export default client;
