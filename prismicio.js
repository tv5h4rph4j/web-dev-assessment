import * as prismic from "@prismicio/client";
import { enableAutoPreviews } from "@prismicio/next";

export const repositoryName =
    process.env.NEXT_PUBLIC_PRISMIC_ENVIRONMENT || "your-repo-name";

export function createClient(config = {}) {
    const client = prismic.createClient(repositoryName, {
        ...config,
    });

    enableAutoPreviews({ client });

    return client;
}