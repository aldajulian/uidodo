"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { springTransition } from "@/lib/animation";
import { Phone, VolumeMax } from "./Icons";
import clsx from "clsx";
import useMeasure from "react-use-measure";

// Shared animation variants
const blurFadeVariants = {
  hidden: {
    opacity: 0,
    filter: "blur(4px)",
    scale: 0.4,
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    scale: 1,
  },
};

const viewVariants = {
  hidden: (blur = 6) => ({
    opacity: 0,
    // filter: `blur(4px)`,
    scale: 0.25,
    x: "-50%",
    left: "50%",
    userSelect: "none",
  }),
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    scale: 1,
  },
  exit: {
    opacity: 0,
    // filter: "blur(4px)",
    scale: 0.25,
    x: "-50%",
    left: "50%",
    userSelect: "none",
  },
};

const VIEW_DIMENSIONS = { width: "360px", height: "76px" };

const PILLS = { width: 6.46397, height: 15.2309 };

// Reusable circular button component
const CircleButton = ({ onClick, bgColor, children }) => (
  <motion.button
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    initial={{ rotateY: "30deg" }}
    animate={{ rotateY: "0deg", backgroundColor: bgColor }}
    exit={{ rotateY: "30deg" }}
    className="flex cursor-pointer items-center justify-center size-12 rounded-full"
  >
    {children}
  </motion.button>
);

// Animated icon wrapper
const AnimatedIcon = ({ children }) => (
  <motion.div
    variants={blurFadeVariants}
    initial="hidden"
    animate="visible"
    exit="hidden"
    className="absolute"
  >
    {children}
  </motion.div>
);

/**
 * @param {Object} [props]
 * @param {(dismissed: boolean) => void} [props.setDismissed]
 * @param {boolean} [props.phoneCall]
 * @param {(phoneCall: boolean) => void} [props.setPhoneCall]
 * @param {boolean} [props.show] Controlled expand/collapse state.
 * @param {(show: boolean) => void} [props.onShowChange] Called when `show` changes.
 */
