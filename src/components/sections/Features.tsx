"use client";

import { motion } from "framer-motion";
import {
    Zap,
    Layers,
    MousePointer2,
    Shield,
    Cpu,
    Sparkles,
    ArrowUpRight
} from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
    {
        title: "Split-Second Logic",
        description: "Built on Tushar's custom engine optimized for micro-tasks that save you hours every week.",
        icon: Zap,
        color: "text-amber-500",
        bg: "bg-amber-50",
        size: "col-span-1 md:col-span-2",
        visual: (
            <div className="relative h-32 w-full overflow-hidden rounded-xl bg-amber-100/30 flex items-center justify-center">
                <motion.div
                    animate={{ x: [0, 50, -50, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="h-1 w-20 bg-amber-400 blur-sm flex gap-4"
                />
                <Zap className="h-12 w-12 text-amber-500 absolute" />
            </div>
        )
    },
    {
        title: "The Tushar Core",
        description: "Proprietary LLM fine-tuned for high-density information summary and logic.",
        icon: Cpu,
        color: "text-slate-900",
        bg: "bg-slate-100",
        size: "col-span-1",
        visual: (
            <div className="relative h-32 w-full overflow-hidden rounded-xl bg-slate-200/30 flex items-center justify-center">
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <Cpu className="h-16 w-16 text-slate-900" />
                </motion.div>
            </div>
        )
    },
    {
        title: "No-Click Automation",
        description: "Predictive AI that anticipates your next move based on Tushar's logic.",
        icon: MousePointer2,
        color: "text-slate-900",
        bg: "bg-slate-100",
        size: "col-span-1",
        visual: (
            <div className="relative h-32 w-full overflow-hidden rounded-xl bg-slate-200/30 flex items-center justify-center">
                <motion.div
                    animate={{ x: [10, -10, 10], y: [10, -10, 10] }}
                    transition={{ duration: 4, repeat: Infinity }}
                >
                    <MousePointer2 className="h-12 w-12 text-slate-400" />
                </motion.div>
            </div>
        )
    },
    {
        title: "Vault-Grade Privacy",
        description: "Bank-grade encryption for Tushar-level secure workflows.",
        icon: Shield,
        color: "text-green-600",
        bg: "bg-green-50",
        size: "col-span-1 md:col-span-2",
        visual: (
            <div className="relative h-32 w-full overflow-hidden rounded-xl bg-green-100/30 flex items-center justify-center">
                <motion.div
                    initial={{ rotateY: 0 }}
                    animate={{ rotateY: 360 }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    className="flex items-center justify-center"
                >
                    <Shield className="h-16 w-16 text-green-500" />
                    <div className="absolute h-4 w-12 bg-green-200/50 blur-lg" />
                </motion.div>
            </div>
        )
    },
    {
        title: "Intelligent Layers",
        description: "Organize your workflow with automated stacks that understand priority layers.",
        icon: Layers,
        color: "text-slate-600",
        bg: "bg-slate-50",
        size: "col-span-1",
        visual: (
            <div className="relative h-32 w-full overflow-hidden rounded-xl bg-slate-100/20 flex flex-col items-center justify-center gap-2">
                {[1, 0.7, 0.4].map((op, i) => (
                    <motion.div
                        key={i}
                        animate={{ y: [0, -10, 0] }}
                        transition={{ delay: i * 0.2, duration: 2, repeat: Infinity }}
                        className="h-4 w-24 rounded bg-slate-900"
                        style={{ opacity: op }}
                    />
                ))}
            </div>
        )
    },
    {
        title: "Infinite Polishing",
        description: "Automated design suggestions for pro-level documents and systems.",
        icon: Sparkles,
        color: "text-indigo-600",
        bg: "bg-indigo-50",
        size: "col-span-1 md:col-span-2",
        visual: (
            <div className="relative h-32 w-full overflow-hidden rounded-xl bg-indigo-100/30 flex items-center justify-center">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <div className="h-24 w-24 rounded-full border border-dashed border-indigo-300" />
                </motion.div>
                <Sparkles className="h-16 w-16 text-indigo-500" />
            </div>
        )
    },
];

export function Features() {
    return (
        <section id="features" className="bg-white py-32 px-6 lg:px-12">
            <div className="mx-auto max-w-7xl">
                <div className="mb-24 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <h2 className="mb-4 inline-block rounded-full bg-slate-900 px-4 py-1.5 text-sm font-bold tracking-widest text-white uppercase">The System</h2>
                        <h3 className="text-5xl font-[1000] tracking-tight text-slate-900 leading-[0.8] sm:text-7xl">
                            Tushar <span className="text-yellow-500">Core</span> v5.0
                        </h3>
                        <p className="mt-8 text-xl font-medium text-slate-500">
                            Precision engineering by Tushar. Explore the building blocks of the most advanced AI productivity tool ever built.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={feature.size}
                        >
                            <Card className="group h-full overflow-hidden border-slate-100 bg-slate-50/50 p-6 transition-all hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50">
                                <div className="flex flex-col h-full gap-6">
                                    <div className="flex items-start justify-between">
                                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg} shadow-sm group-hover:scale-110 transition-transform`}>
                                            <feature.icon className={`h-6 w-6 ${feature.color}`} />
                                        </div>
                                        <ArrowUpRight className="h-5 w-5 text-slate-300 transition-colors group-hover:text-slate-900" />
                                    </div>

                                    <div>
                                        <h4 className="mb-2 text-2xl font-black text-slate-950">{feature.title}</h4>
                                        <p className="text-lg font-medium leading-tight text-slate-500">{feature.description}</p>
                                    </div>

                                    <div className="mt-4 flex-1">
                                        {feature.visual}
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
