import { Suspense, useState } from 'react';
import CricketSceneCanvas from '../scene/CricketSceneCanvas';
import SceneOverlayControls from '../components/overlay/SceneOverlayControls';
import PromoPreview from '../components/promo/PromoPreview';
import { Loader2 } from 'lucide-react';

export default function CricketCinematicScenePage() {
  const [isSceneReady, setIsSceneReady] = useState(false);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      {/* Loading poster - hero banner */}
      {!isSceneReady && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-background animate-fade-in">
          <div className="relative w-full h-full">
            <img
              src="/assets/generated/cricket-hero-banner.dim_3840x2160.png"
              alt="Cricket Game Loading"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center stadium-gradient">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="text-lg font-semibold text-primary">Loading Stadium...</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3D Scene Canvas */}
      <Suspense fallback={null}>
        <CricketSceneCanvas onReady={() => setIsSceneReady(true)} />
      </Suspense>

      {/* Overlay Controls */}
      {isSceneReady && (
        <div className="absolute inset-0 pointer-events-none z-20">
          <SceneOverlayControls />
        </div>
      )}

      {/* Promo Preview Section */}
      {isSceneReady && (
        <div className="absolute bottom-0 left-0 right-0 z-30 pointer-events-auto safe-bottom">
          <PromoPreview />
        </div>
      )}

      {/* Footer Attribution */}
      <footer className="absolute bottom-2 left-0 right-0 z-40 text-center text-xs text-muted-foreground safe-bottom pointer-events-none">
        <p>
          © {new Date().getFullYear()} Built with ❤️ using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'cricket-game-2026'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline pointer-events-auto"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
