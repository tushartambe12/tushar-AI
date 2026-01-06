"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Send, Cpu, Sparkles, Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const demoSteps = [
    {
        input: "Analyze repository architecture for Tushar AI...",
        output: "Scan complete. Identified 12 core modules. Optimized logic pathing by 42%.",
        status: "success"
    },
    {
        input: "Generate high-density summary of engineering requirements.",
        output: "Requirement extraction complete. Summary density: 98.4%. Ready for implementation.",
        status: "processing"
    },
    {
        input: "Identify efficiency leaks in current workflow.",
        output: "Leaks found in redundant data entry. Automating 14 micro-tasks. Efficiency increase: +65%.",
        status: "done"
    }
];

export function WorkspaceDemo() {
    const [currentStep, setCurrentStep] = useState(0);
    const [typedInput, setTypedInput] = useState("");
    const [showOutput, setShowOutput] = useState(false);
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        let inputToType = demoSteps[currentStep].input;
        let i = 0;
        setIsTyping(true);
        setTypedInput("");
        setShowOutput(false);

        const interval = setInterval(() => {
            setTypedInput((prev) => prev + inputToType.charAt(i));
            i++;
            if (i >= inputToType.length) {
                clearInterval(interval);
                setIsTyping(false);
                setTimeout(() => setShowOutput(true), 500);
                setTimeout(() => {
                    if (currentStep < demoSteps.length - 1) {
                        setCurrentStep((prev) => prev + 1);
                    } else {
                        setCurrentStep(0);
                    }
                }, 4000);
            }
        }, 50);

        return () => clearInterval(interval);
    }, [currentStep]);

    return (
        <section id="demo" className="bg-slate-50 py-32 px-6 lg:px-12">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-4 inline-block rounded-full bg-slate-900 px-4 py-1.5 text-sm font-black tracking-widest text-white uppercase">Live Workspace</h2>
                        <h3 className="mb-8 text-5xl font-[1000] tracking-tight text-slate-900 sm:text-7xl leading-[0.8]">
                            Experience <br /><span className="text-yellow-500">Pure Logic.</span>
                        </h3>
                        <p className="text-xl font-bold text-slate-500 max-w-lg mb-12">
                            Tushar AI isn't just a tool; it's a high-density thinking partner. Watch how it handles complex engineering requests in real-time.
                        </p>
                        <div className="flex flex-col gap-6">
                            {[
                                { icon: Cpu, text: "High-density information extraction" },
                                { icon: Sparkles, text: "Automated design polishing" },
                                { icon: Check, text: "Redundancy elimination logic" }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-4 text-slate-900 font-bold"
                                >
                                    <div className="h-8 w-8 rounded-lg bg-white flex items-center justify-center shadow-sm">
                                        <item.icon className="h-4 w-4" />
                                    </div>
                                    {item.text}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="overflow-hidden rounded-[2.5rem] border-[12px] border-slate-900 bg-slate-900 shadow-[0_60px_120px_-20px_rgba(0,0,0,0.5)]">
                            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4 bg-slate-900">
                                <div className="flex gap-2">
                                    <div className="h-3 w-3 rounded-full bg-slate-700" />
                                    <div className="h-3 w-3 rounded-full bg-slate-700" />
                                    <div className="h-3 w-3 rounded-full bg-slate-700" />
                                </div>
                                <div className="flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-widest">
                                    <Terminal className="h-3 w-3" />
                                    tushar-ai-v5.sh
                                </div>
                                <div className="h-6 w-6 rounded-full bg-slate-800" />
                            </div>

                            <div className="aspect-[4/3] p-8 text-white font-mono flex flex-col gap-6">
                                <div className="flex gap-3">
                                    <span className="text-yellow-500 font-bold">$</span>
                                    <span className="text-slate-300 break-words">{typedInput}</span>
                                    <motion.span
                                        animate={{ opacity: [0, 1] }}
                                        transition={{ duration: 0.5, repeat: Infinity, repeatType: "mirror" }}
                                        className="h-6 w-2 bg-yellow-400"
                                    />
                                </div>

                                <AnimatePresence>
                                    {showOutput && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700"
                                        >
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className={`h-2 w-2 rounded-full ${demoSteps[currentStep].status === "success" ? "bg-green-500" : "bg-yellow-500"}`} />
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tushar AI Response</span>
                                            </div>
                                            <p className="text-sm text-slate-100 leading-relaxed font-bold">
                                                {demoSteps[currentStep].output}
                                            </p>
                                            <div className="mt-4 flex items-center gap-2">
                                                <div className="h-1 w-12 bg-slate-700 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: "100%" }}
                                                        transition={{ duration: 1 }}
                                                        className="h-full bg-yellow-400"
                                                    />
                                                </div>
                                                <span className="text-[10px] text-slate-500">OPTIMIZED</span>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="mt-auto pt-8 border-t border-slate-800/50 flex items-center justify-between">
                                    <div className="flex gap-4">
                                        <div className="h-10 w-10 rounded-xl bg-slate-800 flex items-center justify-center">
                                            <Cpu className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <div className="space-y-1">
                                            <div className="h-3 w-24 rounded bg-slate-800" />
                                            <div className="h-2 w-16 rounded bg-slate-800/50" />
                                        </div>
                                    </div>
                                    <Button size="sm" className="bg-yellow-400 text-slate-900 hover:bg-yellow-300 rounded-lg h-10 px-4 font-black text-[10px] uppercase tracking-wider">
                                        Execute Logic
                                    </Button>
                                </div>
                            </div>
                        </div>
                        {/* Glossy overlay */}
                        <div className="absolute inset-0 pointer-events-none rounded-[2.5rem] bg-gradient-to-tr from-white/5 via-transparent to-transparent" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
