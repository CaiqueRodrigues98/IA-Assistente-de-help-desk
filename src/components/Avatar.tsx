import { motion, useReducedMotion } from "motion/react";
import type { EstadoAvatar } from "../types";

type AvatarProps = {
  estado: EstadoAvatar;
};

export function Avatar({ estado }: AvatarProps) {
  const reduceMotion = useReducedMotion();
  const canAnimate = !reduceMotion;
  const isListening = estado === "ouvindo";
  const isThinking = estado === "pensando";
  const isSpeaking = estado === "falando";
  const isIdle = estado === "parado";

  return (
    <motion.svg
      viewBox="0 0 240 200"
      role="img"
      aria-label={`Avatar de suporte: ${estado}`}
      className="avatar"
    >
      <motion.circle
        cx="120"
        cy="101"
        r="83"
        fill="none"
        stroke="#8b5cf6"
        strokeWidth="4"
        aria-hidden="true"
        animate={{
          opacity: isListening
            ? canAnimate
              ? [0.35, 0.9, 0.35]
              : 0.65
            : 0,
          scale: isListening && canAnimate ? [0.96, 1.06, 0.96] : 1,
        }}
        transition={
          isListening && canAnimate
            ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
            : { duration: canAnimate ? 0.25 : 0 }
        }
        style={{ transformOrigin: "120px 101px" }}
      />

      <motion.g
        animate={{
          y: isIdle && canAnimate ? [0, -5, 0] : 0,
        }}
        transition={
          isIdle && canAnimate
            ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
            : { duration: canAnimate ? 0.35 : 0, ease: "easeOut" }
        }
      >
        <rect
          x="43"
          y="31"
          width="154"
          height="139"
          rx="48"
          fill="#ede9fe"
          stroke="#6d28d9"
          strokeWidth="5"
        />

        <motion.ellipse
          cx="88"
          cy="94"
          fill="#ffffff"
          stroke="#6d28d9"
          strokeWidth="3"
          animate={{
            rx: isListening ? 12 : 10,
            ry: isListening ? 14 : 12,
            scaleY: isIdle && canAnimate ? [1, 1, 0.12, 1, 1] : 1,
          }}
          transition={
            isIdle && canAnimate
              ? {
                  rx: { duration: 0.25 },
                      ry: { duration: 0.25 },
                  scaleY: {
                    duration: 4,
                    repeat: Infinity,
                    times: [0, 0.45, 0.5, 0.56, 1],
                  },
                }
              : { duration: canAnimate ? 0.25 : 0, ease: "easeInOut" }
          }
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
        <motion.ellipse
          cx="152"
          cy="94"
          fill="#ffffff"
          stroke="#6d28d9"
          strokeWidth="3"
          animate={{
            rx: isListening ? 12 : 10,
            ry: isListening ? 14 : 12,
            scaleY: isIdle && canAnimate ? [1, 1, 0.12, 1, 1] : 1,
          }}
          transition={
            isIdle && canAnimate
              ? {
                  rx: { duration: 0.25 },
                  ry: { duration: 0.25 },
                  scaleY: {
                    duration: 4,
                    repeat: Infinity,
                    times: [0, 0.45, 0.5, 0.56, 1],
                  },
                }
              : { duration: canAnimate ? 0.25 : 0, ease: "easeInOut" }
          }
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />

        <motion.circle
          cx="88"
          cy={isThinking ? 87 : 95}
          r="4"
          fill="#4c1d95"
          animate={{ cy: isThinking ? 87 : 95 }}
          transition={{ duration: canAnimate ? 0.3 : 0 }}
        />
        <motion.circle
          cx="152"
          cy={isThinking ? 87 : 95}
          r="4"
          fill="#4c1d95"
          animate={{ cy: isThinking ? 87 : 95 }}
          transition={{ duration: canAnimate ? 0.3 : 0 }}
        />

        <motion.ellipse
          cx="120"
          cy="141"
          fill="#6d28d9"
          animate={{
            rx: isSpeaking ? 10 : 17,
            ry: isSpeaking && canAnimate ? [3, 11, 3] : isSpeaking ? 10 : 3,
          }}
          transition={
            isSpeaking && canAnimate
              ? { duration: 0.45, repeat: Infinity, ease: "easeInOut" }
              : { duration: canAnimate ? 0.25 : 0, ease: "easeInOut" }
          }
        />
      </motion.g>

      {isThinking &&
        [0, 1, 2].map((dot) => (
          <motion.circle
            key={dot}
            cx={103 + dot * 17}
            cy="184"
            r="4"
            fill="#6d28d9"
            animate={canAnimate ? { opacity: [0.3, 1, 0.3], y: [0, -5, 0] } : {}}
            transition={
              canAnimate
                ? {
                    duration: 0.9,
                    repeat: Infinity,
                    delay: dot * 0.18,
                    ease: "easeInOut",
                  }
                : undefined
            }
          />
        ))}
    </motion.svg>
  );
}
