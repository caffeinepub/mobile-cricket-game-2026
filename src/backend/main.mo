import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Order "mo:core/Order";

actor {
  type CameraPreset = {
    #default;
    #thirdPersonView;
    #thirdPersonMap;
    #firstPerson;
    #topIsometric;
    #topOrthographic;
    #thirdPersonIsometric;
  };

  module CameraPreset {
    public func compare(a : CameraPreset, b : CameraPreset) : Order.Order {
      switch (a, b) {
        case (#default, #default) { #equal };
        case (#default, _) { #less };
        case (_, #default) { #greater };

        case (#thirdPersonView, #thirdPersonView) { #equal };
        case (#thirdPersonView, _) { #less };
        case (_, #thirdPersonView) { #greater };

        case (#thirdPersonMap, #thirdPersonMap) { #equal };
        case (#thirdPersonMap, _) { #less };
        case (_, #thirdPersonMap) { #greater };

        case (#firstPerson, #firstPerson) { #equal };
        case (#firstPerson, _) { #less };
        case (_, #firstPerson) { #greater };

        case (#topIsometric, #topIsometric) { #equal };
        case (#topIsometric, _) { #less };
        case (_, #topIsometric) { #greater };

        case (#topOrthographic, #topOrthographic) { #equal };
        case (#topOrthographic, _) { #less };
        case (_, #topOrthographic) { #greater };

        case (#thirdPersonIsometric, #thirdPersonIsometric) { #equal };
      };
    };
  };

  type RenderQuality = {
    #performance;
    #balanced;
    #quality;
  };

  module RenderQuality {
    public func compare(a : RenderQuality, b : RenderQuality) : Order.Order {
      switch (a, b) {
        case (#performance, #performance) { #equal };
        case (#performance, _) { #less };
        case (_, #performance) { #greater };

        case (#balanced, #balanced) { #equal };
        case (#balanced, _) { #less };
        case (_, #balanced) { #greater };

        case (#quality, #quality) { #equal };
      };
    };
  };

  type SceneSettings = {
    cameraPreset : CameraPreset;
    renderQuality : RenderQuality;
  };

  module SceneSettings {
    public func compare(a : SceneSettings, b : SceneSettings) : Order.Order {
      switch (CameraPreset.compare(a.cameraPreset, b.cameraPreset)) {
        case (#equal) { RenderQuality.compare(a.renderQuality, b.renderQuality) };
        case (order) { order };
      };
    };
  };

  let defaultSettings = {
    cameraPreset = #default;
    renderQuality = #balanced;
  };

  let settingsMap = Map.empty<Principal, SceneSettings>();

  public shared ({ caller }) func saveSettings(newSettings : SceneSettings) : async () {
    if (Principal.equal(caller, Principal.fromText("2vxsx-fae"))) {
      Runtime.trap("Anonymous users cannot save settings.");
    };

    settingsMap.add(caller, newSettings);
  };

  public shared ({ caller }) func getSettings() : async SceneSettings {
    switch (settingsMap.get(caller)) {
      case (?settings) { settings };
      case (null) {
        defaultSettings;
      };
    };
  };

  public shared ({ caller }) func resetSettings() : async () {
    if (Principal.equal(caller, Principal.fromText("2vxsx-fae"))) {
      Runtime.trap("Anonymous users cannot reset settings.");
    };

    settingsMap.add(caller, defaultSettings);
  };

  public shared ({ caller }) func getAllSettings() : async [(Principal, SceneSettings)] {
    settingsMap.toArray();
  };
};
