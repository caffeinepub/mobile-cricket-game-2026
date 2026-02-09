import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { Fog } from 'three';
import { useRenderSettings } from '../perf/useRenderSettings';

export default function PostProcessingStack() {
  const { scene } = useThree();
  const { enablePostProcessing } = useRenderSettings();

  useEffect(() => {
    if (!enablePostProcessing) {
      // Reset any fog effects when disabled
      scene.fog = null;
      return;
    }

    // Use fog as a lightweight alternative to depth of field for mobile
    // This creates a subtle depth effect without heavy post-processing
    const fogColor = 0x1a1a2e;
    const fogNear = 8;
    const fogFar = 20;
    
    scene.fog = new Fog(fogColor, fogNear, fogFar);

    return () => {
      scene.fog = null;
    };
  }, [enablePostProcessing, scene]);

  // This component doesn't render anything, it just manages fog
  return null;
}
