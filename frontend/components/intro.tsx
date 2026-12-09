"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import Avatar from "../app/images/Logo.png";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  BsArrowRight,
  BsFacebook,
  BsGithub,
  BsInstagram,
  BsLinkedin,
  BsWhatsapp,
} from "react-icons/bs";
import { useSectionInView } from "@/lib/hook";
import { useActiveSectionContext } from "@/context/active-section-context";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const socials = [
  {
    name: "WhatsApp",
    Icon: BsWhatsapp,
    href: `https://wa.me/94702999173?text=${encodeURIComponent("Hi DevPlux team, I'm interested in discussing a project opportunity. Would you be available for a chat?")}`,
    color: "hover:text-green-400",
  },
  {
    name: "Facebook",
    Icon: BsFacebook,
    href: "https://facebook.com/people/DevPlux/61586762697997/",
    color: "hover:text-blue-600",
  },
  {
    name: "GitHub",
    Icon: BsGithub,
    href: "https://github.com/DevPlux",
    color: "hover:text-purple-500",
  },
  {
    name: "Instagram",
    Icon: BsInstagram,
    href: "https://www.instagram.com/devplux.info/",
    color: "hover:text-pink-600",
    disabled: false,
  },
  {
    name: "LinkedIn",
    Icon: BsLinkedin,
    href: "https://www.linkedin.com/company/devplux-it-solutions/",
    color: "hover:text-blue-500",
  },
];

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const scope = useRef<HTMLDivElement>(null);
  const headline = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !headline.current) return;
      const words =
        headline.current.querySelectorAll<HTMLElement>(".intro-word-color");
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: headline.current,
          start: () =>
            Math.max(
              0,
              window.scrollY +
                headline.current!.getBoundingClientRect().top -
                window.innerHeight * 0.85,
            ),
          end: () =>
            "+=" + Math.max(650, Math.min(1100, window.innerHeight * 1.25)),
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });
      const flightWords =
        headline.current.querySelectorAll<HTMLElement>(".intro-flight-word");
      timeline.fromTo(
        words,
        { clipPath: "inset(0 100% 0 0)", backgroundPosition: "100% 50%" },
        {
          clipPath: "inset(0 0% 0 0)",
          backgroundPosition: "0% 50%",
          duration: 1,
          stagger: 0.32,
          ease: "none",
        },
      );
      // Independent curved trajectories, synchronized with the same scroll timeline.
      // Keep the original layout in normal flow; only the word wrappers transform.
      const paths = [
        { x: -0.3, y: 0.92, bend: -0.09, tilt: -24, yaw: -32 },
        { x: 0.34, y: 1.05, bend: 0.1, tilt: 18, yaw: 35 },
        { x: -0.26, y: 1.18, bend: 0.06, tilt: -17, yaw: -25 },
      ];
      flightWords.forEach((word, index) => {
        const path = paths[index];
        if (!path) return;
        const w = () => Math.min(window.innerWidth, 1500);
        const h = () => window.innerHeight;
        const growth = () => (window.innerWidth < 640 ? 1.75 : 2.45);
        const flight = gsap.timeline();
        flight.set(word, {
          transformPerspective: 1000,
          transformOrigin: "50% 50%",
          force3D: true,
          zIndex: 5,
        });
        flight.to(word, {
          x: () => w() * (path.x * 0.3 + path.bend),
          y: () => h() * 0.16,
          scale: () => 1 + (growth() - 1) * 0.25,
          rotation: path.tilt * 0.4,
          rotationY: path.yaw * 0.4,
          rotationX: -12,
          duration: 0.85,
          ease: "sine.inOut",
        });
        flight.to(word, {
          x: () => w() * path.x * 0.72,
          y: () => h() * path.y * 0.72,
          scale: () => 1 + (growth() - 1) * 0.8,
          rotation: path.tilt * 0.8,
          rotationY: path.yaw * 0.8,
          rotationX: -5,
          opacity: 1,
          duration: 1.65,
          ease: "none",
        });
        flight.to(word, {
          x: () => w() * path.x,
          y: () => h() * path.y,
          scale: growth,
          rotation: path.tilt,
          rotationY: path.yaw,
          rotationX: 0,
          opacity: 1,
          duration: 0.45,
          ease: "none",
        });
        flight.to(word, {
          x: () => w() * path.x * 1.12,
          y: () => h() * (path.y + 0.3),
          scale: () => growth() * 1.12,
          opacity: 0,
          duration: 0.55,
          ease: "sine.inOut",
        });
        timeline.add(flight, 0.65 + index * 0.16);
      });
    },
    { scope, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  const renderWords = (text: string, fly = false) =>
    text.split(" ").map((word, i) => (
      <React.Fragment key={i}>
        {i > 0 && " "}
        <span
          className={`relative inline-block ${fly ? "intro-flight-word" : ""}`}
        >
          <span>{word}</span>
          <span
            aria-hidden="true"
            className="intro-word-color pointer-events-none absolute inset-0 bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-600 dark:from-violet-400 dark:via-blue-300 dark:to-cyan-300 bg-[length:200%_100%] bg-clip-text text-transparent"
          >
            {word}
          </span>
        </span>
      </React.Fragment>
    ));

  return (
    <section
      ref={ref}
      id="home"
      className="mb-15 max-w-[50rem] text-center sm:mb-0 scroll-mt-[100rem]"
    >
      <style jsx global>{`
        html:has(#home) {
          overflow-x: clip;
        }

        /* Slow, intermittent electrical sign dimming.
               Independent of the original Framer Motion entrance. */
        #home .devplux-electrical-letter {
          animation-name: devplux-electrical-flicker;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        #home .devplux-letter-window {
          animation: devplux-open-glow 0.01s step-end forwards;
        }
        @keyframes devplux-open-glow {
          to {
            overflow: visible;
          }
        }

        @keyframes devplux-electrical-flicker {
          0%,
          7%,
          43%,
          100% {
            opacity: 1;
            text-shadow: none;
            filter: none;
          }
          12% {
            opacity: 0.12;
            text-shadow: none;
            filter: none;
          }
          20% {
            opacity: 0.12;
            text-shadow: none;
            filter: none;
          }
          29% {
            opacity: 1;
            text-shadow:
              0 0 5px #bfdbfe,
              0 0 16px #60a5fa,
              0 0 32px rgba(99, 102, 241, 0.85);
            filter: drop-shadow(0 0 8px rgba(96, 165, 250, 0.8));
          }
          35% {
            opacity: 1;
            text-shadow: 0 0 8px rgba(96, 165, 250, 0.65);
            filter: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #home .devplux-electrical-letter,
          #home .devplux-letter-window {
            animation: none !important;
          }
        }
      `}</style>
      <div ref={scope}>
        <div className="flex items-center justify-center">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "tween", duration: 0.2 }}
          >
            <Image
              src={Avatar}
              alt="DevPlux logo"
              width={152}
              height={152}
              quality={95}
              priority
              className="sm:h-24 sm:w-24 h-20 w-20 sm:rounded-3xl rounded-2xl object-cover border-[0.15rem] border-gray-200 shadow-xl"
            />
          </motion.div>
        </div>

        <motion.div
          className="relative mb-14 sm:mt-10 mt-6 px-4 text-center"
          initial={false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <div className="relative">
            <h1
              aria-label="DEVPLUX"
              onPointerLeave={() => setHoveredLetter(null)}
              className="relative text-7xl sm:text-8xl font-black mb-4 tracking-[0.03em] sm:tracking-[0.08em] text-gray-900 dark:text-white"
            >
              {"DEVPLUX".split("").map((letter, index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  className="inline-block overflow-hidden align-bottom devplux-letter-window"
                  style={{ animationDelay: `${1.1 + index * 0.085}s` }}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHoveredLetter(index);
                  }}
                >
                  <motion.span
                    className="pointer-events-none relative inline-block"
                    initial={false}
                    animate={{
                      scale:
                        !reducedMotion && hoveredLetter === index ? 1.25 : 1,
                      y: !reducedMotion && hoveredLetter === index ? -9 : 0,
                      x:
                        !reducedMotion &&
                        hoveredLetter !== null &&
                        hoveredLetter !== index
                          ? Math.sign(index - hoveredLetter) *
                            (Math.abs(index - hoveredLetter) === 1 ? 10 : 5)
                          : 0,
                      zIndex: hoveredLetter === index ? 2 : 0,
                      filter:
                        hoveredLetter === index && !reducedMotion
                          ? "drop-shadow(0 0 9px rgba(96,165,250,0.55))"
                          : "drop-shadow(0 0 0px rgba(96,165,250,0))",
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  >
                    <motion.span
                      className="inline-block"
                      initial={
                        reducedMotion
                          ? false
                          : { y: "110%", opacity: 0, filter: "blur(8px)" }
                      }
                      animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.85,
                        delay: 0.2 + index * 0.085,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <span
                        className="devplux-electrical-letter inline-block"
                        style={{
                          animationDelay: `${2.5 + [0, 0.15, 2.1, 0.3, 3.2, 1.7, 0.5][index]}s`,
                          animationDuration: `${[9, 9.4, 12, 9.8, 13, 11, 10.2][index]}s`,
                        }}
                      >
                        {letter}
                      </span>
                    </motion.span>
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div
              className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-8 tracking-widest"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              <span className="text-blue-500">&lt;</span>IT SOLUTIONS
              <span className="text-purple-500">/&gt;</span>
            </motion.div>
            <motion.div
              className="max-w-lg mx-auto"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div ref={headline} className="text-center space-y-2">
                <p className="sm:text-7xl text-5xl font-medium text-gray-800 dark:text-gray-200">
                  {renderWords("Innovative software solutions", true)}
                </p>
                <p className="text-xl font-light text-gray-600 dark:text-gray-400">
                  {renderWords("for the digital future")}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="my-10"
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-700" />
            <motion.div
              animate={{ rotate: reducedMotion ? 0 : 360 }}
              transition={{
                duration: 8,
                repeat: reducedMotion ? 0 : Infinity,
                ease: "linear",
              }}
              className="relative z-10 bg-transparent dark:bg-gray-900 p-2"
            >
              <div className="w-6 h-6 border-2 border-blue-500 border-t-blue-700 border-r-blue-800 border-b-blue-500 border-l-blue-400 rotate-45" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-2 px-4 text-lg font-medium sm:mb-25"
          initial={reducedMotion ? false : { opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Link
            href="#contact"
            className="group relative isolate hidden sm:inline-flex overflow-hidden bg-gray-900 text-white px-7 py-3 items-center gap-2 rounded-full border border-blue-400/30 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] active:scale-95 transition-all duration-500"
            onClick={() => {
              setActiveSection("Contact");
              setTimeOfLastClick(Date.now());
            }}
          >
            {!reducedMotion && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                initial={{ x: "-150%", skewX: -20 }}
                animate={{ x: ["-150%", "300%"], skewX: -20 }}
                transition={{
                  duration: 1.15,
                  repeat: Infinity,
                  repeatDelay: 2.8,
                  ease: "easeInOut",
                }}
              />
            )}
            <span className="relative z-10">Contact us here</span>
            <BsArrowRight className="relative z-10 opacity-70 group-hover:translate-x-1 transition-transform" />
          </Link>
          {socials.map(({ name, Icon, href, color, disabled }) => (
            <a
              key={name}
              href={href}
              aria-label={`Visit DevPlux on ${name}`}
              aria-disabled={disabled || undefined}
              tabIndex={disabled ? -1 : undefined}
              onClick={disabled ? (e) => e.preventDefault() : undefined}
              target={disabled ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={`group relative bg-white p-4 text-gray-700 flex items-center gap-2 rounded-full focus-visible:ring-2 focus-visible:ring-blue-500 hover:scale-[1.15] active:scale-105 transition duration-300 border border-black/10 dark:text-white/60 dark:bg-white/10 ${color} ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
            >
              <Icon />
              {name === "LinkedIn" && (
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  Follow DevPlux on LinkedIn
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45" />
                </span>
              )}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
