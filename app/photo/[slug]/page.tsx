import PhotoCard from "@/components/gallery/PhotoCard";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PhotoPage({ params }: PageProps) {
  const { slug } = await params;
  if (!slug) return notFound();
  const id = slug.padStart(2, "0");
  const src = `/images/img-${id}.png`;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0b1220] flex items-center justify-center">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl animate-pulse" />
        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-size-[48px_48px]" />
        <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/40" />
      </div>
      <main className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center gap-12">
        <Link
          href="/"
          className="group flex mb-8 h-20 w-72 items-center justify-center gap-3 rounded-2xl bg-white/10 px-10 py-6 text-2xl font-bold text-white ring-1 ring-white/20 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:bg-white/20 hover:scale-105 active:scale-95"
        >
          <span className="text-3xl transition-transform group-hover:-translate-x-1">
            ←
          </span>
          Back to Gallery
        </Link>
        <div className="w-full max-w-[90vw] md:max-w-4xl">
          <PhotoCard src={src} id={id} priority={id === "01"} />
        </div>
      </main>
    </div>
  );
}
