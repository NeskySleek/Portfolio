import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
export default function sitemap():MetadataRoute.Sitemap{const base="https://newmanogbo.work";return ["","/playground","/about","/experience","/contact",...projects.map(p=>`/work/${p.slug}`)].map(url=>({url:base+url,lastModified:new Date()}));}
