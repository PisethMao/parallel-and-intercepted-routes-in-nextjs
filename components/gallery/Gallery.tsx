import Image from "next/image";
import Link from "next/link";

export default function Gallery() {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
        {Array.from({ length: 12 }).map((_, index) => {
          const file = `img-${String(index + 1).padStart(2, "0")}.png`;
          return (
            <Link
              key={index}
              href={`/photo/${index + 1}`}
              className="group block overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden">
                <Image
                  src={`/images/${file}`}
                  alt={`Image ${index + 1}`}
                  fill
                  className="object-center transition-transform duration-500 group-hover:scale-[1.06]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={index === 0}
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
