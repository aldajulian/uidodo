"use client";

import { useEffect } from "react";
import { useAnimate, motion } from "motion/react";

const MentariIcon = () => {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    let active = true;

    const loop = async () => {
      while (active) {
        // Reset instantly
        await animate([
          [scope.current, { opacity: 0, rotate: 0, scale: 1 }, { duration: 0 }],
          [".lg-1", { width: 40, rotate: 0 }, { at: "<", duration: 0 }],
          [".lg-2", { width: 40, rotate: 0 }, { at: "<", duration: 0 }],
          [".lg-3", { width: 40, rotate: 0 }, { at: "<", duration: 0 }],
        ]);

        // Fade in wrapper
        await animate(
          scope.current,
          { opacity: 1 },
          { duration: 0.5, ease: "easeOut" },
        );

        // Expand all three pills simultaneously
        await animate([
          [
            ".lg-1",
            { width: 110, rotate: 90 },
            { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
          ],
          [
            ".lg-2",
            { width: 110, rotate: 150 },
            { at: "<", duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
          ],
          [
            ".lg-3",
            { width: 110, rotate: 210 },
            { at: "<", duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
          ],
        ]);

        // // Hold
        // await new Promise((r) => setTimeout(r, 1000));

        // // Wrapper rotates then scales to 0
        // await animate(
        //   scope.current,
        //   { rotate: 90, scale: 0 },
        //   { duration: 0.5, ease: "easeIn" },
        // );
        // // Reset instantly
        // await animate([
        //   [
        //     scope.current,
        //     { rotate: 90, scale: 0 },
        //     { duration: 0.5, ease: "easeIn" },
        //   ],
        //   [".lg-1", { width: 40, rotate: 0 }, { at: "<", duration: 0 }],
        //   [".lg-2", { width: 40, rotate: 0 }, { at: "<", duration: 0 }],
        //   [".lg-3", { width: 40, rotate: 0 }, { at: "<", duration: 0 }],
        // ]);

        // // Brief gap before restart
        // await new Promise((r) => setTimeout(r, 1000));
      }
    };

    loop();

    // return () => {
    //   active = false;
    // };
  }, []);

  return (
    <motion.div
      ref={scope}
      whileTap="tapped"
      className="relative h-27.5 w-10 flex items-center justify-center aspect-square"
      style={{ opacity: 0 }}
    >
      <motion.div
        className="lg-1 absolute rounded-full bg-orange-400"
        variants={{ tapped: { scale: 1.3 } }}
        style={{ width: 40, height: 40 }}
      />
      <motion.div
        className="lg-2 absolute rounded-full bg-orange-400"
        variants={{ tapped: { scale: 1.3 } }}
        style={{ width: 40, height: 40 }}
      />
      <motion.div
        className="lg-3 absolute rounded-full bg-orange-400"
        variants={{ tapped: { scale: 1.3 } }}
        style={{ width: 40, height: 40 }}
      />
    </motion.div>
  );
};

export default MentariIcon;
