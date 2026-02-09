import { useMemo } from 'react';
import { useSceneSettings } from '../../hooks/useSceneSettings';
import { RenderQuality } from '../../backend';

export function useRenderSettings() {
  const { settings, updateSettings } = useSceneSettings();

  const renderConfig = useMemo(() => {
    switch (settings.renderQuality) {
      case RenderQuality.performance:
        return {
          pixelRatio: Math.min(window.devicePixelRatio, 1),
          antialias: false,
          enablePostProcessing: false,
          dofIntensity: 0,
          shadowMapSize: 512
        };
      case RenderQuality.balanced:
        return {
          pixelRatio: Math.min(window.devicePixelRatio, 1.5),
          antialias: true,
          enablePostProcessing: true,
          dofIntensity: 2,
          shadowMapSize: 1024
        };
      case RenderQuality.quality:
        return {
          pixelRatio: Math.min(window.devicePixelRatio, 2),
          antialias: true,
          enablePostProcessing: true,
          dofIntensity: 3,
          shadowMapSize: 2048
        };
      default:
        return {
          pixelRatio: Math.min(window.devicePixelRatio, 1.5),
          antialias: true,
          enablePostProcessing: true,
          dofIntensity: 2,
          shadowMapSize: 1024
        };
    }
  }, [settings.renderQuality]);

  const setQuality = (quality: RenderQuality) => {
    updateSettings({ ...settings, renderQuality: quality });
  };

  return {
    ...renderConfig,
    currentQuality: settings.renderQuality,
    setQuality
  };
}
