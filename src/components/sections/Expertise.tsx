"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Globe, Layers, Rocket, Terminal } from "lucide-react";

const expertiseItems = [
    {
        category: "Architecture",
        title: "High-Density Systems",
        description: "Engineering scalable, low-latency architectures for massive AI throughput.",
        icon: Layers,
        skills: ["Microservices", "Kubernetes", "Redis", "gRPC"],
        color: "bg-blue-50 text-blue-600"
    },
    {
        category: "Intelligence",
        title: "Logic Engineering",
        description: "Fine-tuning LLMs for precise, non-hallucinatory engineering logic.",
        icon: Cpu,
        skills: ["PyTorch", "Transformers", "RAG", "Vector DBs"],
        color: "bg-yellow-50 text-yellow-600"
    },
    {
        category: "Performance",
        title: "Optimized Runtimes",
        description: "Stripping away overhead to deliver sub-100ms response times globally.",
        icon: Rocket,
        skills: ["Rust", "V8 Optimization", "Edge Logic", "eBPF"],
        color: "bg-green-50 text-green-600"
    }
];

export function Expertise() {
    return (
        <section id="updates" className="bg-slate-950 py-32 px-6 lg:px-12 overflow-hidden relative">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_30%,#334155_0%,transparent_50%)]" />

            <div className="mx-auto max-w-7xl relative z-10">
                <div className="mb-24 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-4 inline-block rounded-full bg-yellow-400 px-4 py-1.5 text-sm font-black tracking-widest text-slate-900 uppercase">Expertise</h2>
                        <h3 className="mb-8 text-5xl font-[1000] tracking-tight text-white sm:text-7xl leading-[0.8]">
                            Engineering <br /><span className="text-yellow-400">Mastery.</span>
                        </h3>
                        <p className="mx-auto max-w-2xl text-xl font-bold text-slate-400">
                            Tushar AI is built on a foundation of absolute technical precision. Here is the stack that powers the intelligence.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {expertiseItems.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative rounded-[2.5rem] bg-slate-900/50 border border-slate-800 p-10 hover:border-yellow-400/30 transition-all"
                        >
                            <div className={`mb-8 flex h-14 w-14 items-center justify-center rounded-2xl ${item.color} shadow-lg transition-transform group-hover:rotate-12`}>
                                <item.icon className="h-7 w-7" />
                            </div>

                            <span className="text-xs font-black uppercase tracking-widest text-yellow-500 mb-2 block">{item.category}</span>
                            <h4 className="text-2xl font-black text-white mb-4">{item.title}</h4>
                            <p className="text-lg font-medium text-slate-400 leading-tight mb-8">
                                {item.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {item.skills.map((skill) => (
                                    <span key={skill} className="rounded-lg bg-slate-800 px-3 py-1 text-xs font-black text-slate-300 uppercase tracking-tighter">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            {/* Decorative line */}
                            <div className="absolute bottom-0 left-10 right-10 h-1 bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                        </motion.div>
                    ))}
                </div>

                <div className="mt-24 rounded-[3rem] bg-slate-900 border border-slate-800 p-12 lg:p-16 overflow-hidden relative group">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
                        <div className="max-w-xl">
                            <h4 className="text-3xl font-black text-white mb-4">Technical Changelog</h4>
                            <p className="text-lg font-medium text-slate-400 mb-8">
                                Our latest v5.0.0 update includes multi-modal logic processing and real-time edge synchronization.
                            </p>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2 text-yellow-400 font-black text-sm uppercase">
                                    <Terminal className="h-4 w-4" />
                                    v5.0.0 Stable
                                </div>
                                <div className="flex items-center gap-2 text-slate-500 font-black text-sm uppercase">
                                    <Globe className="h-4 w-4" />
                                    Global Deployment
                                </div>
                            </div>
                        </div>
                        <div className="h-px w-full lg:h-32 lg:w-px bg-slate-800" />
                        <div className="text-center lg:text-right">
                            <p className="text-6xl font-black text-white mb-2 tracking-tighter">99.9%</p>
                            <p className="text-sm font-black text-slate-500 uppercase tracking-widest">Uptime Precision</p>
                        </div>
                    </div>
                    {/* Glossy sweep effect */}
                    <motion.div
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 -z-0"
                    />
                </div>
            </div>
        </section>
    );
}
