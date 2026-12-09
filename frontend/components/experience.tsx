"use client";

import React, { useState, useEffect } from "react";
import { motion, Variants, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import Image, { StaticImageData } from "next/image";
import { useSectionInView } from "@/lib/hook";
import SectionHeading from "@/components/section-heading";
import Link from "next/link";
import {
  BriefcaseBusiness,
  GraduationCap,
  FlaskConical,
  Code2,
  Database,
  Cpu,
  Rocket,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import ReactLogo from "@/app/images/tools/React.png";
import NextDarkLogo from "@/app/images/tools/Next.js.png";
import NodeLogo from "@/app/images/tools/Node Js.png";
import MongoLogo from "@/app/images/tools/MongoDB.png";
import PythonLogo from "@/app/images/tools/Python.png";
import GitLogo from "@/app/images/tools/GitHub.png";
import FigmaLogo from "@/app/images/tools/Figma.png";
import FlutterLogo from "@/app/images/tools/Flutter.png";
import MySQLLogo from "@/app/images/tools/MySQL Logo.png";
import DockerLogo from "@/app/images/tools/Docker.png";
import PHPLogo from "@/app/images/tools/PHP.png";
import PringBootLogo from "@/app/images/tools/Spring.png";
import KotlinLogo from "@/app/images/tools/Kotlin.png";
import DotnetLogo from "@/app/images/tools/NET core.png";
import FirebaseLogo from "@/app/images/tools/Firebase.png";
import AWSLogo from "@/app/images/tools/AWS.png";
import VueLogo from "@/app/images/tools/Vue.js.png";
import NestLogo from "@/app/images/tools/Nest.js.png";
import PostgreSQLLogo from "@/app/images/tools/PostgresSQL.png";
import GoogleCloudLogo from "@/app/images/tools/Google Cloud.png";

import { BsChat } from "react-icons/bs";

type WorkItem = {
  title: string;
  type: "Enterprise Solution" | "Product Development" | "Client Project";
  description: string;
  highlights: string[];
  stack: string[];
};

const professionalWork: WorkItem[] = [
  {
    title: "Enterprise Business Solutions",
    type: "Enterprise Solution",
    description:
      "Full-scale business management systems and internal tools designed to streamline operations, automate workflows, and improve decision-making for growing companies.",
    highlights: [
      "Custom CRM, ERP, and inventory management systems.",
      "Real-time analytics dashboards with actionable insights.",
      "Role-based access control and multi-tenant architecture.",
      "Integration with existing business tools and APIs.",
    ],
    stack: ["React", "Node.js", "MongoDB", ".NET", "PostgreSQL", "REST APIs"],
  },

  {
    title: "SaaS Products & Platforms",
    type: "Product Development",
    description:
      "Scalable software-as-a-service products built for specific market needs, from MVP to production-ready platforms with subscription management and user analytics.",
    highlights: [
      "Subscription billing and user management integration.",
      "Multi-tenant database architecture.",
      "Analytics dashboards and usage tracking.",
      "Continuous deployment and feature rollouts.",
    ],
    stack: [
      "Next.js",
      "Firebase",
      "Stripe",
      "Tailwind",
      "TypeScript",
      "Vercel",
    ],
  },
  {
    title: "Client Web Applications",
    type: "Client Project",
    description:
      "Custom web applications delivered for clients across various industries — from e-commerce platforms to service booking systems and business portals.",
    highlights: [
      "Requirements gathering and solution architecture.",
      "Responsive, performant frontend with modern UI/UX.",
      "Secure authentication and data protection.",
      "Post-launch support and maintenance.",
    ],
    stack: ["React/Next.js", "Node.js", "MySQL", "Docker", "AWS", "Git"],
  },
];

type ClientWorkItem = {
  title: string;
  description: string;
  points: string[];
  tags: string[];
};

const startupAndClientWork: ClientWorkItem[] = [
  {
    title: "Startup / Client Websites & Dashboards",
    description:
      "Modern responsive websites, admin dashboards, and business systems tailored for small and mid-size teams.",
    points: [
      "Clean UI/UX and mobile-first layouts.",
      "Fast delivery with scalable code structure.",
      "Deployment-ready with best practices.",
    ],
    tags: ["Web Apps", "Dashboards", "UI/UX", "Deployment"],
  },
  {
    title: "Social Media & Brand Presence Support",
    description:
      "Helping brands stay consistent online through profile optimization, posting support, and engagement planning.",
    points: [
      "Brand consistency (colors, tone, design templates).",
      "Content scheduling and engagement guidance.",
      "Platform profile setup and optimization.",
    ],
    tags: ["Branding", "Pages", "Content", "Social Media"],
  },
];

type ToolItem = {
  name: string;
  logo: StaticImageData;
};

const tools: ToolItem[] = [
  { name: "React", logo: ReactLogo },
  { name: "Next.js", logo: NextDarkLogo },
  { name: "Node.js", logo: NodeLogo },
  { name: "MongoDB", logo: MongoLogo },
  { name: "Python", logo: PythonLogo },
  { name: "Flutter", logo: FlutterLogo },
  { name: "Git", logo: GitLogo },
  { name: "MySQL", logo: MySQLLogo },
  { name: "Figma", logo: FigmaLogo },
  { name: "Docker", logo: DockerLogo },
  { name: "PHP", logo: PHPLogo },
  { name: "Spring Boot", logo: PringBootLogo },
  { name: "Kotlin", logo: KotlinLogo },
  { name: ".NET", logo: DotnetLogo },
  { name: "Firebase", logo: FirebaseLogo },
  { name: "AWS", logo: AWSLogo },
  { name: "Vue.js", logo: VueLogo },
  { name: "PostgreSQL", logo: PostgreSQLLogo },
  { name: "Nest.js", logo: NestLogo },
  { name: "GoogleCloud", logo: GoogleCloudLogo },
];

const highlights = [
  {
    label: "Enterprise Projects Delivered", // Changed from "Industry + Academic Blend"
    value: 4, // Updated to a realistic number
    type: "number" as const,
    suffix: "+",
  },
  {
    label: "Active Clients", // Changed from "University + Client Projects"
    value: 5,
    type: "number" as const,
    suffix: "+",
  },
  {
    label: "Products Launched", // Changed from "Agile Team Workflow"
    value: 5,
    type: "number" as const,
    suffix: "",
  },
  {
    label: "Client Retention", // Changed from "Research & Experimentation"
    value: "95%",
    type: "text" as const,
  },
];

/* ------------------------ ANIMATIONS ------------------------ */

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 0.98,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 130,
      damping: 18,
      mass: 0.8,
    },
  },
};

