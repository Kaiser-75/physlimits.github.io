const scores = {
  "All": {
    puzzles: 887,
    pairs: 2092,
    results: [
      {"model": "GPT-6.3 Astra", "original": 358, "replay": 764, "revised": 785, "kept": 755, "lost": 9, "repaired": 30, "unrepaired": 84},
      {"model": "GPT-6.2 Sol", "original": 303, "replay": 613, "revised": 640, "kept": 604, "lost": 9, "repaired": 36, "unrepaired": 87},
      {"model": "GPT-6.1 Terra", "original": 283, "replay": 581, "revised": 601, "kept": 578, "lost": 3, "repaired": 23, "unrepaired": 79},
      {"model": "GPT-6 Luna", "original": 143, "replay": 336, "revised": 332, "kept": 329, "lost": 7, "repaired": 3, "unrepaired": 40},
      {"model": "Gemini Helium", "original": 301, "replay": 630, "revised": 660, "kept": 625, "lost": 5, "repaired": 35, "unrepaired": 69},
      {"model": "Gemini Neon", "original": 310, "replay": 645, "revised": 684, "kept": 632, "lost": 8, "repaired": 52, "unrepaired": 32}
    ]
  },
  "I-PHYRE": {
    puzzles: 36,
    pairs: 107,
    results: [
      {"model": "GPT-6.3 Astra", "original": 20, "replay": 53, "revised": 53, "kept": 52, "lost": 1, "repaired": 1, "unrepaired": 6},
      {"model": "GPT-6.2 Sol", "original": 19, "replay": 48, "revised": 51, "kept": 48, "lost": 0, "repaired": 3, "unrepaired": 6},
      {"model": "GPT-6.1 Terra", "original": 19, "replay": 46, "revised": 46, "kept": 46, "lost": 0, "repaired": 0, "unrepaired": 10},
      {"model": "GPT-6 Luna", "original": 16, "replay": 36, "revised": 34, "kept": 34, "lost": 2, "repaired": 0, "unrepaired": 12},
      {"model": "Gemini Helium", "original": 20, "replay": 46, "revised": 47, "kept": 46, "lost": 0, "repaired": 1, "unrepaired": 12},
      {"model": "Gemini Neon", "original": 20, "replay": 56, "revised": 53, "kept": 52, "lost": 3, "repaired": 1, "unrepaired": 2}
    ]
  },
  "Kinetix": {
    puzzles: 33,
    pairs: 69,
    results: [
      {"model": "GPT-6.3 Astra", "original": 18, "replay": 26, "revised": 24, "kept": 21, "lost": 5, "repaired": 3, "unrepaired": 10},
      {"model": "GPT-6.2 Sol", "original": 16, "replay": 10, "revised": 16, "kept": 10, "lost": 0, "repaired": 6, "unrepaired": 13},
      {"model": "GPT-6.1 Terra", "original": 12, "replay": 11, "revised": 12, "kept": 11, "lost": 0, "repaired": 1, "unrepaired": 15},
      {"model": "GPT-6 Luna", "original": 15, "replay": 20, "revised": 20, "kept": 19, "lost": 1, "repaired": 1, "unrepaired": 12},
      {"model": "Gemini Helium", "original": 19, "replay": 31, "revised": 29, "kept": 29, "lost": 2, "repaired": 0, "unrepaired": 11},
      {"model": "Gemini Neon", "original": 20, "replay": 33, "revised": 31, "kept": 30, "lost": 1, "repaired": 1, "unrepaired": 5}
    ]
  },
  "Virtual Tools": {
    puzzles: 30,
    pairs: 87,
    results: [
      {"model": "GPT-6.3 Astra", "original": 9, "replay": 21, "revised": 21, "kept": 20, "lost": 1, "repaired": 1, "unrepaired": 4},
      {"model": "GPT-6.2 Sol", "original": 14, "replay": 31, "revised": 33, "kept": 31, "lost": 0, "repaired": 2, "unrepaired": 9},
      {"model": "GPT-6.1 Terra", "original": 3, "replay": 6, "revised": 6, "kept": 6, "lost": 0, "repaired": 0, "unrepaired": 3},
      {"model": "GPT-6 Luna", "original": 2, "replay": 6, "revised": 6, "kept": 6, "lost": 0, "repaired": 0, "unrepaired": 0},
      {"model": "Gemini Helium", "original": 7, "replay": 16, "revised": 17, "kept": 16, "lost": 0, "repaired": 1, "unrepaired": 4},
      {"model": "Gemini Neon", "original": 7, "replay": 18, "revised": 18, "kept": 18, "lost": 0, "repaired": 0, "unrepaired": 3}
    ]
  },
  "PHYRE": {
    puzzles: 424,
    pairs: 935,
    results: [
      {"model": "GPT-6.3 Astra", "original": 165, "replay": 279, "revised": 302, "kept": 279, "lost": 0, "repaired": 23, "unrepaired": 58},
      {"model": "GPT-6.2 Sol", "original": 161, "replay": 268, "revised": 285, "kept": 260, "lost": 8, "repaired": 25, "unrepaired": 57},
      {"model": "GPT-6.1 Terra", "original": 144, "replay": 237, "revised": 256, "kept": 234, "lost": 3, "repaired": 22, "unrepaired": 50},
      {"model": "GPT-6 Luna", "original": 47, "replay": 95, "revised": 92, "kept": 91, "lost": 4, "repaired": 1, "unrepaired": 14},
      {"model": "Gemini Helium", "original": 174, "replay": 302, "revised": 332, "kept": 299, "lost": 3, "repaired": 33, "unrepaired": 42},
      {"model": "Gemini Neon", "original": 186, "replay": 318, "revised": 360, "kept": 312, "lost": 4, "repaired": 48, "unrepaired": 20}
    ]
  },
  "Phy-Q": {
    puzzles: 364,
    pairs: 894,
    results: [
      {"model": "GPT-6.3 Astra", "original": 146, "replay": 385, "revised": 385, "kept": 383, "lost": 2, "repaired": 2, "unrepaired": 6},
      {"model": "GPT-6.2 Sol", "original": 93, "replay": 256, "revised": 255, "kept": 255, "lost": 1, "repaired": 0, "unrepaired": 2},
      {"model": "GPT-6.1 Terra", "original": 105, "replay": 281, "revised": 281, "kept": 281, "lost": 0, "repaired": 0, "unrepaired": 1},
      {"model": "GPT-6 Luna", "original": 63, "replay": 179, "revised": 180, "kept": 179, "lost": 0, "repaired": 1, "unrepaired": 2},
      {"model": "Gemini Helium", "original": 81, "replay": 235, "revised": 235, "kept": 235, "lost": 0, "repaired": 0, "unrepaired": 0},
      {"model": "Gemini Neon", "original": 77, "replay": 220, "revised": 222, "kept": 220, "lost": 0, "repaired": 2, "unrepaired": 2}
    ]
  }
}
