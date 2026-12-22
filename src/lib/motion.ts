export const MOTION = {
  micro: 0.16,
  panel: 0.22,
  reveal: 0.42,
  page: 0.32,
  image: 0.4,
} as const;

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const STAGGER = 0.06;

export const NAV_FORWARD = ["nav-forward"];
export const NAV_BACK = ["nav-back"];
