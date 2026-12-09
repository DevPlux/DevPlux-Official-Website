"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    title: "Agentic AI & Multi-Agent Systems",
    description:
      "Intelligent agents that reason, plan, collaborate and execute tasks across connected tools.",
  },
  {
    title: "Business Process Automation",
    description:
      "Transform repetitive manual operations into end-to-end digital workflows with human approval where needed.",
  },
  {
    title: "Machine Learning Engineering",
    description:
      "Custom model development, training, evaluation and deployment for real-world applications.",
  },
  {
    title: "Data Science & Predictive Analytics",
    description:
      "Turn complex datasets into forecasts, actionable insights and informed business decisions.",
  },
  {
    title: "Generative AI & LLM Solutions",
    description:
      "Knowledge assistants, retrieval-augmented generation and domain-specific AI applications.",
  },
  {
    title: "MLOps & AI Infrastructure",
    description:
      "Reliable data pipelines, model monitoring and scalable AI deployment.",
  },
];

const nodes = [
  { x: 65, y: 65, label: "DOCUMENTS" },
  { x: 65, y: 150, label: "DATA" },
  { x: 65, y: 235, label: "TASKS" },
  { x: 375, y: 65, label: "DECISIONS" },
  { x: 375, y: 150, label: "WORKFLOWS" },
  { x: 375, y: 235, label: "INSIGHTS" },
];

