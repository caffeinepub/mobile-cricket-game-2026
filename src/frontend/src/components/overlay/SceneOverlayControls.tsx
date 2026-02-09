import { useState } from 'react';
import { RotateCcw, Settings, Camera, Zap } from 'lucide-react';
import { useCinematicCamera } from '../../scene/camera/useCinematicCamera';
import { useRenderSettings } from '../../scene/perf/useRenderSettings';
import { RenderQuality } from '../../backend';
import PerformanceBadge from './PerformanceBadge';

export default function SceneOverlayControls() {
  const { resetCamera } = useCinematicCamera();
  const { currentQuality, setQuality } = useRenderSettings();
  const [showControls, setShowControls] = useState(false);

  const handleQualityToggle = () => {
    const qualities = [RenderQuality.performance, RenderQuality.balanced, RenderQuality.quality];
    const currentIndex = qualities.indexOf(currentQuality);
    const nextIndex = (currentIndex + 1) % qualities.length;
    setQuality(qualities[nextIndex]);
  };

  return (
    <>
      {/* Top-right controls */}
      <div className="absolute top-4 right-4 safe-top safe-right flex flex-col gap-2 pointer-events-auto">
        {/* Settings toggle */}
        <button
          onClick={() => setShowControls(!showControls)}
          className="w-12 h-12 rounded-full bg-card/80 backdrop-blur-sm border border-border shadow-lg flex items-center justify-center hover:bg-card transition-colors"
          aria-label="Toggle controls"
        >
          <Settings className="w-5 h-5 text-foreground" />
        </button>

        {/* Expandable controls */}
        {showControls && (
          <div className="flex flex-col gap-2 animate-slide-up">
            {/* Reset camera */}
            <button
              onClick={resetCamera}
              className="w-12 h-12 rounded-full bg-card/80 backdrop-blur-sm border border-border shadow-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="Reset camera"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            {/* Quality toggle */}
            <button
              onClick={handleQualityToggle}
              className="w-12 h-12 rounded-full bg-card/80 backdrop-blur-sm border border-border shadow-lg flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors"
              aria-label="Toggle quality"
            >
              <Zap className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Performance badge */}
      <div className="absolute top-4 left-4 safe-top safe-left pointer-events-auto">
        <PerformanceBadge />
      </div>

      {/* Bottom help text */}
      <div className="absolute bottom-20 left-0 right-0 text-center pointer-events-none safe-bottom">
        <div className="inline-block bg-card/60 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
          <p className="text-xs text-muted-foreground flex items-center gap-2">
            <Camera className="w-4 h-4" />
            <span>Drag to rotate • Pinch to zoom</span>
          </p>
        </div>
      </div>
    </>
  );
}