const softFade: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

/* -------------------------- UI BITS -------------------------- */

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-gray-500/60 dark:border-indigo-300/60 bg-blue-100 dark:bg-blue-500/40 px-3 py-1 text-xs text-gray-700 dark:text-gray-200">
      {children}
    </span>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 px-3 py-1 text-xs font-medium">
      {children}
    </span>
  );
}

// Add this helper function at the top
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
};

/* -------------------------- COMPONENT -------------------------- */

function IndustrialVisit() {
  const photos = [
    { src: "/pic1.jpeg", alt: "DevPlux team during the ELSTEEL site visit" },
    { src: "/pic2.jpeg", alt: "Industrial facility and team discussion" },
    { src: "/pic3.jpeg", alt: "Manufacturing equipment at ELSTEEL" },
    { src: "/pic4.jpeg", alt: "Factory floor observations" },
    { src: "/pic5.jpeg", alt: "DevPlux industrial feasibility study" },
  ];
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const positions = [
    "col-span-2 row-span-2 sm:col-span-2 sm:row-span-2",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
  ];
  const move = (direction: number) =>
    setActive((i) =>
      i === null ? null : (i + direction + photos.length) % photos.length,
    );
  return (
    <article className="mb-16 sm:mb-24">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduced ? 0 : 0.7 }}
        className="mb-8"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-500" /> Field Notes /
            01
          </span>
          <span className="text-gray-500 dark:text-gray-400">
            October 8 · Pallekele, Kandy
          </span>
        </div>
        <h3 className="mt-5 text-4xl sm:text-6xl font-semibold tracking-tight text-gray-900 dark:text-white">
          Intelligence meets
          <br className="hidden sm:block" />{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-blue-300 dark:to-indigo-400 bg-clip-text text-transparent">
            the factory floor.
          </span>
        </h3>
        <p className="mt-4 text-lg font-medium text-gray-700 dark:text-gray-300">
          Official industrial site visit — ELSTEEL (Pvt) Ltd.
        </p>
      </motion.div>
      <div className="grid grid-cols-2 sm:grid-cols-4 auto-rows-[110px] sm:auto-rows-[220px] gap-2 sm:gap-3">
        {photos.map((photo, i) => (
          <motion.button
            type="button"
            key={photo.src}
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduced ? 0 : 0.6,
              delay: reduced ? 0 : i * 0.08,
            }}
            onClick={() => {
              setActive(i);
              dialog.current?.showModal();
            }}
            aria-label={`View photo ${i + 1}: ${photo.alt}`}
            className={`group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gray-200 dark:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${positions[i]}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={
                i === 0
                  ? "(max-width: 640px) 100vw, 50vw"
                  : "(max-width: 640px) 50vw, 25vw"
              }
              className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 text-xs font-medium text-white">
              0{i + 1}
            </span>
            <span className="absolute top-3 right-3 rounded-full bg-black/40 p-2 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
              <ArrowRight className="h-4 w-4 -rotate-45" />
            </span>
          </motion.button>
        ))}
      </div>
      <div className="mt-3 flex justify-between text-xs text-gray-500 dark:text-gray-400">
        <span>DevPlux / Industrial field study</span>
        <span>05 photographs · Click to explore</span>
      </div>
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduced ? 0 : 0.65 }}
        className="mt-9 grid gap-8 lg:grid-cols-[1.5fr_1fr]"
      >
        <div>
          <h4 className="text-2xl font-semibold text-gray-900 dark:text-white">
            From manual operations to intelligent automation.
          </h4>
          <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">
            On October 8, our team visited ELSTEEL’s manufacturing facility in
            Pallekele, Kandy, to conduct a preliminary feasibility study for AI
            and machine learning-based industrial automation. We explored
            existing machinery, manual processes and operational workflows to
            understand technical requirements and potential opportunities for
            intelligent transformation.
          </p>
          <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">
            The visit represents an important discovery stage before designing
            or implementing automation solutions. We appreciate the ELSTEEL team
            for sharing their time and valuable insights.
          </p>
        </div>
        <div className="border-l-2 border-blue-500/40 pl-6 self-start">
          <p className="text-xs uppercase tracking-widest font-semibold text-blue-600 dark:text-blue-400">
            Study focus
          </p>
          {[
            "Existing machinery & manual workflows",
            "AI / ML integration opportunities",
            "Automation feasibility & requirements",
          ].map((text) => (
            <div
              key={text}
              className="mt-4 flex gap-3 text-sm text-gray-700 dark:text-gray-300"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-500" />
              {text}
            </div>
          ))}
          <div className="mt-6 flex flex-wrap gap-2">
            <Tag>Industrial AI</Tag>
            <Tag>Machine Learning</Tag>
            <Tag>Industry 4.0</Tag>
          </div>
        </div>
      </motion.div>
      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        className="m-auto w-[94vw] max-w-5xl rounded-2xl bg-gray-950 p-4 text-white backdrop:bg-black/85"
      >
        {active !== null && (
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm">
                {active + 1} / {photos.length}
              </span>
              <button
                type="button"
                autoFocus
                onClick={() => dialog.current?.close()}
                className="rounded-lg px-4 py-2 hover:bg-white/10"
                aria-label="Close gallery"
              >
                ✕
              </button>
            </div>
            <div className="relative h-[65vh] w-full">
              <Image
                src={photos[active].src}
                alt={photos[active].alt}
                fill
                sizes="94vw"
                className="object-contain"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => move(-1)}
                className="rounded-lg bg-white/10 px-4 py-2"
              >
                Previous
              </button>
              <span className="text-center text-xs text-gray-300">
                {photos[active].alt}
              </span>
              <button
                type="button"
                onClick={() => move(1)}
                className="rounded-lg bg-white/10 px-4 py-2"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </dialog>
    </article>
  );
}

export default function Experience() {
  const { ref } = useSectionInView("Experience", 0.5);

  // Add a ref for the main container
  const sectionRef = React.useRef<HTMLElement>(null);

  return (
    <motion.section
      ref={ref}
      id="experience"
      className="scroll-mt-28 max-w-7xl mx-auto px-4 sm:px-6 py-10"
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.15, // Reduced from 0.25 for earlier trigger
        margin: "-50px", // Adds margin to trigger earlier
      }}
      variants={container}
    >
      {/* Decorative blobs (desktop only) */}
      <div className="hidden sm:block pointer-events-none absolute left-1/2 -translate-x-1/2 -z-10">
        <div className="absolute -top-40 -left-[55rem] h-[32rem] w-[32rem] rounded-full bg-blue-500/20 dark:bg-blue-500/30 blur-3xl" />
        <div className="absolute -top-20 -right-[46rem] h-[22rem] w-[22rem] rounded-full bg-indigo-500/20 dark:bg-indigo-500/40 blur-3xl" />
      </div>

      {/* HERO */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2, margin: "-30px" }}
        className="text-center max-w-3xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400">
          <Rocket className="w-5 h-5" />
          <span className="text-sm font-medium">Experience & Work</span>
        </div>

        <SectionHeading>Experience</SectionHeading>

        <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          Professional software development with enterprise solutions, SaaS
          products, and client-focused deliverables — built for real business
          outcomes.
        </p>

        {/* mini tags */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Tag>Enterprise</Tag>
          <Tag>SaaS Products</Tag>
          <Tag>Client Work</Tag>
          <Tag>Startup Solutions</Tag>
        </div>
      </motion.div>

      {/* HIGHLIGHTS */}
      <motion.div
        variants={softFade}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3, margin: "-30px" }}
        className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-5"
      >
        {highlights.map((h, i) => {
          const ref = useRef(null);
          const isInView = useInView(ref, {
            once: true,
            amount: 0.3,
            margin: "-20px",
          });
          const [displayValue, setDisplayValue] = useState("");
          const [count, setCount] = useState(0);
          const [isAnimating, setIsAnimating] = useState(false);
          const isMobile = useIsMobile();

          // Reset on mount to prevent stale animations
          useEffect(() => {
            setDisplayValue("");
            setCount(0);
            setIsAnimating(false);
          }, []);

          // Typewriter effect for text
          useEffect(() => {
            if (!isInView || h.type !== "text") return;

            setIsAnimating(true);
            const textValue = String(h.value);
            setDisplayValue(""); // Start empty

            let i = 0;
            const typingSpeed = isMobile ? 80 : 50; // Slower on mobile for reliability

            const typingInterval = setInterval(() => {
              if (i <= textValue.length) {
                setDisplayValue(textValue.substring(0, i));
                i++;
              } else {
                clearInterval(typingInterval);
                setTimeout(() => setIsAnimating(false), 300); // Small delay after completion
              }
            }, typingSpeed);

            return () => {
              clearInterval(typingInterval);
              setIsAnimating(false);
            };
          }, [isInView, h.type, h.value, isMobile]);

          // Count-up effect for numbers
          useEffect(() => {
            if (!isInView || h.type !== "number") return;

            setIsAnimating(true);
            const numValue = Number(h.value);
            setCount(0); // Start from 0

            const duration = isMobile ? 2000 : 1500; // Longer on mobile
            const steps = duration / 16; // ~60fps
            const increment = numValue / steps;

            let current = 0;
            let step = 0;

            const countInterval = setInterval(() => {
              step++;
              current += increment;

              if (step >= steps || current >= numValue) {
                setCount(numValue);
                clearInterval(countInterval);
                setTimeout(() => setIsAnimating(false), 300); // Small delay after completion
              } else {
                setCount(Math.floor(current));
              }
            }, 16);

            return () => {
              clearInterval(countInterval);
              setIsAnimating(false);
            };
          }, [isInView, h.type, h.value, isMobile]);

          // Calculate if cursor should be shown
          const shouldShowCursor =
            isInView &&
            isAnimating &&
            h.type === "text" &&
            displayValue.length < String(h.value).length;

          return (
            <motion.div
              ref={ref}
              key={i}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.3,
                margin: "-20px",
              }}
              transition={{
                delay: i * 0.1,
                duration: 0.6,
                type: "spring",
                stiffness: 120,
                damping: 16,
              }}
              whileHover={{
                y: -6,
                scale: 1.03,
                transition: { duration: 0.25 },
              }}
              className="
                group relative overflow-hidden
                rounded-2xl border border-gray-200/60 dark:border-gray-800
                bg-white/70 dark:bg-gray-900/70
                backdrop-blur-md
                sm:p-6 p-5 text-left
                transition-all
                min-h-[100px] sm:min-h-[100px]
              "
            >
              {/* subtle glow on hover */}
              <div
                className="
                pointer-events-none absolute inset-0 opacity-0
                group-hover:opacity-100 transition duration-300
              "
              >
                <div className="absolute -inset-px bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-transparent" />
              </div>

              {/* label */}
              <p className="relative z-10 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-4">
                {h.label}
              </p>

              {/* animated value */}
              <div className="relative z-10">
                {h.type === "number" ? (
                  <div className="flex items-end">
                    <span className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tabular-nums">
                      {count}
                    </span>
                    {h.suffix && (
                      <span className="text-lg sm:text-2xl text-blue-600 dark:text-blue-400 ml-1 font-bold">
                        {h.suffix}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="relative">
                    <span className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white uppercase tracking-wide">
                      {displayValue}
                    </span>
                    {/* Blinking cursor for typewriter effect */}
                    {shouldShowCursor && (
                      <span className="absolute -right-1 top-0 w-[2px] h-7 bg-blue-500 dark:bg-blue-400 animate-pulse" />
                    )}
                  </div>
                )}
              </div>

              {/* Loading skeleton for mobile (hidden after load) */}
              {isMobile && isAnimating && (
                <div className="absolute inset-0 bg-white/50 dark:bg-gray-900/50 rounded-2xl animate-pulse" />
              )}

              {/* bottom accent */}
              <div
                className="
            absolute bottom-0 left-1/2 h-0.5 w-0
            bg-gradient-to-r from-transparent via-blue-500 to-transparent
            transition-all duration-300
            group-hover:w-16 -translate-x-1/2
          "
              />
            </motion.div>
          );
        })}
      </motion.div>

      {/* DIVIDER */}
      <div className="my-16 flex items-center justify-center">
        <div className="h-px w-full max-w-2xl bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-700" />
      </div>

      <IndustrialVisit />

      {/* ACADEMIC SECTION */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{
          once: true,
          amount: 0.2,
          margin: "-30px",
        }}
      >
        <div className="flex items-center justify-center gap-2 text-blue-600 dark:text-blue-400">
          <BriefcaseBusiness className="w-5 sm:w-8 h-5 sm:h-8" />
          <h3 className="sm:text-3xl text-xl font-semibold">
            Professional Projects & Solutions{" "}
          </h3>
        </div>

        <p className="mt-4 text-center text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Enterprise-grade solutions, SaaS products, and custom client
          applications — built with scalability, performance, and production
          readiness in mind.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {professionalWork.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{
                once: true,
                amount: 0.2,
                margin: "-20px",
              }}
              transition={{
                delay: i * 0.1,
                type: "spring",
                stiffness: 180,
                damping: 18,
              }}
              whileHover={{
                y: -8,
                scale: 1.01,
              }}
              className="group relative rounded-3xl border border-gray-200/60 dark:border-gray-800 bg-white/80 dark:bg-gray-900/60 backdrop-blur-sm p-6 text-left overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300">
                <div className="absolute -inset-px bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-transparent" />
              </div>

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">
                    {item.type}
                  </p>
                  <h4 className="mt-2 text-xl font-semibold text-gray-900 dark:text-white">
                    {item.title}
                  </h4>
                </div>

                <div className="shrink-0 rounded-xl bg-blue-500/10 text-blue-700 dark:text-blue-300 p-2">
                  {item.type === "Enterprise Solution" ? (
                    <BriefcaseBusiness className="w-5 h-5" />
                  ) : item.type === "Product Development" ? (
                    <Rocket className="w-5 h-5" />
                  ) : (
                    <Code2 className="w-5 h-5" />
                  )}
                </div>
              </div>

              <p className="relative z-10 mt-4 text-sm font-medium text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.description}
              </p>

              <ul className="relative z-10 mt-4 space-y-2">
                {item.highlights.map((h, hi) => (
                  <li
                    key={hi}
                    className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed flex gap-2"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                {item.stack.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>

              <div className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-gradient-to-r from-transparent via-blue-500 to-transparent transition-all duration-300 group-hover:w-24 -translate-x-1/2" />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* STARTUP / CLIENT WORK */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{
          once: true,
          amount: 0.2,
          margin: "-30px",
        }}
        className="mt-20"
      >
        <div className="flex items-center justify-center gap-2 text-blue-600 dark:text-blue-400">
          <Rocket className="w-5 sm:w-8 h-5 sm:h-8" />
          <h3 className="sm:text-3xl text-xl font-semibold">
            Startup & Client Work
          </h3>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {startupAndClientWork.map((w, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{
                once: true,
                amount: 0.2,
                margin: "-20px",
              }}
              transition={{
                delay: i * 0.1,
                type: "spring",
                stiffness: 180,
                damping: 18,
              }}
              whileHover={{
                y: -8,
                scale: 1.01,
              }}
              className="group rounded-3xl border border-gray-200/60 dark:border-gray-800 bg-white/80 dark:bg-gray-900/60 backdrop-blur-sm p-6 text-left"
            >
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                {w.title}
              </h4>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {w.description}
              </p>

              <ul className="mt-4 space-y-2">
                {w.points.map((p, pi) => (
                  <li
                    key={pi}
                    className="flex gap-2 text-sm text-gray-700 dark:text-gray-300"
                  >
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {w.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* TOOLS & TECHNOLOGIES */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{
          once: true,
          amount: 0.2,
          margin: "-30px",
        }}
        className="mt-20"
      >
        <div className="flex items-center justify-center gap-2 text-blue-600 dark:text-blue-400">
          <Cpu className="w-5 h-5 sm:w-8 sm:h-8" />
          <h3 className="text-xl sm:text-3xl font-semibold">
            Tools & Technologies
          </h3>
        </div>

        <p className="mt-3 text-center text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
          Technologies and tools we actively use across industry projects,
          academic work, and client solutions.
        </p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.1, // Very small amount for grid items
            margin: "-30px",
          }}
          className="mt-10 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-6"
        >
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              variants={softFade}
              whileHover={{
                y: -6,
                scale: 1.05,
              }}
              transition={{
                duration: 0.25,
                delay: i * 0.03, // Stagger the hover effects
              }}
              className="
          group flex flex-col items-center justify-center
          rounded-3xl border border-gray-200/60 dark:border-gray-800
          bg-white/70 dark:bg-gray-900/60
          backdrop-blur-sm p-5
        "
            >
              {/* Logo */}
              <div
                className="
            relative h-14 w-14 flex items-center justify-center
            transition-transform duration-300
            group-hover:scale-110
          "
              >
                <Image
                  src={tool.logo}
                  alt={tool.name}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 56px, 56px"
                />
              </div>

              {/* Name */}
              <p className="mt-3 text-sm font-medium text-gray-800 dark:text-gray-200 text-center">
                {tool.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* CTA */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{
          once: true,
          amount: 0.3,
          margin: "-30px",
        }}
        className="mt-20 rounded-2xl border border-gray-200/60 dark:border-gray-800 bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-transparent dark:from-blue-500/5 dark:via-indigo-500/20 dark:to-transparent p-8 sm:p-10 text-center backdrop-blur-sm"
      >
        <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Let's build something meaningful together
        </h3>
        <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Whether it's a business solution, digital brand presence, or an
          academic collaboration — we're ready.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-3 text-white font-medium transition-all hover:shadow-lg hover:shadow-blue-500/30"
          >
            <BriefcaseBusiness className="w-5 h-5" />
            Start a Projects
            <ArrowRight className="w-5 h-5 opacity-80 group-hover:translate-x-1 transition" />
          </Link>

          <Link
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white/70 dark:bg-gray-900/70 border border-gray-300/50 dark:border-gray-700/50 px-7 py-3 text-gray-900 dark:text-gray-100 font-medium transition-all hover:bg-white dark:hover:bg-gray-900"
          >
            <BsChat className="w-5 h-5 text-blue-700" />
            <span className="sm:hidden">Work With Us</span>
            <span className="hidden sm:inline">Start a Conversation</span>
          </Link>
        </div>
      </motion.div>
    </motion.section>
  );
}
