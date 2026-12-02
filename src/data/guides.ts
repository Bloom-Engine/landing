import { localePath, type Locale } from "../i18n/ui";

const engine = "https://github.com/Bloom-Engine/engine";
const bridge = "https://github.com/Bloom-Engine/three";
const docs = "/docs#quick-start";
const originalRace = "/blog/one-racing-game-six-ways";
const godot = "https://docs.godotengine.org/en/stable";
const summer = "https://www.summerengine.com";

interface Guide {
  path: string;
  key: string;
  sample: string;
  filename: string;
  sources: [string, string][];
  other?: string;
}

export const guides: Guide[] = [
  {
    path: "/threejs-native", key: "threeNative", filename: "bloom/main.ts",
    sample: `import { configure } from "@bloomengine/web/config";
configure({
  app: "racer",
  title: "Racer",
  root: new URL("../", import.meta.url).pathname,
});
import "@bloomengine/web";
import "../src/main.ts";`,
    sources: [["@bloomengine/three", bridge], ["@bloomengine/web", "https://github.com/Bloom-Engine/web"], ["Bloom Racer", originalRace]],
  },
  {
    path: "/typescript-game-engine", key: "tsGame", filename: "main.ts",
    sample: `import { initWindow, runGame, clearBackground, Colors } from "@bloomengine/engine";
import { drawCircle } from "@bloomengine/engine/shapes";

initWindow(640, 360, "Bloom");
runGame(() => {
  clearBackground(Colors.BLACK);
  drawCircle(320, 180, 16, Colors.GREEN);
});`,
    sources: [["Bloom API", docs], ["WebAssembly", engine + "/blob/main/docs/web-target.md"]],
  },
  {
    path: "/apple-watch-game-engine", key: "watchGame", filename: "main.ts",
    sample: `import { initWindow, runGame, clearBackground, Colors } from "@bloomengine/engine";
import { getCrownRotation, getScreenWidth } from "@bloomengine/engine/core";
import { drawCircle } from "@bloomengine/engine/shapes";

initWindow(180, 180, "Bloom");
let x = 90;
runGame(() => {
  x = Math.max(8, Math.min(getScreenWidth() - 8, x + getCrownRotation() * 20));
  clearBackground(Colors.BLACK);
  drawCircle(x, 90, 8, Colors.GREEN);
});`,
    sources: [["watchOS", engine + "/blob/main/docs/watchos-target.md"], ["Bloom Jump Watch", "https://apps.apple.com/us/app/bloom-jump-watch/id6779528549"]],
  },
  {
    path: "/raylib-typescript", key: "rayGame", filename: "main.ts",
    sample: `import { initWindow, windowShouldClose, beginDrawing, endDrawing,
  clearBackground, closeWindow, Colors } from "@bloomengine/engine";
import { drawRect } from "@bloomengine/engine/shapes";

initWindow(640, 360, "Bloom");
while (!windowShouldClose()) {
  beginDrawing();
  clearBackground(Colors.SNOW);
  drawRect(48, 48, 96, 64, Colors.GREEN);
  endDrawing();
}
closeWindow();`,
    sources: [["Bloom API", engine + "#how-bloom-relates-to-raylib"], ["raylib", "https://www.raylib.com/cheatsheet/cheatsheet.html"]],
  },
  {
    path: "/compare/godot", key: "godotGuide", other: "Godot", filename: "Godot CLI",
    sample: "godot --headless --path . --import\ngodot --headless --path . --quit-after 60",
    sources: [["Godot FAQ", godot + "/about/faq.html"], ["Godot CLI", godot + "/tutorials/editor/command_line_tutorial.html"], ["Godot Export", godot + "/tutorials/export/index.html"]],
  },
  {
    path: "/compare/summer-engine", key: "summerGuide", other: "Summer Engine", filename: "GDScript",
    sample: `extends Node2D

@export var speed := 120.0

func _process(delta: float) -> void:
    position.x += speed * delta`,
    sources: [["Summer Engine", summer + "/for-ai"], ["Summer MCP", "https://github.com/SummerEngine/summer"], ["Summer · $", summer + "/pricing"], ["Summer · ©", summer + "/source-status"]],
  },
  {
    path: "/compare/threejs-webview", key: "webviewGuide", other: "Three.js + Tauri", filename: "Three.js",
    sample: `import { WebGLRenderer } from "three";

const renderer = new WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);`,
    sources: [["Three.js", "https://threejs.org/docs/pages/WebGLRenderer.html"], ["Three.js · MIT", "https://github.com/mrdoob/three.js/blob/dev/LICENSE"], ["Tauri", "https://v2.tauri.app/start/"], ["Tauri CLI", "https://v2.tauri.app/reference/cli/"], ["Tauri · MIT / Apache-2.0", "https://github.com/tauri-apps/tauri"], ["Bloom Racer", originalRace]],
  },
];

export function guideTitle(guide: Guide, t: (key: string) => string) {
  return guide.other ? t("guides.comparison").replace("{other}", guide.other) : t(guide.key + ".title");
}

export function sourceUrl(locale: Locale, url: string) {
  if (url.startsWith("/blog/")) return localePath(locale, url);
  return url;
}
