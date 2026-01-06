"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Sparkles, Play } from "lucide-react";
import { useEffect, useRef } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { useReveal } from "./EntranceTransition";

export function Hero() {
    const { isRevealed } = useReveal();
    const containerRef = useRef<HTMLDivElement>(null);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
    const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

    const rotateX = useTransform(springY, [-500, 500], [5, -5]);
    const rotateY = useTransform(springX, [-500, 500], [-5, 5]);
    const translateX = useTransform(springX, [-500, 500], [-20, 20]);
    const translateY = useTransform(springY, [-500, 500], [-20, 20]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const rect = containerRef.current?.getBoundingClientRect();
            if (rect) {
                const x = e.clientX - (rect.left + rect.width / 2);
                const y = e.clientY - (rect.top + rect.height / 2);
                mouseX.set(x);
                mouseY.set(y);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    const scrollToPricing = () => {
        const element = document.querySelector("#pricing");
        if (element) {
            window.scrollTo({
                top: element.getBoundingClientRect().top + window.pageYOffset - 80,
                behavior: "smooth",
            });
        }
    };

    return (
        <section ref={containerRef} className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-6 pt-32 text-center lg:px-12">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-50 via-white to-white" />

            <motion.div
                style={{ x: translateX, y: translateY }}
                className="absolute top-1/4 left-1/4 -z-10 h-[600px] w-[600px] rounded-full bg-slate-100 blur-3xl"
            />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isRevealed ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="mb-8 flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2 text-sm font-bold text-white backdrop-blur-sm shadow-xl shadow-slate-200"
            >
                <Sparkles className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span>Tushar's Elite AI Intelligence Engine</span>
            </motion.div>

            <div className="overflow-hidden">
                <motion.h1
                    initial={{ opacity: 0, y: 150 }}
                    animate={isRevealed ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-8 max-w-6xl text-6xl font-[1000] tracking-[-0.05em] text-slate-900 sm:text-8xl lg:text-[10rem] leading-[0.85]"
                >
                    Tushar <br />
                    <span className="relative inline-block text-yellow-500">
                        Intelligence.
                        <motion.div
                            initial={{ width: 0 }}
                            animate={isRevealed ? { width: "100%" } : {}}
                            transition={{ duration: 1, delay: 0.8 }}
                            className="absolute -bottom-4 left-0 h-4 bg-slate-900 -z-10 rounded-full"
                        />
                    </span>
                </motion.h1>
            </div>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isRevealed ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mb-12 max-w-3xl text-xl font-bold text-slate-400 sm:text-3xl leading-tight"
            >
                Built by Tushar for the next generation of engineers. High-density logical automation for absolute productivity.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isRevealed ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col gap-5 sm:flex-row relative z-10"
            >
                <Magnetic>
                    <Button
                        size="lg"
                        onClick={scrollToPricing}
                        className="h-20 px-12 text-xl font-black bg-slate-900 text-white hover:bg-slate-800 rounded-3xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)] transition-all hover:scale-105 active:scale-95"
                    >
                        Access Tushar AI
                        <ArrowRight className="ml-3 h-7 w-7" />
                    </Button>
                </Magnetic>
                <Magnetic>
                    <Button
                        size="lg"
                        variant="outline"
                        className="h-20 px-12 text-xl font-black border-4 border-slate-100 hover:bg-slate-50 rounded-3xl transition-all"
                    >
                        <Play className="mr-3 h-6 w-6 fill-slate-900 text-slate-900" />
                        The Strategy
                    </Button>
                </Magnetic>
            </motion.div>

            <motion.div
                style={{ rotateX, rotateY, x: translateX, y: translateY }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isRevealed ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-28 w-full max-w-6xl perspective-[2000px]"
            >
                <div className="relative group overflow-hidden rounded-[3rem] border-[16px] border-slate-900 bg-slate-900 shadow-[0_80px_160px_-30px_rgba(0,0,0,0.4)] transition-all duration-700 hover:rotate-1">
                    <div className="aspect-[16/9] w-full bg-white relative">
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

                        <div className="relative h-full flex flex-col p-8">
                            <div className="flex items-center justify-between mb-12">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-2xl bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-200">
                                        <Zap className="h-7 w-7 fill-white text-white" />
                                    </div>
                                    <div className="space-y-1">
                                        <div className="h-4 w-32 rounded bg-slate-900" />
                                        <div className="h-2 w-20 rounded bg-slate-200" />
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <div className="h-10 w-24 rounded-xl border-2 border-slate-100" />
                                    <div className="h-10 w-10 rounded-xl bg-slate-900" />
                                </div>
                            </div>

                            <div className="grid grid-cols-12 gap-8 flex-1">
                                <div className="col-span-8 flex flex-col gap-6">
                                    <div className="h-full rounded-[2rem] bg-slate-50 border border-slate-100 flex items-center justify-center">
                                        <motion.div
                                            animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
                                            transition={{ duration: 8, repeat: Infinity }}
                                            className="text-6xl font-black text-slate-200"
                                        >
                                            AI CORE v5
                                        </motion.div>
                                    </div>
                                </div>
                                <div className="col-span-4 flex flex-col gap-4">
                                    <div className="h-1/3 rounded-3xl bg-slate-900 border border-slate-800 p-6">
                                        <Sparkles className="h-8 w-8 text-yellow-400 mb-2" />
                                        <div className="h-3 w-full rounded bg-slate-700" />
                                    </div>
                                    <div className="flex-1 rounded-3xl bg-slate-100 p-8 flex flex-col justify-end">
                                        <div className="h-2 w-1/2 rounded bg-slate-300 mb-2" />
                                        <div className="h-2 w-full rounded bg-slate-300" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute -top-[100%] -left-[100%] h-[300%] w-[300%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_25%)] pointer-events-none group-hover:translate-x-1/2 group-hover:translate-y-1/2 transition-transform duration-1000" />
                </div>
            </motion.div>
        </section>
    );
}
