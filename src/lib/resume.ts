import { existsSync } from "node:fs";
import path from "node:path";
import { site } from "@/data/site";

/**
 * The resume link is offered only when the PDF is really in /public.
 * Checked once when the server module loads (at build time for static pages).
 */
const resumeExists = existsSync(path.join(process.cwd(), "public", site.resumePath));

export const resumeHref: string | null = resumeExists ? site.resumePath : null;
