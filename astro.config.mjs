// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

/** Project site under the user domain; base isolates all asset paths. */
export default defineConfig({
  site: "https://asrock0805.github.io",
  base: "/Taiwan-Motor-Culture",
  output: "static",
  vite: { plugins: [tailwindcss()] },
});
