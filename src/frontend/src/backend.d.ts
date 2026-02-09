import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SceneSettings {
    renderQuality: RenderQuality;
    cameraPreset: CameraPreset;
}
export enum CameraPreset {
    firstPerson = "firstPerson",
    topOrthographic = "topOrthographic",
    thirdPersonMap = "thirdPersonMap",
    thirdPersonView = "thirdPersonView",
    thirdPersonIsometric = "thirdPersonIsometric",
    default_ = "default",
    topIsometric = "topIsometric"
}
export enum RenderQuality {
    quality = "quality",
    performance = "performance",
    balanced = "balanced"
}
export interface backendInterface {
    getAllSettings(): Promise<Array<[Principal, SceneSettings]>>;
    getSettings(): Promise<SceneSettings>;
    resetSettings(): Promise<void>;
    saveSettings(newSettings: SceneSettings): Promise<void>;
}
