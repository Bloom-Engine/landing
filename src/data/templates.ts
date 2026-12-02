const org = "https://github.com/Bloom-Engine";

export const templates = [
  {
    id: "shooter",
    name: "Bloom Shooter",
    repo: org + "/shooter",
    image: "/games/bloom-shooter/gameplay.webp",
    description: "gamePrompts.shooter",
    alt: "showcase.bloomShooter.alt",
    buildGuide: "README.md",
  },
  {
    id: "racer",
    name: "Bloom Racer",
    repo: org + "/racer-experiment",
    image: "/blog/one-racing-game-six-ways/bloom-race.png",
    description: "templates.raceDesc",
    alt: "gamePrompts.racerAlt",
    buildGuide: "arms/b-bloom-native/NOTES.md",
  },
  {
    id: "chess",
    name: "tuichess",
    repo: "https://github.com/skelpo/chess",
    image: "/games/tuichess/game.webp",
    description: "gamePrompts.chess",
    alt: "showcase.tuichess.alt",
    buildGuide: "web3d/bloom/README.md",
  },
];
