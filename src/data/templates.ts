const org = "https://github.com/Bloom-Engine";

export const templates = [
  {
    id: "shooter",
    name: "Bloom Shooter",
    repo: org + "/shooter",
    image: "/games/bloom-shooter/gameplay.webp",
    description: "showcase.bloomShooter.desc",
    alt: "showcase.bloomShooter.alt",
    setup: "git clone --recursive https://github.com/Bloom-Engine/engine ../engine\nnpm install\nnpm run dev",
  },
  {
    id: "racer",
    name: "Bloom Racer",
    repo: org + "/racer-experiment",
    image: "/blog/one-racing-game-six-ways/bloom-race.png",
    description: "templates.raceDesc",
    alt: "templates.raceDesc",
    setup: "git clone --recursive https://github.com/Bloom-Engine/engine bloom/engine\ncd arms/b-bloom-native\nnpm install\nmkdir -p dist\nnpm run run",
  },
  {
    id: "chess",
    name: "tuichess",
    repo: "https://github.com/skelpo/chess",
    image: "/games/tuichess/game.webp",
    description: "showcase.tuichess.desc",
    alt: "showcase.tuichess.alt",
    setup: "mkdir -p ../bloom\ngit clone --recursive https://github.com/Bloom-Engine/engine ../bloom/engine\ngit clone https://github.com/Bloom-Engine/web ../bloom/web\ngit clone https://github.com/Bloom-Engine/three ../bloom/three\nsh web3d/bloom/build.sh\n./web3d/bloom/dist/tuichess3d",
  },
];
