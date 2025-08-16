"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useState } from "react";

interface CasinoCardProps {
  name: string;
  logo: string;
  initials: string;
  color: string;
}

export function CasinoCard({ name, logo, initials, color }: CasinoCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <Card className="casino-card bg-card/80 backdrop-blur-sm border-border">
      <CardContent className="p-6">
        <div className="flex flex-col items-center space-y-4 mb-6">
          <div
            className="w-32 h-32 rounded-xl flex items-center justify-center overflow-hidden border border-white/30 backdrop-blur-sm shadow-xl"
            style={{
              backgroundColor: imageError
                ? color
                : name === "CoinPoker"
                  ? "#ffffff"
                  : name === "WPT Global"
                    ? "#000000"
                    : "rgba(255, 255, 255, 0.05)"
            }}
          >
            {imageError ? (
              <span className="text-white font-bold text-xl">{initials}</span>
            ) : (
              <Image
                src={logo}
                alt={`${name} logo`}
                width={400}
                height={400}
                className={`w-full h-full ${name === "CoinPoker" || name === "WPT Global" ? "object-contain p-1" : "object-cover"}`}
                onError={() => setImageError(true)}
                quality={95}
                priority
              />
            )}
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-white">{name}</h3>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-3">
          <Button variant="outline" className="w-full bg-muted/50 border-border hover:bg-muted text-white">
            Reseña
          </Button>

          <Button className="w-full bg-poker-red hover:bg-poker-red/90 text-white">
            Visitar Sitio →
          </Button>
        </div>

        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground">
            Se aplican T&C | Juega Responsablemente | GambleAware
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
