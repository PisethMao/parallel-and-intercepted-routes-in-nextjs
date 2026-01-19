"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { use, useEffect, useState } from "react";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default function PhotoModal({ params }: PageProps) {
  const router = useRouter();
  const { slug } = use(params);
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);
  const id = slug.padStart(2, "0");
  const src = `/images/img-${id}.png`;
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-opacity duration-300 ease-out ${
        isMounted ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-all duration-500"
        onClick={() => router.back()}
      />
      <div
        className={`relative bg-white/90 dark:bg-zinc-900/90 backdrop-blur-2xl rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] 
        border border-white/20 overflow-hidden max-w-5xl w-full max-h-[85vh] flex flex-col transform transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isMounted ? "scale-100 translate-y-0" : "scale-95 translate-y-8"
        }`}
      >
        <button
          type="button"
          onClick={() => router.back()}
          className="group absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center 
          backdrop-blur-md border border-white/20 transition-all duration-300 hover:rotate-90 hover:bg-red-500 hover:scale-110 active:scale-95 cursor-pointer"
        >
          <span className="relative z-10 font-light text-xl">✕</span>
          <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:animate-ping pointer-events-none" />
        </button>
        <div className="cursor-pointer relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] group/img overflow-hidden bg-zinc-800">
          <Image
            src={src}
            alt={`Photo ${id}`}
            fill
            className="object-center transition-transform duration-700 ease-in-out group-hover/img:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-500" />
        </div>
      </div>
    </div>
  );
}