export default function AIAutomation() {
  const coreMaskId = useId();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const showcase = useRef<HTMLDivElement>(null);
  const inView = useInView(showcase, { amount: 0.3 });
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!inView || reduced || paused || hovered || focused) return;

    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        setActive((prev) => (prev + 1) % services.length);
      }
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [active, reduced, paused, hovered, focused, inView]);

  const move = (direction: number) => {
    setActive((i) => (i + direction + services.length) % services.length);
  };

  const reveal = (delay = 0, y = 32, scale = 1) => ({
    initial: reduced
      ? (false as const)
      : { opacity: 0, y, scale, filter: "blur(6px)" },
    whileInView: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: reduced ? 0 : 0.9,
      delay: reduced ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  });

  return (
    <section
      aria-labelledby="ai-automation-heading"
      className="relative isolate my-24 sm:my-28 text-left"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute right-0 top-0 h-96 w-2/3 rounded-full bg-indigo-500/10 blur-[100px] dark:bg-indigo-500/15" />
      </div>
      <div className="ai-heading grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="min-w-0">
          <motion.p
            {...reveal(0)}
            className="ai-reveal mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-indigo-600 dark:text-cyan-300"
          >
            <BrainCircuit className="h-5 w-5 shrink-0" /> APPLIED INTELLIGENCE
          </motion.p>
          <h3
            id="ai-automation-heading"
            className="font-bold tracking-[-0.055em] leading-[1.05] text-[clamp(2.5rem,6vw,5rem)]"
          >
            <motion.span {...reveal(0.1)} className="ai-reveal block">
              Beyond automation.
            </motion.span>
            <motion.span
              {...reveal(0.22)}
              className="ai-reveal block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-blue-300 dark:to-cyan-300"
            >
              Built with intelligence.
            </motion.span>
          </h3>
          <motion.p
            {...reveal(0.34)}
            className="ai-reveal mt-7 max-w-xl text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg"
          >
            We design AI-powered systems that transform manual business
            processes into intelligent, adaptive workflows — combining
            autonomous agents, machine learning and data science to solve
            real-world challenges.
          </motion.p>
        </div>
        <motion.svg
          {...reveal(0.12, 24, 0.92)}
          viewBox="0 0 440 300"
          className="w-full text-indigo-600 dark:text-indigo-400"
          role="img"
          aria-label="Illustration of AI agents transforming documents, data and tasks into decisions, workflows and insights"
        >
          <defs>
            <mask
              id={coreMaskId}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="440"
              height="300"
              style={{ maskType: "luminance" }}
            >
              <rect width="440" height="300" fill="white" />
              <circle cx="220" cy="150" r="36" fill="black" />
            </mask>
          </defs>
          {[48, 72, 96, 120].map((r) => (
            <circle
              key={r}
              cx="220"
              cy="150"
              r={r}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeDasharray="3 7"
            />
          ))}
          {nodes.map((node, i) => {
            const d = `M ${node.x} ${node.y} Q ${node.x < 220 ? 155 : 285} ${node.y} 220 150`;
            return (
              <g key={node.label}>
                <g mask={`url(#${coreMaskId})`}>
                  <path
                    d={d}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.4"
                  />
                  {!reduced && (
                    <motion.path
                      d={d}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="0.12 0.88"
                      pathLength={1}
                      animate={{ strokeDashoffset: i < 3 ? [1, 0] : [0, 1] }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "linear",
                        delay: i * 0.3,
                      }}
                    />
                  )}
                </g>
                <circle cx={node.x} cy={node.y} r="5" fill="currentColor" />
                <text
                  x={node.x}
                  y={node.y - 15}
                  textAnchor="middle"
                  fontSize="10"
                  fill="currentColor"
                  letterSpacing="1"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
          <motion.circle
            cx="220"
            cy="150"
            r="36"
            fill="currentColor"
            opacity={0.12}
            animate={reduced ? undefined : { opacity: [0.08, 0.2, 0.08] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <circle cx="220" cy="150" r="36" fill="none" stroke="currentColor" />
          <text
            x="220"
            y="149"
            textAnchor="middle"
            fill="currentColor"
            fontSize="22"
            fontWeight="700"
          >
            AI
          </text>
          <text
            x="220"
            y="164"
            textAnchor="middle"
            fill="currentColor"
            fontSize="9"
          >
            AGENT CORE
          </text>
        </motion.svg>
      </div>
      <div
        ref={showcase}
        className="ai-service relative mx-auto mt-16 w-full text-center sm:mt-24"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
        }}
      >
        <motion.p
          {...reveal(0)}
          className="mb-5 font-mono text-xs font-medium tracking-[0.2em] text-indigo-600 dark:text-cyan-300"
        >
          OUR AI CAPABILITIES
        </motion.p>
        {/* All slides share one grid cell; the longest reserves the height. */}
        <div
          className="grid min-w-0"
          aria-live={paused || reduced ? "polite" : "off"}
        >
          {services.map((service, i) => (
            <div
              key={service.title}
              aria-hidden={active !== i}
              className={`col-start-1 row-start-1 min-w-0 ${active === i ? "relative z-10" : "pointer-events-none invisible"}`}
            >
              <div className="overflow-hidden pb-2">
                <motion.h4
                  key={`${i}-${active === i}-${inView}`}
                  initial={
                    active === i && inView && !reduced
                      ? { y: "105%", opacity: 0, filter: "blur(10px)" }
                      : false
                  }
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  transition={{
                    duration: reduced ? 0 : 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-600 bg-clip-text pb-1 text-[clamp(1.8rem,4.5vw,3.65rem)] font-bold leading-[1.15] tracking-[-0.045em] text-transparent dark:from-indigo-400 dark:via-blue-300 dark:to-cyan-300"
                >
                  {service.title}
                </motion.h4>
              </div>
              <motion.p
                key={`description-${i}-${active === i}-${inView}`}
                initial={
                  active === i && inView && !reduced
                    ? { opacity: 0, y: 12 }
                    : false
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.55,
                  delay: reduced ? 0 : 0.2,
                }}
                className="mx-auto mt-2 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg"
              >
                {service.description}
              </motion.p>
            </div>
          ))}
        </div>
        <motion.div
          {...reveal(0.18)}
          className="mt-6 flex flex-wrap items-center justify-center gap-4"
        >
          <span className="font-mono text-xs tabular-nums text-indigo-600 dark:text-cyan-300">
            0{active + 1} / 0{services.length}
          </span>
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label="Select AI capability"
          >
            {services.map((service, i) => (
              <button
                key={service.title}
                type="button"
                aria-label={service.title}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className="group flex h-9 w-8 items-center focus-visible:outline-2 focus-visible:outline-indigo-500"
              >
                <span
                  className={`h-[2px] w-full transition-colors ${active === i ? "bg-indigo-500 dark:bg-cyan-300" : "bg-gray-300 group-hover:bg-indigo-400 dark:bg-white/20"}`}
                />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
            <button
              type="button"
              aria-label="Previous capability"
              onClick={() => move(-1)}
              className="p-2 hover:text-indigo-500"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {!reduced && (
              <button
                type="button"
                aria-label={paused ? "Play rotation" : "Pause rotation"}
                onClick={() => setPaused((p) => !p)}
                className="p-2 hover:text-indigo-500"
              >
                {paused ? (
                  <Play className="h-4 w-4" />
                ) : (
                  <Pause className="h-4 w-4" />
                )}
              </button>
            )}
            <button
              type="button"
              aria-label="Next capability"
              onClick={() => move(1)}
              className="p-2 hover:text-indigo-500"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-6 pt-4">
        <motion.p
          {...reveal(0)}
          className="text-xs font-medium tracking-[0.18em] text-gray-500 dark:text-gray-400"
        >
          REASON · LEARN · AUTOMATE · EVOLVE
        </motion.p>
        <motion.a
          {...reveal(0.12)}
          whileHover={reduced ? undefined : { x: 4 }}
          href="#contact"
          className="inline-flex items-center gap-2 font-semibold text-indigo-600 dark:text-cyan-300"
        >
          Discuss your AI project <ArrowUpRight className="h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
}
