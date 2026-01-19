"use client";

import Image from "next/image";

type Props = {
  src: string;
  id: string;
  priority?: boolean;
};

export default function PhotoCard({ src, id, priority }: Props) {
  return (
    <div
      className="group relative overflow-hidden rounded-3xl bg-white/8 ring-1 ring-white/15 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.65)] transition duration-500 hover:shadow-[0_28px_90px_-28px_rgba(0,0,0,0.8)]"
      onMouseMove={(e) => {
        const el = e.currentTarget as HTMLElement;
        const r = el.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        el.style.setProperty("--x", `${x}%`);
        el.style.setProperty("--y", `${y}%`);
      }}
    >
      <div className="pointer-events-none absolute inset-0 before:absolute before:inset-0 before:opacity-0 before:transition before:duration-700 before:bg-[radial-gradient(600px_circle_at_var(--x,50%)_var(--y,30%),rgba(34,211,238,0.25),transparent_40%)] after:absolute after:-inset-0.5 after:rounded-[26px] after:opacity-0 after:transition after:duration-700 after:bg-linear-to-r after:from-cyan-400/40 after:via-fuchsia-400/40 after:to-cyan-400/40 group-hover:before:opacity-100 group-hover:after:opacity-100" />
      <div className="relative aspect-4/3 w-full cursor-pointer overflow-hidden rounded-3xl">
        <Image
          src={src}
          alt={`Image ${id}`}
          fill
          priority={priority}
          className="object-center transition duration-700 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 1024px) 100vw, 720px"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent opacity-80 transition duration-700 group-hover:opacity-95" />
      </div>
    </div>
  );
}
