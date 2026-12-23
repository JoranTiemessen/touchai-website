import Link from "next/link";
import { getPublishedPosts } from "@/app/blog/posts";

// Fotoplek per blog: alleen echte foto's of schermafbeeldingen (geen AI, geen stock).
// Zolang er geen foto is, blijft het vlak een rustige plaatshouder.
const fotos: Record<string, string> = {};

export default function BlogDemo() {
  const posts = getPublishedPosts().slice(0, 3);
  return (
    <section id="blog" className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="label-mono mb-4" style={{ color: "#3474A0" }}>Blog</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em]" style={{ fontFamily: "'Inter Tight', sans-serif", color: "#0B1220" }}>
              Wat we zien bij het bouwen
            </h2>
          </div>
          <Link href="/blog" className="link-underline text-[15px] font-semibold text-brand-500">Alle artikelen</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="blog-kaart group rounded-2xl bg-white overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden blog-foto">
                {fotos[p.slug] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={fotos[p.slug]} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                ) : (
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="label-mono" style={{ color: "#8AAFC9" }}>Foto volgt</span>
                  </div>
                )}
                <span className="absolute left-4 top-4 label-mono px-2.5 py-1 rounded-md bg-white/90" style={{ color: "#2A5E83" }}>{p.category}</span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="text-[13px] text-gray-400 mb-3">{p.dateLabel}, {p.readingMinutes} min lezen</div>
                <h3 className="text-[19px] font-bold tracking-[-0.01em] text-gray-900 leading-snug mb-3 group-hover:text-brand-600 transition-colors" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                  {p.title}
                </h3>
                <p className="text-[15px] text-gray-500 leading-relaxed line-clamp-3">{p.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
