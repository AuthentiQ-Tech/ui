/** M3 interaction state-layer opacities and disabled treatments. */
export const stateLayers = {
  hover: 0.08,
  focus: 0.1,
  pressed: 0.1,
  dragged: 0.16,
} as const;

export const disabledOpacity = {
  container: 0.12,
  content: 0.38,
} as const;
