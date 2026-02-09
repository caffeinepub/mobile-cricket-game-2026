import { useState, useEffect, useCallback } from 'react';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import { SceneSettings, CameraPreset, RenderQuality } from '../backend';

const DEFAULT_SETTINGS: SceneSettings = {
  cameraPreset: CameraPreset.default_,
  renderQuality: RenderQuality.balanced
};

const STORAGE_KEY = 'cricket-scene-settings';

export function useSceneSettings() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const [settings, setSettings] = useState<SceneSettings>(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  // Load settings on mount
  useEffect(() => {
    const loadSettings = async () => {
      setIsLoading(true);
      try {
        if (actor && identity) {
          // Load from backend if authenticated
          const backendSettings = await actor.getSettings();
          setSettings(backendSettings);
        } else {
          // Load from localStorage if anonymous
          const stored = localStorage.getItem(STORAGE_KEY);
          if (stored) {
            setSettings(JSON.parse(stored));
          }
        }
      } catch (error) {
        console.error('Failed to load settings:', error);
        // Fallback to localStorage
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setSettings(JSON.parse(stored));
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadSettings();
  }, [actor, identity]);

  // Update settings
  const updateSettings = useCallback(
    async (newSettings: SceneSettings) => {
      setSettings(newSettings);

      try {
        if (actor && identity) {
          // Save to backend if authenticated
          await actor.saveSettings(newSettings);
        } else {
          // Save to localStorage if anonymous
          localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
        }
      } catch (error) {
        console.error('Failed to save settings:', error);
        // Always save to localStorage as fallback
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
      }
    },
    [actor, identity]
  );

  // Reset settings
  const resetSettings = useCallback(async () => {
    setSettings(DEFAULT_SETTINGS);

    try {
      if (actor && identity) {
        await actor.resetSettings();
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (error) {
      console.error('Failed to reset settings:', error);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [actor, identity]);

  return {
    settings,
    updateSettings,
    resetSettings,
    isLoading
  };
}
