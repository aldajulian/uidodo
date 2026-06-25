"use client";

import { useState } from "react";
import { motion } from "motion/react";

const spring = { type: "spring", stiffness: 500, damping: 30, mass: 0.8 };

/**
 * @param {Object} [props]
 * @param {boolean} [props.checked] Controlled checked state.
 * @param {(checked: boolean) => void} [props.onChange]
 * @param {boolean} [props.defaultChecked]
 */
const Switch = ({
  checked: controlledChecked,
  onChange,
  defaultChecked = false,
} = {}) => {
  const isControlled = controlledChecked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const checked = isControlled ? controlledChecked : internalChecked;

  const toggle = () => {
    const next = !checked;
    if (!isControlled) setInternalChecked(next);
    onChange?.(next);
  };

  return (
    <motion.button
      role="switch"
      aria-checked={checked}
      onClick={toggle}
      animate={{ backgroundColor: checked ? "#64C364" : "#E9E9EB" }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      whileTap="tapped"
      className="relative flex items-center cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      style={{ width: 54, height: 32, padding: 3 }}
    >
      <motion.div
        animate={{ x: checked ? 22 : 0 }}
        transition={spring}
        variants={{ tapped: { width: 36, x: checked ? 12 : 0 } }}
        className="bg-white rounded-full shadow-md"
        style={{ width: 26, height: 26 }}
      />
    </motion.button>
  );
};

export default Switch;
