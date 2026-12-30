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
      viewBox="0 0 240 210"
      role="img"
      aria-label={`Avatar de suporte: ${estado}`}
      className="avatar"
    >
      <motion.circle
        cx="120"
        cy="108"
        r="88"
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
        style={{ transformOrigin: "120px 108px" }}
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
          x="28"
          y="92"
          width="28"
          height="50"
          rx="14"
          fill="#d8c8f4"
          stroke="#6d28d9"
          strokeWidth="3"
        />
        <rect
          x="184"
          y="92"
          width="28"
          height="50"
          rx="14"
          fill="#d8c8f4"
          stroke="#6d28d9"
          strokeWidth="3"
        />
        <circle cx="42" cy="117" r="4" fill="#ffffff" />
        <circle cx="198" cy="117" r="4" fill="#ffffff" />

        <path
          d="M 120 43 V 33"
          fill="none"
          stroke="#6d28d9"
          strokeLinecap="round"
          strokeWidth="5"
        />
        <circle cx="120" cy="24" r="9" fill="#f0abfc" stroke="#6d28d9" strokeWidth="3" />
        <circle cx="120" cy="24" r="3" fill="#ffffff" />

        <rect
          x="42"
          y="40"
          width="156"
          height="138"
          rx="46"
          fill="#ede9fe"
          stroke="#6d28d9"
          strokeWidth="4"
        />

        <path
          d="M 81 57 Q 120 44 159 57"
          fill="none"
          stroke="#ffffff"
          strokeLinecap="round"
          strokeOpacity="0.8"
          strokeWidth="4"
        />

        <motion.ellipse
          cx="88"
          cy="98"
          fill="#ffffff"
          stroke="#8b5cf6"
          strokeWidth="2.5"
          animate={{
            rx: isListening ? 13 : 11,
            ry: isListening ? 15 : 13,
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
          cy="98"
          fill="#ffffff"
          stroke="#8b5cf6"
          strokeWidth="2.5"
          animate={{
            rx: isListening ? 13 : 11,
            ry: isListening ? 15 : 13,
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
          cy={isThinking ? 91 : 99}
          r="5"
          fill="#4c1d95"
          animate={{ cy: isThinking ? 91 : 99 }}
          transition={{ duration: canAnimate ? 0.3 : 0 }}
        />
        <motion.circle
          cx="152"
          cy={isThinking ? 91 : 99}
          r="5"
          fill="#4c1d95"
          animate={{ cy: isThinking ? 91 : 99 }}
          transition={{ duration: canAnimate ? 0.3 : 0 }}
        />

        <motion.circle
          cx="86"
          cy={isThinking ? 89 : 97}
          r="1.8"
          fill="#ffffff"
          animate={{ cy: isThinking ? 89 : 97 }}
          transition={{ duration: canAnimate ? 0.3 : 0 }}
        />
        <motion.circle
          cx="150"
          cy={isThinking ? 89 : 97}
          r="1.8"
          fill="#ffffff"
          animate={{ cy: isThinking ? 89 : 97 }}
          transition={{ duration: canAnimate ? 0.3 : 0 }}
        />

        <circle cx="68" cy="126" r="6" fill="#f0abfc" fillOpacity="0.5" />
        <circle cx="172" cy="126" r="6" fill="#f0abfc" fillOpacity="0.5" />

        <motion.path
          d="M 106 145 Q 120 157 134 145"
          fill="none"
          stroke="#6d28d9"
          strokeLinecap="round"
          strokeWidth="3"
          animate={{ opacity: isSpeaking ? 0 : 1 }}
          transition={{ duration: canAnimate ? 0.2 : 0 }}
        />
        <motion.ellipse
          cx="120"
          cy="148"
          fill="#6d28d9"
          animate={{
            rx: isSpeaking ? 10 : 8,
            ry: isSpeaking && canAnimate ? [3, 10, 3] : isSpeaking ? 8 : 1,
            opacity: isSpeaking ? 1 : 0,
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
            cy="200"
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
