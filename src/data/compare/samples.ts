export const bloomSample = `import { initWindow, runGame, clearBackground, Colors } from "@bloomengine/engine";
import { loadTexture, drawTexture } from "@bloomengine/engine/textures";

initWindow(640, 360, "Bloom");
const sprite = loadTexture("sprite.png");
let x = 0;
runGame((dt) => {
  x = (x + 120 * dt) % 640;
  clearBackground(Colors.BLACK);
  drawTexture(sprite, Math.floor(x), 180, Colors.WHITE);
});`;

const gdscript = `extends Sprite2D

func _ready() -> void:
    position = Vector2(0, 180)

func _process(delta: float) -> void:
    position.x = fmod(position.x + 120.0 * delta, 640.0)`;

export const samples: Record<string, { file: string; code: string }> = {
  threejs: { file: "main.js", code: `import * as THREE from "three";

const renderer = new THREE.WebGLRenderer();
renderer.setSize(640, 360);
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(0, 640, 360, 0, 0.1, 10);
camera.position.z = 1;
const map = await new THREE.TextureLoader().loadAsync("sprite.png");
map.colorSpace = THREE.SRGBColorSpace;
const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map }));
sprite.scale.set(32, 32, 1);
sprite.position.y = 180;
scene.add(sprite);
renderer.setAnimationLoop((ms) => {
  sprite.position.x = (120 * ms / 1000) % 640;
  renderer.render(scene, camera);
});` },
  phaser: { file: "main.js", code: `import Phaser from "phaser";

class GameScene extends Phaser.Scene {
  preload() {
    this.load.image("sprite", "sprite.png");
  }
  create() {
    this.sprite = this.add.image(0, 180, "sprite");
  }
  update(time, delta) {
    this.sprite.x = (this.sprite.x + 120 * delta / 1000) % 640;
  }
}
new Phaser.Game({ width: 640, height: 360, scene: GameScene });` },
  godot: { file: "sprite.gd", code: gdscript },
  "summer-engine": { file: "sprite.gd", code: gdscript },
  raylib: { file: "main.c", code: `#include <raylib.h>
#include <math.h>

int main(void) {
    InitWindow(640, 360, "raylib");
    Texture2D sprite = LoadTexture("sprite.png");
    float x = 0;
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
        x = fmodf(x + 120 * GetFrameTime(), 640);
        BeginDrawing();
        ClearBackground(BLACK);
        DrawTexture(sprite, (int)x, 180, WHITE);
        EndDrawing();
    }
    UnloadTexture(sprite);
    CloseWindow();
    return 0;
}` },
};
