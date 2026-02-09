import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export default function PromoPreview() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative">
      {/* Toggle button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="absolute -top-10 left-1/2 -translate-x-1/2 w-12 h-10 rounded-t-xl bg-card/80 backdrop-blur-sm border border-border border-b-0 flex items-center justify-center hover:bg-card transition-colors pointer-events-auto"
        aria-label={isExpanded ? 'Hide preview' : 'Show preview'}
      >
        {isExpanded ? (
          <ChevronDown className="w-5 h-5 text-foreground" />
        ) : (
          <ChevronUp className="w-5 h-5 text-foreground" />
        )}
      </button>

      {/* Expandable content */}
      {isExpanded && (
        <div className="bg-card/90 backdrop-blur-md border-t border-border p-4 animate-slide-up">
          <div className="container mx-auto max-w-4xl">
            <h3 className="text-sm font-semibold text-foreground mb-3">Game Preview</h3>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Hero Banner */}
              <div className="relative aspect-video rounded-lg overflow-hidden border border-border">
                <img
                  src="/assets/generated/cricket-hero-banner.dim_3840x2160.png"
                  alt="Cricket Game Hero Banner"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-3">
                  <p className="text-xs font-medium text-foreground">Hero Banner</p>
                </div>
              </div>

              {/* App Icon */}
              <div className="relative aspect-square rounded-lg overflow-hidden border border-border bg-card">
                <img
                  src="/assets/generated/cricket-app-icon.dim_1024x1024.png"
                  alt="Cricket Game App Icon"
                  className="w-full h-full object-contain p-4"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-3">
                  <p className="text-xs font-medium text-foreground">App Icon</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mt-3 text-center">
              Mobile Cricket Game 2026 - Cinematic gameplay experience
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