const DynamicIsland = ({
  setDismissed,
  phoneCall,
  setPhoneCall,
  show: controlledShow,
  onShowChange,
} = {}) => {
  // `show` can be controlled by a parent (pass `show` + `onShowChange`);
  // otherwise it falls back to internal state that defaults to collapsed.
  const isControlled = controlledShow !== undefined;
  const [internalShow, setInternalShow] = useState(false);
  const show = isControlled ? controlledShow : internalShow;
  const setShow = (value) => {
    const next = typeof value === "function" ? value(show) : value;
    if (!isControlled) setInternalShow(next);
    onShowChange?.(next);
  };

  const [isPhoneCall, setIsPhoneCall] = useState(false);
  const [lowPowerMode, setLowPowerMode] = useState(false);

  useEffect(() => {
    setIsPhoneCall(phoneCall);
    // When the parent controls `show`, let it own the expand/collapse timing.
    if (isControlled) return;
    setInternalShow(false);
    const timer = setTimeout(() => setInternalShow(true), 400);
    return () => clearTimeout(timer);
  }, [phoneCall, isControlled]);

  return (
    <div className="flex items-start justify-center h-20 select-none">
      <motion.div
        initial={{ width: "100px", height: "30px" }}
        animate={{
          width: show ? "360px" : "100px",
          height: show ? "80px" : "30px",
        }}
        whileTap={{ scale: isPhoneCall ? 0.96 : 1.02 }}
        onClick={() => !show && setShow(true)}
        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        className="flex relative items-center bg-[#010101] text-white dark:outline-2 dark:outline-white/10 rounded-full overflow-hidden cursor-pointer"
      >
        <AnimatePresence mode="popLayout">
          {isPhoneCall ? (
            <PhoneCallView
              key="phone-call"
              show={show}
              setShow={setShow}
              setPhoneCall={setPhoneCall}
              setDismissed={setDismissed}
            />
          ) : (
            <BatteryView
              key="battery"
              show={show}
              setShow={setShow}
              lowPowerMode={lowPowerMode}
              setLowPowerMode={setLowPowerMode}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const PhoneCallView = ({ show, setShow, setPhoneCall, setDismissed }) => {
  const [pickUpPhone, setPickUpPhone] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    pickUpPhone
      ? audioRef.current.play()
      : (audioRef.current.pause(), (audioRef.current.currentTime = 0));
  }, [pickUpPhone]);

  const handleDeclineOrMute = () => {
    if (pickUpPhone) {
      setIsMuted(!isMuted);
    } else {
      setShow(false);
      setDismissed(true);
      setIsMuted(false);
      setPhoneCall(false);
    }
  };

  const handlePickUpOrHangUp = () => {
    if (pickUpPhone) {
      setShow(false);
      setPickUpPhone(false);
      setPhoneCall(false);
    } else {
      setShow(true);
      setPickUpPhone(true);
      setIsMuted(false);
    }
  };

  const leftButtonColor = pickUpPhone
    ? isMuted
      ? "#2C2C2F"
      : "#ffffff"
    : "#FE4D45";
  const rightButtonColor = pickUpPhone ? "#FE4D45" : "#3ECF60";

  return (
    <motion.div
      custom={4}
      variants={viewVariants}
      initial="hidden"
      animate={show ? "visible" : "hidden"}
      exit="exit"
      style={VIEW_DIMENSIONS}
      transition={springTransition}
      className="flex absolute items-center phone-call w-full h-14 gap-3 px-4 py-2"
    >
      <audio
        ref={audioRef}
        src="/welcome.m4a"
        muted={isMuted}
        onEnded={() => {
          setShow(false);
          setPickUpPhone(false);
          setPhoneCall(false);
          const timer = setTimeout(() => setShow(true), 400);
          return () => clearTimeout(timer);
        }}
      />
      <motion.div
        initial={{ rotateY: "30deg" }}
        animate={{ rotateY: "0deg" }}
        exit={{ rotateY: "30deg" }}
        className="size-12 rounded-full"
      >
        <Image
          src="/face.webp"
          width={50}
          height={50}
          alt="alda-contact"
          className="rounded-full"
        />
      </motion.div>
      <div className="flex flex-col pt-2">
        <small className="text-white/50 font-medium">Web</small>
        <p className="leading-none font-medium">Alda Julian</p>
      </div>
      <div className="flex gap-3 ml-auto">
        <CircleButton onClick={handleDeclineOrMute} bgColor={leftButtonColor}>
          <AnimatePresence mode="popLayout">
            {pickUpPhone && isMuted && (
              <AnimatedIcon key="volume">
                <MutedIcon />
              </AnimatedIcon>
            )}
            {pickUpPhone && !isMuted && (
              <AnimatedIcon key="volume">
                <VolumeMax className="opacity-100 text-black" />
              </AnimatedIcon>
            )}
            {!pickUpPhone && (
              <AnimatedIcon key="phone">
                <Phone className="rotate-135" />
              </AnimatedIcon>
            )}
          </AnimatePresence>
        </CircleButton>
        <CircleButton onClick={handlePickUpOrHangUp} bgColor={rightButtonColor}>
          <Phone
            className={clsx("transition-all", pickUpPhone && "rotate-135")}
          />
        </CircleButton>
      </div>
    </motion.div>
  );
};

const MutedIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22 8.99993L16 14.9999M16 8.99993L22 14.9999M9.63432 4.36561L6.46863 7.5313C6.29568 7.70425 6.2092 7.79073 6.10828 7.85257C6.01881 7.9074 5.92127 7.9478 5.81923 7.9723C5.70414 7.99993 5.58185 7.99993 5.33726 7.99993H3.6C3.03995 7.99993 2.75992 7.99993 2.54601 8.10892C2.35785 8.20479 2.20487 8.35777 2.10899 8.54594C2 8.75985 2 9.03987 2 9.59993V14.3999C2 14.96 2 15.24 2.10899 15.4539C2.20487 15.6421 2.35785 15.7951 2.54601 15.8909C2.75992 15.9999 3.03995 15.9999 3.6 15.9999H5.33726C5.58185 15.9999 5.70414 15.9999 5.81923 16.0276C5.92127 16.0521 6.01881 16.0925 6.10828 16.1473C6.2092 16.2091 6.29568 16.2956 6.46863 16.4686L9.63431 19.6342C10.0627 20.0626 10.2769 20.2768 10.4608 20.2913C10.6203 20.3038 10.7763 20.2392 10.8802 20.1175C11 19.9773 11 19.6744 11 19.0686V4.9313C11 4.32548 11 4.02257 10.8802 3.88231C10.7763 3.76061 10.6203 3.69602 10.4608 3.70858C10.2769 3.72305 10.0627 3.93724 9.63432 4.36561Z"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BatteryView = ({ show, setShow, lowPowerMode, setLowPowerMode }) => {
  const [ref, bounds] = useMeasure();

  return (
    <motion.div
      custom={6}
      variants={viewVariants}
      initial="hidden"
      animate={show ? "visible" : "hidden"}
      exit="exit"
      style={VIEW_DIMENSIONS}
      onClick={() => setLowPowerMode(!lowPowerMode)}
      transition={springTransition}
      className="battery flex absolute items-center justify-between w-full h-14 gap-3 pl-8 pr-4 py-2"
    >
      <div>
        <p className="text-md font-medium text-white leading-none pt-1">
          20% Battery
        </p>
        <AnimatePresence mode="wait">
          <motion.small
            key={lowPowerMode ? "enabled" : "disabled"}
            className={clsx(
              "text-sm leading-none",
              lowPowerMode ? "text-[#fec642]" : "text-white/50",
            )}
          >
            {lowPowerMode
              ? "Low Power Mode Enabled"
              : "Tap to turn on Low Power Mode"}
          </motion.small>
        </AnimatePresence>
      </div>
      <motion.div
        className="relative py-3 px-4 rounded-full"
        animate={{
          backgroundColor: lowPowerMode ? "#fec642" : "#330D0F",
        }}
        transition={{ duration: 0.3, type: "ease" }}
      >
        {!lowPowerMode && <PulsingIndicator />}
        <BatteryIcon ref={ref} lowPowerMode={lowPowerMode} />
      </motion.div>
    </motion.div>
  );
};

const PulsingIndicator = () => (
  <motion.div
    initial={{ opacity: 0, height: PILLS.width }}
    animate={{
      // fade in from a circle (height === width) and grow into the pill, looping
      opacity: [0, 1, 1, 0],
      height: [PILLS.width, PILLS.height, PILLS.height, PILLS.height],
      filter: [
        "brightness(1.5)",
        "brightness(1.25)",
        "brightness(1)",
        "brightness(1)",
      ],
    }}
    transition={{
      duration: 3,
      times: [0, 0.25, 0.85, 1],
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute bg-[#FF4F5C] rounded-full"
    style={{
      width: PILLS.width,
      height: PILLS.height,
      top: "15.5px",
      left: "20px",
    }}
  >
    <motion.div
      initial={{ opacity: 0, x: "-50%", y: "-50%" }}
      animate={{
        opacity: [0, 1, 0],
        height: [PILLS.height, 38],
        width: [PILLS.width, 38],
        filter: ["blur(0px)", "blur(0px)", "blur(0.5px)"],
      }}
      transition={{ duration: 2.6, repeat: Infinity }}
      className="absolute top-[50%] left-[50%] shadow-[0_0_0_1.5px_#ff4f5c] rounded-full z-1"
    />
  </motion.div>
);

const BatteryIcon = ({ lowPowerMode, ref }) => (
  <svg
    width="44"
    height="22"
    viewBox="0 0 44 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <motion.rect
      y="-0.00012207"
      width="40.3998"
      height="22.0002"
      rx="7.95"
      animate={{
        opacity: lowPowerMode ? 1 : 0.75,
        fill: lowPowerMode ? "#000000" : "#8A2227",
      }}
      transition={{ duration: 0.2, type: "ease" }}
    />
    <motion.path
      d="M42.5158 8.28173C42.2254 8.06705 41.854 8.30302 41.854 8.66421V13.8998C41.854 14.2609 42.2254 14.4969 42.5158 14.2822C43.434 13.6036 44.0001 12.491 44.0001 11.282C44.0001 10.073 43.434 8.96036 42.5158 8.28173Z"
      animate={{
        opacity: lowPowerMode ? 1 : 0.75,
        fill: lowPowerMode ? "#000000" : "#8A2227",
      }}
      transition={{ duration: 0.2, type: "ease" }}
    />
    <motion.rect
      ref={ref}
      x="3.9082"
      y="3.3844"
      width={PILLS.width}
      height={PILLS.height}
      rx="3.23199"
      animate={{ fill: lowPowerMode ? "#FEC642" : "#8A2227" }}
      transition={{ duration: 0.2, type: "ease" }}
    />
  </svg>
);

export default DynamicIsland;
