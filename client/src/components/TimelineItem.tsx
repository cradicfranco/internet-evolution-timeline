import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface TimelineItemProps {
  year: number;
  title: string;
  description: string;
  category: string;
  color: string;
  image?: string;
  index: number;
}

export default function TimelineItem({
  year,
  title,
  description,
  category,
  color,
  image,
  index,
}: TimelineItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const colorMap: Record<string, string> = {
    "from-red-600 to-red-400": "bg-red-600",
    "from-orange-600 to-orange-400": "bg-orange-600",
    "from-yellow-600 to-yellow-400": "bg-yellow-600",
    "from-green-600 to-green-400": "bg-green-600",
    "from-cyan-600 to-cyan-400": "bg-cyan-600",
    "from-blue-600 to-blue-400": "bg-blue-600",
    "from-indigo-600 to-indigo-400": "bg-indigo-600",
    "from-purple-600 to-purple-400": "bg-purple-600",
    "from-pink-600 to-pink-400": "bg-pink-600",
    "from-rose-600 to-rose-400": "bg-rose-600",
    "from-red-500 to-pink-500": "bg-red-500",
    "from-blue-500 to-cyan-500": "bg-blue-500",
    "from-gray-600 to-gray-400": "bg-gray-600",
    "from-purple-600 to-pink-400": "bg-purple-600",
  };

  const dotColor = colorMap[color] || "bg-blue-600";

  return (
    <div
      className="timeline-item fade-in"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Timeline dot */}
      <div className={`timeline-dot ${dotColor}`} />

      {/* Timeline connector */}
      <div className={`timeline-connector text-current`} />

      {/* Content card */}
      <Card
        className="timeline-content cursor-pointer group"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="timeline-year bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300">
              {year}
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground mb-2">{category}</p>
            {!isExpanded && (
              <p className="text-sm text-foreground line-clamp-2">
                {description}
              </p>
            )}
          </div>
          <div className="flex-shrink-0 pt-1">
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-accent" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
            )}
          </div>
        </div>

        {/* Expanded content */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-border space-y-3 slide-in">
            <p className="text-sm text-foreground leading-relaxed">
              {description}
            </p>
            {image && (
              <div className="relative w-full h-48 rounded-lg overflow-hidden bg-muted">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            )}
            <div className="flex gap-2 pt-2">
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-white ${dotColor}`}
              >
                {category}
              </span>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
