
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Heart,
  Flower2,
  Sparkles,
  ArrowDown,
} from "lucide-react";

const textVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: "easeOut" as const,
    },
  },
};

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#310d20]">

      {/* HERO SECTION */}
      <section className="relative isolate min-h-screen w-full overflow-hidden">

        {/* FLOWER BACKGROUND */}
        <Image
          src="/images/flower.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-center"
        />

        {/* DARK ROSE OVERLAY */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#310d20]/95 via-[#59152e]/85 to-[#8d294c]/75" />

        {/* BACKGROUND GLOW */}
        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#f18aab]/20 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#e8a0b5]/20 blur-[100px]" />

        {/* NAVIGATION */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 sm:px-10 lg:px-12"
        >
          <div className="font-serif text-3xl text-[#ffe4e9]">
            F<span className="italic text-[#ef9caf]">.</span>
          </div>

          <p className="hidden text-[10px] tracking-[4px] text-[#f8d5df] sm:block">
            A LITTLE SOMETHING FOR YOU
          </p>

          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart size={23} className="text-[#f4a6ba]" />
          </motion.div>
        </motion.nav>

        {/* MAIN HERO CONTENT */}
        <div className="relative z-10 mx-auto grid min-h-[82vh] w-full max-w-[1280px] grid-cols-1 items-center gap-16 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16">

          {/* LEFT SIDE - ANIMATED TEXT */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.3,
                  delayChildren: 0.2,
                },
              },
            }}
            className="w-full min-w-0 px-5 text-center sm:px-8 lg:translate-x-5 lg:px-0 lg:text-left"
          >

            {/* SMALL HEADING */}
            <motion.div
              variants={textVariants}
              className="mb-8 flex items-center justify-center gap-3 lg:justify-start"
            >
              <Flower2
                size={23}
                className="text-[#f0a0b4]"
              />

              <p className="text-[10px] tracking-[5px] text-[#f5c4d1]">
                A NOTE FROM ME TO YOU
              </p>
            </motion.div>

            {/* MAIN HEADING */}
            <h1 className="font-serif text-5xl leading-[1.12] text-[#fff1f3] sm:text-6xl md:text-7xl">

              <motion.span
                variants={{
                  hidden: { opacity: 0, x: -60 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="block"
              >
                Some people
              </motion.span>

              <motion.span
                variants={{
                  hidden: { opacity: 0, x: -60 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="block"
              >
                make life feel
              </motion.span>

              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 35, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="block italic text-[#f3a0b5]"
              >
                a little softer.
              </motion.span>

            </h1>

            {/* DECORATIVE DIVIDER */}
            <motion.div
              variants={{
                hidden: { opacity: 0, scaleX: 0 },
                visible: { opacity: 1, scaleX: 1 },
              }}
              transition={{ duration: 0.8 }}
              className="my-8 flex origin-center items-center justify-center gap-3 lg:origin-left lg:justify-start"
            >
              <span className="h-px w-12 bg-[#e99aaf]" />

              <Flower2
                size={18}
                className="text-[#f3a0b5]"
              />

              <span className="h-px w-12 bg-[#e99aaf]" />
            </motion.div>

            {/* DESCRIPTION */}
            <motion.p
              variants={textVariants}
              className="mx-auto max-w-lg text-sm leading-8 text-[#f0d6dd] sm:text-base lg:mx-0"
            >
              Sometimes, meeting someone unexpectedly becomes
              one of the loveliest parts of your day.
              This little space was created to celebrate
              the joy of getting to know you.
            </motion.p>

            {/* BUTTON */}
            <motion.a
              href="#message"
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              whileTap={{
                scale: 0.96,
              }}
              transition={{ duration: 0.8 }}
              className="mt-10 inline-flex items-center justify-center gap-3 rounded-full border border-[#f3b0c1]/50 bg-[#b74669] px-8 py-4 text-sm text-white shadow-xl shadow-black/20 transition hover:bg-[#cf5c7d]"
            >
              Discover your surprise
              <Heart size={17} />
            </motion.a>

            {/* FOOTER TEXT */}
            <motion.p
              variants={textVariants}
              className="mt-8 text-[10px] tracking-[4px] text-[#e9b7c5]"
            >
              MADE ESPECIALLY FOR FORTUNATE
            </motion.p>

          </motion.div>

          {/* RIGHT SIDE - PORTRAIT */}
          <motion.div
            initial={{
              opacity: 0,
              x: 100,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              duration: 1.3,
              delay: 0.5,
              ease: "easeOut",
            }}
            className="relative mx-auto w-full min-w-0 max-w-[390px]"
          >

            {/* PHOTO GLOW */}
            <div className="absolute -inset-6 rounded-[48%] bg-[#f4a4b8]/30 blur-3xl" />

            {/* LEFT FLOWER */}
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, 12, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="absolute -left-6 top-20 z-20 text-[#ffc1d0]"
            >
              <Flower2
                size={60}
                strokeWidth={1}
              />
            </motion.div>

            {/* PHOTO FRAME */}
            <div className="relative h-[470px] w-full rotate-2 rounded-t-[200px] rounded-b-[25px] border border-[#f6c3d0]/60 bg-[#fff2f1] p-3 shadow-2xl shadow-black/40 sm:h-[540px]">

              <div className="relative h-full w-full overflow-hidden rounded-t-[190px] rounded-b-[17px]">

                <Image
                  src="/images/fortunatemain.jpeg"
                  alt="Fortunate"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 390px"
                  className="object-cover object-center"
                />

              </div>
            </div>

            {/* RIGHT HEART */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 15, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute -right-4 top-12 z-20 text-[#ffb5c8]"
            >
              <Heart
                size={37}
                fill="currentColor"
              />
            </motion.div>

            {/* PHOTO CAPTION */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{
                opacity: 1,
                y: [0, -8, 0],
              }}
              transition={{
                opacity: { delay: 1.5, duration: 0.8 },
                y: {
                  delay: 1.5,
                  duration: 4,
                  repeat: Infinity,
                },
              }}
              className="absolute -bottom-7 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-2xl border border-[#f4d3db] bg-[#fff7f5] px-8 py-4 text-center shadow-xl"
            >

              <p className="font-serif text-2xl italic text-[#a83d60]">
                Simply special
              </p>

              <p className="mt-1 text-[9px] tracking-[3px] text-[#986a76]">
                A LITTLE REMINDER
              </p>

            </motion.div>

          </motion.div>

        </div>

        {/* SCROLL INDICATOR */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
          }}
          className="relative z-10 flex justify-center pb-8 text-[#f2c0cd]"
        >
          <ArrowDown size={22} />
        </motion.div>

      </section>

      {/* PERSONAL MESSAGE SECTION */}
      <section
        id="message"
        className="relative isolate flex min-h-[550px] w-full items-center justify-center overflow-hidden bg-[#451226] px-6 py-28 text-center"
      >

        <Image
          src="/images/flower.jpg"
          alt=""
          fill
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover opacity-20"
        />

        <div className="absolute inset-0 -z-10 bg-[#451226]/85" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.25,
              },
            },
          }}
          className="relative z-10 mx-auto w-full max-w-2xl"
        >

          <motion.div variants={textVariants}>
            <Sparkles
              className="mx-auto mb-7 text-[#f3a3b7]"
              size={30}
            />
          </motion.div>

          <motion.p
            variants={textVariants}
            className="mb-6 text-[10px] tracking-[5px] text-[#f1b8c7]"
          >
            A LITTLE NOTE FOR YOU
          </motion.p>

          <motion.h2
            variants={textVariants}
            className="font-serif text-4xl leading-tight text-[#fff0f3] sm:text-5xl md:text-6xl"
          >
            You make the little things

            <span className="italic text-[#f3a0b5]">
              {" "}feel special.
            </span>
          </motion.h2>

          <motion.p
            variants={textVariants}
            className="mx-auto mt-8 max-w-lg text-sm leading-8 text-[#f0d4dd]"
          >
            I wanted to create something different,
            something small to remind you that
            getting to know you has been a lovely experience.
          </motion.p>

          <motion.div
            variants={textVariants}
            className="mt-9 flex justify-center gap-4 text-[#f4a5ba]"
          >
            <Flower2 size={22} />
            <Heart size={22} />
            <Flower2 size={22} />
          </motion.div>

        </motion.div>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#310d20] px-6 py-9 text-center">

        <Heart
          className="mx-auto mb-3 text-[#ed9caf]"
          size={21}
        />

        <p className="text-[10px] tracking-[4px] text-[#e9bac6]">
          CREATED WITH LOVE FOR FORTUNATE
        </p>

      </footer>

    </main>
  );
}
