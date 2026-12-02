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
  bevy: {file:"src/main.rs", code:`use bevy::prelude::*;

fn main() {
    App::new()
        .add_plugins(DefaultPlugins.set(WindowPlugin {
            primary_window: Some(Window {
                resolution: (640, 360).into(),
                ..default()
            }),
            ..default()
        }))
        .add_systems(Startup, setup)
        .add_systems(Update, slide)
        .run();
}

fn setup(mut commands: Commands, assets: Res<AssetServer>) {
    commands.spawn(Camera2d);
    commands.spawn((
        Sprite::from_image(assets.load("sprite.png")),
        Transform::from_xyz(-320.0, 0.0, 0.0),
    ));
}

fn slide(time: Res<Time>, mut sprites: Query<&mut Transform, With<Sprite>>) {
    for mut transform in &mut sprites {
        let x = &mut transform.translation.x;
        *x = (*x + 320.0 + 120.0 * time.delta_secs()).rem_euclid(640.0) - 320.0;
    }
}`},
  unity: {file:"Slide.cs", code:`using UnityEngine;

public class Slide : MonoBehaviour
{
    private float x;

    void Update()
    {
        x = Mathf.Repeat(x + 120f * Time.deltaTime, 640f);
        transform.position = new Vector3(x, 180f, 0f);
    }
}`},
  unreal: {file:"SlideWidget.h / SlideWidget.cpp", code:`// SlideWidget.h
#pragma once
#include "Blueprint/UserWidget.h"
#include "SlideWidget.generated.h"

class UImage;

UCLASS()
class USlideWidget : public UUserWidget
{
    GENERATED_BODY()

    UPROPERTY(meta = (BindWidget))
    TObjectPtr<UImage> Sprite;
    float X = 0.f;

    virtual void NativeTick(const FGeometry& Geometry, float DeltaTime) override;
};

// SlideWidget.cpp
#include "SlideWidget.h"
#include "Components/Image.h"

void USlideWidget::NativeTick(const FGeometry& Geometry, float DeltaTime)
{
    Super::NativeTick(Geometry, DeltaTime);
    X = FMath::Fmod(X + 120.f * DeltaTime, 640.f);
    Sprite->SetRenderTranslation(FVector2D(X, 180.f));
}`},
  "cpp-sdl3": {file:"main.cpp", code:`#include <SDL3/SDL.h>
#include <cmath>

int main() {
    if (!SDL_Init(SDL_INIT_VIDEO)) return 1;
    SDL_Window* window = nullptr;
    SDL_Renderer* renderer = nullptr;
    if (!SDL_CreateWindowAndRenderer("SDL3", 640, 360, 0, &window, &renderer)) {
        SDL_Quit();
        return 1;
    }
    SDL_Surface* image = SDL_LoadPNG("sprite.png");
    SDL_Texture* sprite = image ? SDL_CreateTextureFromSurface(renderer, image) : nullptr;
    SDL_DestroySurface(image);
    SDL_FRect rect{0, 180, 32, 32};
    const bool loaded = sprite != nullptr;
    bool running = loaded;
    while (running) {
        SDL_Event event;
        while (SDL_PollEvent(&event)) {
            if (event.type == SDL_EVENT_QUIT) running = false;
        }
        rect.x = std::fmod(0.12 * SDL_GetTicks(), 640.0);
        SDL_SetRenderDrawColor(renderer, 0, 0, 0, 255);
        SDL_RenderClear(renderer);
        SDL_RenderTexture(renderer, sprite, nullptr, &rect);
        SDL_RenderPresent(renderer);
        SDL_Delay(1);
    }
    SDL_DestroyTexture(sprite);
    SDL_DestroyRenderer(renderer);
    SDL_DestroyWindow(window);
    SDL_Quit();
    return loaded ? 0 : 1;
}`},
};
