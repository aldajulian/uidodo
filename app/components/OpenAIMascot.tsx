"use client";

import { useEffect, useId, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  useAnimationControls,
} from "motion/react";

// Bright — the jualan mascot. A glossy yellow blob with two big eyes.
//
// Pointer behaviours are driven off a single window pointermove listener and
// smoothed through springs:
//
//   magnetic — when the cursor comes within `magneticRadius`, the WHOLE mascot
//     shyly leans + nudges away from it, ramping with proximity. The nudge is
//     small (up to `magneticStrength` px) so it never strays far from centre;
//     it also tilts up to `magneticTilt`° away, pivoting from its lower body so
//     it reads as a lean, not a spin.
//   follow   — the eyes look at the cursor: the black pills (sockets) shift
//     toward it AND the irises lead a little further, clamped so they stay
//     inside their sockets. Works in every direction.
//
// Always-on (unless prefers-reduced-motion): the eyes blink about every 2s,
// and a tap makes the whole mascot pop bigger with a quick shake.
//
// magnetic/follow default off, so <BrightMascot /> is a near-static logo. With
// prefers-reduced-motion all motion is skipped and everything stays put.

type BrightMascotProps = {
  /** Mascot leans + recoils from a nearby cursor. */
  magnetic?: boolean;
  /** Irises track the cursor inside their sockets. */
  follow?: boolean;
  /** Mascot shrinks as the cursor approaches. */
  shrink?: boolean;
  /** Rendered width in px; height follows the 167:224 aspect ratio. */
  width?: number;
  className?: string;
  /** Cursor distance (px) at which the magnetic lean begins. */
  magneticRadius?: number;
  /** Max recoil offset (px) when the cursor is right on top of the mascot. */
  magneticStrength?: number;
  /** Max tilt (deg) the body leans away when the cursor is on top of it. */
  magneticTilt?: number;
  /** Iris travel toward the cursor, in viewBox units (clamped to the socket). */
  followStrength?: number;
  /** Cursor distance (px) at which shrinking begins. */
  shrinkRadius?: number;
  /** Scale when the cursor is directly on the mascot (0–1). */
  shrinkMin?: number;
};

const RATIO = 224 / 167;

