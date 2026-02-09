import { useRef, useCallback } from 'react';
import { PerspectiveCamera } from 'three';
import { useSceneSettings } from '../../hooks/useSceneSettings';
import { CameraPreset } from '../../backend';

export function useCinematicCamera() {
  const cameraRef = useRef<PerspectiveCamera>(null);
  const { settings, updateSettings } = useSceneSettings();

  const resetCamera = useCallback(() => {
    if (cameraRef.current) {
      // Reset to default hero angle
      cameraRef.current.position.set(3, 1.8, 5);
      cameraRef.current.lookAt(0, 1.2, 0);
      
      // Update settings
      updateSettings({
        ...settings,
        cameraPreset: CameraPreset.default_
      });
    }
  }, [settings, updateSettings]);

  const applyCameraPreset = useCallback((preset: CameraPreset) => {
    if (!cameraRef.current) return;

    switch (preset) {
      case CameraPreset.default_:
        cameraRef.current.position.set(3, 1.8, 5);
        break;
      case CameraPreset.thirdPersonView:
        cameraRef.current.position.set(4, 2, 6);
        break;
      case CameraPreset.firstPerson:
        cameraRef.current.position.set(0.5, 2, 1);
        break;
      case CameraPreset.topIsometric:
        cameraRef.current.position.set(5, 10, 5);
        break;
      default:
        cameraRef.current.position.set(3, 1.8, 5);
    }

    cameraRef.current.lookAt(0, 1.2, 0);
    updateSettings({ ...settings, cameraPreset: preset });
  }, [settings, updateSettings]);

  return {
    cameraRef,
    resetCamera,
    applyCameraPreset,
    currentPreset: settings.cameraPreset
  };
}
