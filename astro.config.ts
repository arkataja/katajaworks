import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import { site } from "./src/site.ts";

export default defineConfig({
  site: site.url,
  output: "static", // static pages; the contact form endpoint is the one dynamic page
  // Pages are built as sv.html (not sv/index.html), so /sv is served without a redirect
  // to /sv/. Internal links have no trailing slash.
  build: { format: "file" },
  adapter: cloudflare({ imageService: "compile" }),
  session: false,
});
