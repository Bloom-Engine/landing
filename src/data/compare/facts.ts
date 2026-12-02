import { platforms } from "../engine";

export const checked = "2026-12-02";
export const firstPost = "/blog/one-racing-game-six-ways";
export const secondPost = "/blog/same-prompt-three-more-engines";
export const experiment = "https://github.com/Bloom-Engine/racer-experiment";

const github = "https://github.com/";
const engine = github + "Bloom-Engine/engine/tree/3cde2788";
const registry = "https://registry.npmjs.org/";
export const sources: Record<string, string> = {
  engine, bloomRelease: registry + "@bloomengine/engine/latest", world: github + "Bloom-Engine/editor#status",
  watch: github + "Bloom-Engine/engine/blob/3cde2788/docs/watchos-target.md", bridge: github + "Bloom-Engine/three/tree/0392aa5",
  firstPost, secondPost, experiment, jump: "https://apps.apple.com/us/app/bloom-jump/id6761447092",
  three: github + "mrdoob/three.js", threeRelease: registry + "three/latest", threeEditor: "https://threejs.org/editor/",
  rapier: github + "mrdoob/three.js/blob/dev/docs/pages/RapierPhysics.html.md",
  wrapper: "https://raxxo.shop/blogs/lab/shipping-a-three-js-game-to-the-ios-app-store",
  context: "https://discourse.threejs.org/t/how-to-fix-context-lost-android-iphone-ios/56829",
  webkit: "https://bugs.webkit.org/show_bug.cgi?id=294338",
  phaser: github + "phaserjs/phaser/tree/v4.2.1", phaserRelease: "https://www.phaser.io/download/phaser4",
  phaserSite: "https://phaser.io/phaser4", phaserEditor: "https://phaser.io/editor", phaserPrice: "https://phaser.io/editor/pricing",
  capacitor: "https://phaser.io/tutorials/bring-your-phaser-game-to-ios-and-android-with-capacitor",
  godot: "https://godotengine.org/", godotLicense: "https://godotengine.org/license/", godotRelease: "https://godotengine.org/blog/release/",
  console: "https://godotengine.org/consoles/", godotCli: "https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html",
  godotRender: "https://docs.godotengine.org/en/stable/tutorials/rendering/renderers.html", godotJolt: "https://docs.godotengine.org/en/4.7/tutorials/physics/using_jolt_physics.html",
  raylib: github + "raysan5/raylib/tree/6.2", raySite: "https://www.raylib.com/", rayRelease: github + "raysan5/raylib/releases/tag/6.2",
  summer: "https://www.summerengine.com/for-ai", summerPrice: "https://www.summerengine.com/pricing", summerDownload: "https://www.summerengine.com/download",
  summerAgent: github + "SummerEngine/summer/releases/tag/v4.9.2", summerPublish: "https://www.summerengine.com/publishing", summerIndex: "https://www.summerengine.com/llms.txt",
  bevy: "https://bevy.org/", bevyRelease: github + "bevyengine/bevy/tree/v0.20.1", bevyEditor: "https://bevy.org/news/bevy-0-20/",
  unityPrice: "https://unity.com/products", unityLicense: "https://unity.com/legal/editor-terms-of-service/software",
  unityRelease: "https://services.api.unity.com/unity/editor/release/v1/releases?limit=20",
  unityPlatforms: "https://docs.unity3d.com/6000.0/Documentation/Manual/system-requirements.html",
  unityPhysics: "https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Rigidbody.html",
  unityRender: "https://docs.unity3d.com/6000.1/Documentation/Manual/srp-setting-render-pipeline-asset.html",
  ue: "https://www.unrealengine.com/news/unreal-engine-5-8-is-now-available", ueLicense: "https://www.unrealengine.com/en-US/license",
  ueRelease: "https://forums.unrealengine.com/t/5-8-4-hotfix-released/2842775",
  uePlatform: "https://dev.epicgames.com/documentation/en-us/unreal-engine/packaging-your-project",
  sdl: "https://www.libsdl.org/", sdlRelease: github + "libsdl-org/SDL/releases/tag/release-3.4.22",
  sdlPlatforms: "https://wiki.libsdl.org/SDL3/README-platforms",
  babylon: "https://www.babylonjs.com/specifications/", babylonRelease: registry + "@babylonjs/core/latest",
  babylonNews: "https://blogs.windows.com/windowsdeveloper/2026/03/26/announcing-babylon-js-9-0/",
  babylonNative: github + "BabylonJS/BabylonNative", babylonInspect: "https://doc.babylonjs.com/toolsAndResources/inspectorv2/",
  havok: "https://doc.babylonjs.com/features/featuresDeepDive/physics/havokPlugin/", babylonAgent: "https://forum.babylonjs.com/t/babylon-js-mcp-servers-are-out/63591",
  play: github + "playcanvas/engine", playRelease: registry + "playcanvas/latest", playPrice: "https://playcanvas.com/plans",
  playMobile: "https://developer.playcanvas.com/user-manual/publishing/mobile/", playAgent: "https://developer.playcanvas.com/user-manual/editor/mcp-server/",
  defold: "https://defold.com/product/", defLicense: "https://defold.com/license/", defRelease: github + "defold/defold/releases/tag/1.14.1",
  defConsole: "https://defold.com/2023/10/01/How-Defold-works-with-consoles/", defAgent: "https://defold.com/manuals/ai-agents/",
  rose: "https://rosebud.ai/", rosePrice: "https://rosebud.ai/pricing", roseTerms: "https://rosebud.ai/terms-of-service",
};

