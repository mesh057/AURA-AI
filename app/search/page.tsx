import SearchClient from "@/components/SearchClient";
import { articles } from "@/lib/news";
export default function SearchPage(){return <main className="container py-12"><h1 className="text-4xl font-black">Explore TechPulse</h1><p className="muted mt-3 mb-8">Search stories by title, topic or category.</p><SearchClient articles={articles}/></main>}