"use client";

import { Facebook, Twitter, Instagram } from "lucide-react";

export function HeroSection() {
  return (
    <section className="poker-bg py-8 md:py-10 px-4 text-center overflow-x-hidden">
      <div className="container mx-auto max-w-full">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Esto es <span className="text-white">Poker</span> <span className="poker-red">Fiebre</span>
        </h1>

        <p className="text-lg md:text-xl text-white/90 mb-6 max-w-4xl mx-auto">
          Poker Fiebre es tu camino para transformar tu juego y tus ganancias. Únete y conviértete en el próximo grinder exitoso.
        </p>
      </div>
    </section>
  );
}
