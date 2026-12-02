// Keep reference photography distinct from illustrative design studies wherever these cards appear.
const ref = (name) => `/references/${name}.webp`;

export const ADU_EXAMPLES = [
  {
    img: ref("prefab-pool-courtyard"),
    caption: "Poolside courtyard ADU",
    description: "A compact detached home with large sliders and a low-profile roof. A simple patio connects the living space to the pool.",
    concept: true,
  },
  {
    img: ref("adu-deck"),
    caption: "Modern ADU with a covered deck",
    description: "Full-width glazing opens onto a sheltered deck for everyday indoor-outdoor living.",
  },
  {
    img: ref("adu-batten"),
    caption: "Board-and-batten ADU with cedar entry",
    description: "Vertical siding and a warm wood entry give this compact unit a distinct front door.",
  },
  {
    img: ref("adu-studio"),
    caption: "Backyard studio with clerestory windows",
    description: "High windows bring in daylight and leave more lower wall space for furniture.",
  },
  {
    img: ref("adu-office"),
    caption: "Compact backyard office",
    description: "A small detached workspace that keeps the home and workday separate.",
  },
  {
    img: ref("prefab-garden-studio"),
    caption: "Cedar garden studio",
    description: "Vertical cedar, a sheltered entry and a high window make this a quiet spot for a home office or guest retreat.",
    concept: true,
  },
  {
    img: ref("prefab-two-bedroom"),
    caption: "Single-story prefab home",
    description: "A simple gable roof, sage siding and a covered front porch give this small-home concept an everyday, residential feel.",
    concept: true,
  },
];