export function BrightMascot({
  magnetic = false,
  follow = false,
  shrink = false,
  width = 167,
  className,
  magneticRadius = 170,
  magneticStrength = 10,
  magneticTilt = 8,
  followStrength = 5,
  shrinkRadius = 200,
  shrinkMin = 0.72,
}: BrightMascotProps) {
  const uid = useId().replace(/:/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Raw targets set by the pointer handler...
  const bodyX = useMotionValue(0);
  const bodyY = useMotionValue(0);
  const bodyRot = useMotionValue(0);
  const bodyScale = useMotionValue(1);
  const pillX = useMotionValue(0);
  const pillY = useMotionValue(0);
  const eyeX = useMotionValue(0);
  const eyeY = useMotionValue(0);

  // ...and the springs the DOM actually reads, so motion is smooth, not jumpy.
  const sBodyX = useSpring(bodyX, { stiffness: 220, damping: 20, mass: 0.5 });
  const sBodyY = useSpring(bodyY, { stiffness: 220, damping: 20, mass: 0.5 });
  const sBodyRot = useSpring(bodyRot, {
    stiffness: 200,
    damping: 18,
    mass: 0.5,
  });
  const sBodyScale = useSpring(bodyScale, {
    stiffness: 180,
    damping: 22,
    mass: 0.6,
  });
  const sPillX = useSpring(pillX, { stiffness: 300, damping: 24, mass: 0.4 });
  const sPillY = useSpring(pillY, { stiffness: 300, damping: 24, mass: 0.4 });
  const sEyeX = useSpring(eyeX, { stiffness: 320, damping: 22, mass: 0.4 });
  const sEyeY = useSpring(eyeY, { stiffness: 320, damping: 22, mass: 0.4 });

  // Tap pop + shake, fired imperatively on press.
  const tapControls = useAnimationControls();
  const onTap = () => {
    if (reduce) return;
    tapControls.start({
      scale: [1, 1.16, 0.98, 1.07, 1],
      rotate: [0, -5, 4, -2, 0],
      transition: { duration: 0.45, ease: "easeOut" },
    });
  };

  useEffect(() => {
    if (reduce || (!magnetic && !follow && !shrink)) {
      bodyX.set(0);
      bodyY.set(0);
      bodyRot.set(0);
      bodyScale.set(1);
      pillX.set(0);
      pillY.set(0);
      eyeX.set(0);
      eyeY.set(0);
      return;
    }

    const onMove = (e: PointerEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Resting centre = current visual centre minus whatever offset the body
      // spring is applying, so magnetic recoil can't chase its own tail.
      const cx = rect.left + rect.width / 2 - bodyX.get();
      const cy = rect.top + rect.height / 2 - bodyY.get();
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;

      if (magnetic) {
        if (dist < magneticRadius) {
          const prox = (magneticRadius - dist) / magneticRadius; // 0..1
          bodyX.set((-dx / dist) * prox * magneticStrength);
          bodyY.set((-dy / dist) * prox * magneticStrength);
          // Lean the top away from the cursor — sign follows the horizontal
          // direction so a cursor on the right tips it left, and vice versa.
          bodyRot.set((-dx / dist) * prox * magneticTilt);
        } else {
          bodyX.set(0);
          bodyY.set(0);
          bodyRot.set(0);
        }
      }

      if (shrink) {
        if (dist < shrinkRadius) {
          const prox = (shrinkRadius - dist) / shrinkRadius; // 0..1
          bodyScale.set(1 - prox * (1 - shrinkMin));
        } else {
          bodyScale.set(1);
        }
      }

      if (follow) {
        // The eyes look at the cursor in every direction: the whole socket
        // shifts toward it, and the irises lead a little further. The iris
        // travel relative to the socket stays small enough to stay inside it.
        const ux = dx / dist;
        const uy = dy / dist;
        pillX.set(ux * followStrength * 1.8);
        pillY.set(uy * followStrength * 1.8);
        eyeX.set(ux * followStrength * 2.8);
        eyeY.set(uy * followStrength * 2.8);
      }
    };

    const reset = () => {
      bodyX.set(0);
      bodyY.set(0);
      bodyRot.set(0);
      bodyScale.set(1);
      pillX.set(0);
      pillY.set(0);
      eyeX.set(0);
      eyeY.set(0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", reset);
    };
  }, [
    magnetic,
    follow,
    shrink,
    reduce,
    magneticRadius,
    magneticStrength,
    magneticTilt,
    followStrength,
    shrinkRadius,
    shrinkMin,
    bodyX,
    bodyY,
    bodyRot,
    bodyScale,
    pillX,
    pillY,
    eyeX,
    eyeY,
  ]);

  const f0 = `${uid}-body`;
  const f1 = `${uid}-mouth`;
  const f2 = `${uid}-grin`;
  const g0 = `${uid}-grad`;

  return (
    <motion.div
      ref={wrapRef}
      className={className}
      style={{
        x: sBodyX,
        y: sBodyY,
        rotate: sBodyRot,
        scale: sBodyScale,
        // Pivot near the lower body so the tilt reads as a lean, not a spin.
        transformOrigin: "50% 78%",
        width,
        height: width * RATIO,
        willChange: "transform",
      }}
    >
      <motion.div
        animate={tapControls}
        onTap={onTap}
        style={{
          width: "100%",
          height: "100%",
          transformOrigin: "50% 62%",
          cursor: "pointer",
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 167 224"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <g filter={`url(#${f0})`}>
            <path
              d="M167 81.6339C167 36.5488 129.616 0 83.5 0C37.3842 0 0 36.5488 0 81.6339C0 111.751 17.5 134.5 32 147C32 147 36.5 151.25 38 155C39.6 159 39.7619 162.056 39.7619 164V179.196C39.7619 203.388 60.2342 223 85.4881 223C110.742 223 131.214 203.388 131.214 179.196V164C131.214 162.213 131.214 156.812 133.5 152.5C135.786 148.188 137.721 146.128 139 145C150 134.5 167 110.435 167 81.6339Z"
              fill={`url(#${g0})`}
            />
          </g>
          <g filter={`url(#${f1})`}>
            <rect x="39" y="161" width="93" height="18" rx="2" fill="#F5EFE5" />
          </g>
          <g filter={`url(#${f2})`}>
            <path
              d="M41 178.5C39.8954 178.5 38.9953 179.396 39.0449 180.5C39.5543 191.84 44.382 202.613 52.6195 210.673C61.34 219.206 73.1674 224 85.5 224C97.8326 224 109.66 219.206 118.38 210.673C126.618 202.613 131.446 191.84 131.955 180.5C132.005 179.396 131.105 178.5 130 178.5L85.5 178.5L41 178.5Z"
              fill="#D9D9D9"
            />
          </g>
          {/* Eyes. The outer group blinks (squash on Y about every 2s). Inside,
            the sockets shift toward the cursor and the irises lead further,
            staying inside their sockets. */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={reduce ? undefined : { scaleY: [1, 0.1, 1] }}
            transition={
              reduce
                ? undefined
                : {
                    duration: 0.16,
                    times: [0, 0.5, 1],
                    repeat: Infinity,
                    repeatDelay: 2.9,
                    ease: "easeInOut",
                  }
            }
          >
            <motion.g style={{ x: sPillX, y: sPillY }}>
              <rect
                x="42"
                y="51"
                width="32"
                height="48"
                rx="16"
                fill="#262626"
              />
              <rect
                x="92"
                y="51"
                width="32"
                height="48"
                rx="16"
                fill="#262626"
              />
            </motion.g>
            <motion.g style={{ x: sEyeX, y: sEyeY }}>
              {/* Irises centred in their sockets (x 50 / 104) so the gaze
                  reaches equally far left and right. */}
              <circle cx="58" cy="67" r="7" fill="#D9D9D9" />
              <circle cx="108" cy="67" r="7" fill="#D9D9D9" />
            </motion.g>
          </motion.g>
          <defs>
            <filter
              id={f0}
              x="0"
              y="-6"
              width="167"
              height="229"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="-6" />
              <feGaussianBlur stdDeviation="7" />
              <feComposite
                in2="hardAlpha"
                operator="arithmetic"
                k2="-1"
                k3="1"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 1 0 0 0 0 0.764706 0 0 0 0 0 0 0 0 1 0"
              />
              <feBlend mode="normal" in2="shape" result="effect1_innerShadow" />
            </filter>
            <filter
              id={f1}
              x="39"
              y="160"
              width="93"
              height="19"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="-1" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite
                in2="hardAlpha"
                operator="arithmetic"
                k2="-1"
                k3="1"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend mode="normal" in2="shape" result="effect1_innerShadow" />
            </filter>
            <filter
              id={f2}
              x="39.043"
              y="172.5"
              width="92.9141"
              height="51.5"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="2"
                operator="erode"
                in="SourceAlpha"
                result="effect1_innerShadow"
              />
              <feOffset dy="-6" />
              <feGaussianBlur stdDeviation="10" />
              <feComposite
                in2="hardAlpha"
                operator="arithmetic"
                k2="-1"
                k3="1"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"
              />
              <feBlend mode="normal" in2="shape" result="effect1_innerShadow" />
            </filter>
            <linearGradient
              id={g0}
              x1="84"
              y1="7.5"
              x2="84"
              y2="172.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFE400" />
              <stop offset="0.495192" stopColor="#FFDA00" />
              <stop offset="0.855769" stopColor="#FFC000" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </motion.div>
  );
}
