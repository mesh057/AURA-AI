import Link from "next/link";
import type { Article } from "@/lib/news";

export default function ArticleCard({ article, compact=false }: { article: Article; compact?: boolean }) {
  return <article className="panel overflow-hidden group">
    <Link href={`/article/${article.id}`} className="block">
      <div className={`${compact ? "h-40" : "h-52"} overflow-hidden bg-slate-800`}><img src={article.image} alt="" className="article-image group-hover:scale-[1.03] transition duration-500"/></div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3"><span className="text-xs text-blue-300">{article.category}</span><span className="text-xs muted">· {article.readTime}</span></div>
        <h3 className="font-bold text-lg leading-snug group-hover:text-blue-300">{article.title}</h3>
        {!compact && <p className="muted text-sm leading-6 mt-3">{article.excerpt}</p>}
        <div className="muted text-xs mt-4">{article.author} · {article.date}</div>
      </div>
    </Link>
  </article>;
}