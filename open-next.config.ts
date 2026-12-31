import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache: every page reads the forum database per request.
export default defineCloudflareConfig({});
