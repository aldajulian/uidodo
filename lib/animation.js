export const motion_configs = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.3, ease: "easeInOut", duration: 0.3 },
};

export const springTransition = {
  type: "spring",
  stiffness: 250,
  damping: 25,
  mass: 1,
};

export const slowsSpringTransition = {
  type: "spring",
  stiffness: 50, // Lower stiffness slows down the motion
  damping: 25, // Keeps the motion smooth without excessive bouncing
  mass: 1, // Increases inertia, making the animation last longer
};