export interface Fact { value: string; localized: boolean; refs: string[] }
const value = (text: string, ...refs: string[]): Fact => ({value: text, localized: false, refs});
const copy = (key: string, ...refs: string[]): Fact => ({value: key, localized: true, refs});
export const fields = ["language", "licence", "version", "editor", "platform", "render", "physics", "flow", "price", "mobile"] as const;
export type Field = typeof fields[number];
export type Facts = Partial<Record<Field, Fact>>;
export const bloomFacts: Facts = {
  language: value("TypeScript", "engine"), licence: value("MIT", "engine"), version: value("0.4.19", "bloomRelease"),
  editor: copy("worldEditor", "world"), platform: value(platforms.map(p => p.name).join(" · "), "engine", "watch"),
  render: value("wgpu · Metal · DX12 · Vulkan · OpenGL · WebGPU / WebGL · SwiftUI / SceneKit", "engine", "watch"),
  physics: copy("bloomPhysics", "engine", "watch"), flow: copy("bloomFlow", "engine"), price: copy("priceNoFee", "engine"),
  mobile: copy("native", "engine", "jump"),
};
export interface Product {
  id: string; name: string; facts: Facts; refs: string[]; alternative?: string;
  race?: "apple" | "windows"; compact?: boolean;
}
export const products: Product[] = [
  {id:"threejs", name:"Three.js", alternative:"threejs-native-app", race:"apple", refs:["three","bridge","firstPost","wrapper","context","webkit"], facts:{
    language:value("JavaScript / TypeScript","three","firstPost"), licence:value("MIT","threeRelease"), version:value("r187 (0.187.0)","threeRelease"),
    editor:value("Three.js Editor","threeEditor"), platform:copy("webTargets","three"), render:value("WebGL / WebGPU","three"),
    physics:copy("threePhysics","rapier"), flow:copy("external","firstPost"), price:copy("priceNoFee","threeRelease"), mobile:copy("threeMobile","wrapper","bridge"),
  }},
  {id:"phaser", name:"Phaser", alternative:"phaser-native-mobile", refs:["phaser","phaserSite","phaserPrice","capacitor"], facts:{
    language:value("JavaScript / TypeScript","phaser"), licence:value("MIT","phaser"), version:value("4.2.1","phaserRelease"),
    editor:copy("phaserEditor","phaserEditor","phaserPrice"), platform:copy("webTargets","phaser"), render:value("WebGL / Canvas","phaser"),
    physics:value("Arcade / Matter.js","phaser"), flow:value("npm create @phaserjs/game@latest · MCP","phaser","phaserPrice"),
    price:copy("freeEditorPaid","phaserPrice","phaser"), mobile:copy("wrap","capacitor"),
  }},
  {id:"godot", name:"Godot", alternative:"godot-typescript", refs:["godot","godotLicense","console","godotCli"], facts:{
    language:value("GDScript · C# · C++","godot"), licence:value("MIT","godotLicense"), version:value("4.7.2","godot","godotRelease"),
    editor:value("Godot Editor","godot"), platform:copy("godotTargets","godot","console"), render:value("Forward+ · Mobile · Compatibility","godotRender"),
    physics:value("Jolt (3D)","godotJolt"), flow:value("godot --headless","godotCli"), price:copy("priceNoFee","godotLicense"), mobile:copy("native","godot"),
  }},
  {id:"raylib", name:"raylib", alternative:"raylib-typescript", refs:["raylib","raySite","engine"], facts:{
    language:value("C99","raylib"), licence:value("zlib/libpng","raylib"), version:value("6.2","rayRelease"), editor:copy("code","raySite"),
    platform:copy("rayTargets","raylib"), render:value("OpenGL / OpenGL ES","raylib"), physics:copy("rayPhysics","raylib"),
    flow:copy("external","raylib"), price:copy("priceNoFee","raylib"), mobile:value("Android","raylib"),
  }},
  {id:"summer-engine", name:"Summer Engine", alternative:"summer-engine-open-source", refs:["summer","summerAgent","summerPrice","summerPublish","summerIndex"], facts:{
    language:value("GDScript","summer"), licence:copy("summerLicense","summer"), version:copy("summerVersion","summerDownload","summerAgent"),
    editor:value("Summer Engine (macOS / Windows)","summerDownload"), platform:copy("summerTargets","summerPublish","summerIndex"),
    flow:copy("summerFlow","summer","summerAgent"), price:copy("summerPrice","summerPrice","summer"), mobile:value("iOS / Android","summerIndex","summerPublish"),
  }},
  {id:"bevy", name:"Bevy", race:"apple", refs:["bevy","bevyRelease","bevyEditor","firstPost"], facts:{
    language:value("Rust","bevy"), licence:value("MIT / Apache-2.0","bevyRelease"), version:value("0.20.1","bevyRelease"),
    editor:copy("bevyEditor","bevyEditor"), platform:value("Windows · macOS · Linux · Web · iOS · Android","bevy"), render:value("wgpu · 2D / 3D","bevy","bevyRelease"),
    physics:copy("bevyPhysics","firstPost"), flow:value("Cargo · Rust ECS","bevyRelease","firstPost"), price:copy("priceNoFee","bevyRelease"), mobile:copy("native","bevy"),
  }},
  {id:"unity", name:"Unity", race:"windows", refs:["unityPrice","unityLicense","unityPlatforms","secondPost"], facts:{
    language:value("C#","secondPost"), licence:copy("proprietary","unityLicense"), version:value("6000.6.11f1","unityRelease"),
    editor:value("Unity Editor","unityPrice"), platform:copy("consoleTargets","unityPlatforms","unityPrice"), render:value("URP / HDRP","unityRender"),
    physics:value("Rigidbody","unityPhysics"), flow:copy("unityFlow","secondPost"), price:copy("unityPrice","unityLicense","unityPrice"),
    mobile:copy("native","unityPlatforms"),
  }},
  {id:"unreal", name:"Unreal Engine", race:"windows", refs:["ue","ueLicense","uePlatform","secondPost"], facts:{
    language:value("C++ / Blueprint","ue","secondPost"), licence:copy("proprietary","ueLicense"), version:value("5.8.4","ueRelease"),
    editor:value("Unreal Editor","ue"), platform:copy("ueTargets","uePlatform"), render:value("Lumen","ue"), physics:value("Chaos","ue"),
    flow:copy("unrealFlow","secondPost"), price:copy("unrealPrice","ueLicense"), mobile:copy("native","uePlatform"),
  }},
  {id:"cpp-sdl3", name:"C++/SDL3", race:"windows", refs:["sdl","sdlPlatforms","secondPost"], facts:{
    language:value("C / C++","sdl"), licence:value("zlib","sdl"), version:value("3.4.22","sdlRelease"),
    editor:copy("code","sdl","secondPost"), platform:value("Windows · macOS · Linux · iOS · Android · Emscripten","sdlPlatforms"),
    render:value("SDL_Renderer / SDL_GPU · OpenGL","sdl","secondPost"), physics:copy("sdlPhysics","secondPost"), flow:copy("external","secondPost"),
    price:copy("priceNoFee","sdl"), mobile:copy("native","sdlPlatforms"),
  }},
  {id:"babylonjs", name:"Babylon.js", compact:true, refs:["babylon","babylonNews","babylonNative","babylonInspect","babylonAgent"], facts:{
    language:value("JavaScript / TypeScript","babylon","babylonNative"), licence:value("Apache-2.0","babylonRelease"), version:value("9.38.1","babylonRelease"),
    editor:value("Inspector","babylonInspect"), platform:value("Web · Babylon Native (Windows, macOS, iOS, Android, Linux)","babylonNative","babylon"),
    render:value("WebGPU / WebGL","babylonNews","babylon"), physics:value("Havok","havok"), flow:copy("babFlow","babylonAgent","babylon"),
    price:copy("priceNoFee","babylonRelease"), mobile:copy("host","babylonNative"),
  }},
  {id:"playcanvas", name:"PlayCanvas", compact:true, refs:["play","playPrice","playMobile","playAgent"], facts:{
    language:value("JavaScript / TypeScript","play"), licence:value("MIT","playRelease"), version:value("2.24.3","playRelease"),
    editor:value("PlayCanvas Editor","playPrice"), platform:copy("webTargets","play"), render:value("WebGPU / WebGL2","play"),
    physics:value("Ammo.js","play"), flow:value("PlayCanvas Editor MCP","playAgent"), price:copy("playPrice","playPrice"), mobile:copy("wrap","playMobile"),
  }},
  {id:"defold", name:"Defold", compact:true, refs:["defold","defLicense","defConsole","defAgent"], facts:{
    language:value("Lua","defold"), licence:copy("sourceAvailable","defLicense"), version:value("1.14.1","defRelease"),
    editor:value("Defold Editor","defold"), platform:copy("consoleTargets","defold","defConsole"), render:value("2D / 3D","defold"),
    physics:value("Box2D / Bullet","defold"), flow:copy("defFlow","defAgent"), price:copy("priceNoFee","defLicense","defold"), mobile:copy("native","defold"),
  }},
  {id:"rosebud", name:"Rosebud", compact:true, refs:["rose","rosePrice","roseTerms"], facts:{
    licence:copy("roseLicense","roseTerms"), editor:copy("managed","rose","rosePrice"),
    platform:copy("rosePlatforms","rose","rosePrice"), flow:copy("roseFlow","rose"), price:copy("rosePrice","rosePrice"), mobile:copy("browser","rose"),
  }},
];
