export const platforms = [
  { name: "macOS", api: "Metal" },
  { name: "Windows", api: "DirectX 12" },
  { name: "Linux", api: "Vulkan / OpenGL" },
  { name: "iOS", api: "Metal" },
  { name: "tvOS", api: "Metal" },
  { name: "watchOS", api: "SwiftUI Canvas / SceneKit" },
  { name: "visionOS", api: "Metal" },
  { name: "Android", api: "Vulkan / OpenGL ES" },
  { name: "Web", api: "WebGPU / WebGL" },
];

export const installCmd = "npm install @bloomengine/engine";
export const starterSetup = "npm init -y && npm install -D @perryts/perry@0.5.1665 && npm install @bloomengine/engine@0.4.19 && npm pkg set 'perry.allow.nativeLibrary[0]=@bloomengine/*'";
export const starterRun = "npx perry compile main.ts -o game && ./game";
export const docsQuickStart = "https://bloomengine.dev/docs#quick-start";
