import TimelineItem from "@/components/TimelineItem";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface TimelineEvent {
  id: number;
  year: number;
  title: string;
  description: string;
  category: string;
  color: string;
  image?: string;
}

export default function Home() {
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Import the timeline data
    const loadTimeline = async () => {
      try {
        const response = await fetch("/timeline-data.json");
        const data = await response.json();
        setTimeline(data.timeline);
      } catch (error) {
        console.error("Error loading timeline:", error);
      } finally {
        setLoading(false);
      }
    };

    loadTimeline();
  }, []);

  const filteredTimeline =
    selectedCategory === null
      ? timeline
      : timeline.filter((item) => item.category === selectedCategory);

  const categories = [
    { id: "origins", label: "Orígenes" },
    { id: "foundations", label: "Fundamentos" },
    { id: "protocols", label: "Protocolos" },
    { id: "web", label: "Web" },
    { id: "browsers", label: "Navegadores" },
    { id: "services", label: "Servicios" },
    { id: "social", label: "Redes Sociales" },
    { id: "mobile", label: "Era Móvil" },
    { id: "future", label: "Futuro" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-foreground">Cargando línea de tiempo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 dark:from-blue-600/20 dark:via-purple-600/20 dark:to-pink-600/20" />
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center slide-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              La Evolución del Internet
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Descubre cómo una red militar experimental se transformó en la
              infraestructura global que conecta a miles de millones de personas
              en todo el mundo.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button
                onClick={() => setSelectedCategory(null)}
                variant={selectedCategory === null ? "default" : "outline"}
                className="rounded-full"
              >
                Todos los Hitos
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Video Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            Video: La Historia del Internet
          </h2>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full aspect-video object-cover"
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            />
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              onClick={() =>
                setSelectedCategory(
                  selectedCategory === cat.id ? null : cat.id
                )
              }
              variant={selectedCategory === cat.id ? "default" : "outline"}
              size="sm"
              className="rounded-full text-xs"
            >
              {cat.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="container mx-auto px-4 py-16 pb-32">
        <div className="max-w-2xl mx-auto">
          {filteredTimeline.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No hay eventos para esta categoría.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredTimeline.map((item, index) => (
                <TimelineItem
                  key={item.id}
                  year={item.year}
                  title={item.title}
                  description={item.description}
                  category={item.category}
                  color={item.color}
                  image={item.image}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>
            Una línea de tiempo interactiva sobre la evolución del Internet
          </p>
          <p className="mt-2">
            Desde ARPANET (1969) hasta la era de la Inteligencia Artificial
            (2026)
          </p>
        </div>
      </footer>
    </div>
  );
}
