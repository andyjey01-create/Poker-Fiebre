import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { CasinoCard } from "@/components/CasinoCard";
import { Facebook, Twitter, Instagram } from "lucide-react";

export default function Home() {
  const casinoData = [
    {
      name: "CoinPoker",
      logo: "/coinpoker-new.png",
      initials: "CP",
      color: "#e53e3e"
    },
    {
      name: "WPT Global",
      logo: "/wpt-new.png",
      initials: "WPT",
      color: "#2563eb"
    },
    {
      name: "GGPoker",
      logo: "/ggpoker-new.png",
      initials: "GG",
      color: "#dc2626"
    },
    {
      name: "Phenom Poker",
      logo: "/phenom-correct.png",
      initials: "PP",
      color: "#9333ea"
    }
  ];

  return (
    <div className="min-h-screen poker-bg dark overflow-x-hidden max-w-full">
      <Header />

      <main className="overflow-x-hidden">
        <HeroSection />

        {/* Casino Cards Section - Moved up right after hero */}
        <section className="px-4 overflow-x-hidden">
          <div className="container mx-auto max-w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {casinoData.map((casino, index) => (
                <CasinoCard key={index} {...casino} />
              ))}
            </div>
          </div>
        </section>

        {/* Additional Content Sections */}
        <section className="py-16 px-4 border-t border-border/20 overflow-x-hidden">
          <div className="container mx-auto max-w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-white">Los Mejores Videos de Poker Fiebre</h2>
                <div className="space-y-4">
                  <div className="bg-card rounded-lg p-6 border border-border">
                    <h3 className="text-xl font-semibold text-white mb-2">Videos Trending de Poker Fiebre</h3>
                    <p className="text-white/70 mb-4">Aprende las técnicas más efectivas para maximizar tus ganancias en mesas de cash game.</p>
                    <span className="text-poker-red font-semibold">Ver Video →</span>
                  </div>
                  <div className="bg-card rounded-lg p-6 border border-border">
                    <h3 className="text-xl font-semibold text-white mb-2">Historias de Grinders Exitosos</h3>
                    <p className="text-white/70 mb-4">Descubre cómo los mejores grinders transformaron su juego y sus vidas.</p>
                    <span className="text-poker-red font-semibold">Leer Historia →</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-white">Freerolls y Herramientas</h2>
                <div className="space-y-4">
                  <div className="bg-card rounded-lg p-6 border border-border">
                    <h3 className="text-xl font-semibold text-white mb-2">Contraseñas de Freerolls Exclusivos</h3>
                    <p className="text-white/70 mb-4">Accede a los mejores freerolls con premios garantizados solo para miembros de Poker Fiebre.</p>
                    <span className="text-poker-red font-semibold">Ver Contraseñas →</span>
                  </div>
                  <div className="bg-card rounded-lg p-6 border border-border">
                    <h3 className="text-xl font-semibold text-white mb-2">Calculadora de Manos Poker Fiebre</h3>
                    <p className="text-white/70 mb-4">Usa nuestra calculadora exclusiva para mejorar tu toma de decisiones en tiempo real.</p>
                    <span className="text-poker-red font-semibold">Usar Calculadora →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-muted/10 border-t border-border/20 py-12 px-4 overflow-x-hidden">
          <div className="container mx-auto max-w-full">
            {/* Social Media Icons - Moved from hero */}
            <div className="flex justify-center space-x-6 mb-8">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                <Facebook className="w-6 h-6 text-white" />
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                <Twitter className="w-6 h-6 text-white" />
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                <Instagram className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Acerca de Poker Fiebre</h3>
                <p className="text-white/70 mb-4">
                  La fuente líder de noticias, guías, estrategias y reseñas de póker en español desde 2024.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Contenido</h3>
                <ul className="space-y-2 text-white/70">
                  <li>Videos de Poker</li>
                  <li>Artículos Exclusivos</li>
                  <li>Historias de Grinders</li>
                  <li>Estrategias Avanzadas</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Freerolls</h3>
                <ul className="space-y-2 text-white/70">
                  <li>Contraseñas Exclusivas</li>
                  <li>Mejores Sitios</li>
                  <li>Promociones Activas</li>
                  <li>Bonos Especiales</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Herramientas</h3>
                <ul className="space-y-2 text-white/70">
                  <li>Calculadora de Manos</li>
                  <li>Tu vs Bot</li>
                  <li>Quizzes de Poker</li>
                  <li>Análisis de Jugadas</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-border/20 mt-8 pt-8 text-center">
              <p className="text-white/60">© 2024 Poker Fiebre. Todos los derechos reservados.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
