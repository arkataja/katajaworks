import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import { site } from "./src/site.ts";

export default defineConfig({
  site: site.url,
  output: "static", // static pages; the contact form endpoint is the one dynamic page
  // Pages are built as en.html (not en/index.html), so /en is served without a redirect
  // to /en/. Internal links have no trailing slash.
  build: { format: "file" },
  adapter: cloudflare({ imageService: "compile" }),
  session: false,
});
