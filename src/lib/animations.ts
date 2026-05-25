// Animation utilities and configurations
export const staggerContainerVariants = (delayChildren = 0.1, staggerChildren = 0.05) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren,
      staggerChildren,
    },
  },
});

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export const revealVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.23, 1, 0.320, 1], // Custom ease curve
    },
  },
};

export const slideInVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export const fadeVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
    },
  },
};

export const glowVariants = {
  hidden: { boxShadow: "0 0 0px rgba(255, 90, 31, 0)" },
  visible: {
    boxShadow: "0 0 30px rgba(255, 90, 31, 0.5)",
    transition: {
      duration: 0.6,
    },
  },
};

export const scaleVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

// Magnetic hover effect
export const magneticVariants = {
  rest: { x: 0, y: 0 },
  hover: (custom: { x: number; y: number }) => ({
    x: custom.x * 0.2,
    y: custom.y * 0.2,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 15,
    },
  }),
};
