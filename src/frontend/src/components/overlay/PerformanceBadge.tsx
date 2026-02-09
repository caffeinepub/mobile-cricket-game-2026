import { useRenderSettings } from '../../scene/perf/useRenderSettings';
import { RenderQuality } from '../../backend';
import { Zap, Gauge, Sparkles } from 'lucide-react';

export default function PerformanceBadge() {
  const { currentQuality } = useRenderSettings();

  const getQualityConfig = () => {
    switch (currentQuality) {
      case RenderQuality.performance:
        return {
          label: 'Performance',
          icon: Zap,
          color: 'text-secondary',
          bgColor: 'bg-secondary/20'
        };
      case RenderQuality.balanced:
        return {
          label: 'Balanced',
          icon: Gauge,
          color: 'text-primary',
          bgColor: 'bg-primary/20'
        };
      case RenderQuality.quality:
        return {
          label: 'Quality',
          icon: Sparkles,
          color: 'text-accent',
          bgColor: 'bg-accent/20'
        };
      default:
        return {
          label: 'Balanced',
          icon: Gauge,
          color: 'text-primary',
          bgColor: 'bg-primary/20'
        };
    }
  };

  const config = getQualityConfig();
  const Icon = config.icon;

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border ${config.bgColor} backdrop-blur-sm`}>
      <Icon className={`w-4 h-4 ${config.color}`} />
      <span className="text-xs font-medium text-foreground">{config.label}</span>
    </div>
  );
}
