"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Zap, Cpu } from "lucide-react";
import { useState } from "react";
import { Magnetic } from "@/components/ui/Magnetic";

const tiers = [
    {
        name: "Tushar Lite",
        price: { monthly: 0, yearly: 0 },
        description: "The baseline for daily tasks. Free for all.",
        features: ["Split-Second Logic", "Standard Dashboard", "Up to 5 Projects", "Email Support"],
        popular: false,
        icon: Zap,
        color: "text-slate-400"
    },
    {
        name: "Tushar Pro",
        price: { monthly: 49, yearly: 490 },
        description: "The official tier for elite performance.",
        features: ["The Tushar Core LLM", "Unlimited Intelligence", "Vault-Grade Privacy", "Dedicated API Key", "Custom Logic"],
        popular: true,
        icon: Cpu,
        color: "text-yellow-500"
    },
    {
        name: "Tushar Enterprise",
        price: { monthly: 199, yearly: 1990 },
        description: "Corporate-grade infrastructure for serious organizations.",
        features: ["Infinite Polishing", "SSO & SAML", "Dedicated Compute", "24/7 Expert Support", "Tushar Consultation"],
        popular: false,
        icon: Sparkles,
        color: "text-indigo-500"
    },
];

export function Pricing() {
    const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

    return (
        <section id="pricing" className="relative bg-white py-32 px-6 lg:px-12 overflow-hidden">
            <div className="absolute top-0 left-1/2 -z-10 h-full w-full -translate-x-1/2 bg-[radial-gradient(circle_at_bottom,_#f8fafc_0%,_transparent_50%)] opacity-50" />

            <div className="mx-auto max-w-7xl">
                <div className="mb-24 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-4 inline-block rounded-full bg-slate-900 px-4 py-1.5 text-sm font-black tracking-widest text-white uppercase">Pricing</h2>
                        <h3 className="mb-8 text-5xl font-[1000] tracking-tight text-slate-900 sm:text-7xl leading-[0.8]">
                            Elite <br /><span className="text-yellow-500">Access.</span>
                        </h3>

                        <div className="flex items-center justify-center gap-4 mt-12">
                            <span className={`text-lg font-bold ${billingCycle === "monthly" ? "text-slate-900" : "text-slate-400"}`}>Monthly</span>
                            <button
                                onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
                                className="relative h-10 w-20 rounded-full bg-slate-100 p-1 transition-all"
                            >
                                <motion.div
                                    animate={{ x: billingCycle === "monthly" ? 0 : 40 }}
                                    className="h-8 w-8 rounded-full bg-slate-900 shadow-lg"
                                />
                            </button>
                            <span className={`text-lg font-bold ${billingCycle === "yearly" ? "text-slate-900" : "text-slate-400"}`}>
                                Yearly <span className="ml-2 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-900 font-black">SAVE 20%</span>
                            </span>
                        </div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {tiers.map((tier, index) => (
                        <motion.div
                            key={tier.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative flex flex-col rounded-[3rem] border p-12 transition-all hover:-translate-y-4 ${tier.popular
                                ? "border-slate-900 bg-slate-900 text-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] z-10"
                                : "border-slate-100 bg-slate-50/50"
                                }`}
                        >
                            {tier.popular && (
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-full bg-slate-900 px-8 py-2 text-sm font-black uppercase tracking-widest text-white shadow-xl border border-slate-800">
                                    Engineer's Choice
                                </div>
                            )}

                            <div className="mb-10 flex items-center gap-4">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tier.popular ? "bg-white text-slate-900" : "bg-white text-slate-900 border border-slate-100 shadow-sm"}`}>
                                    <tier.icon className="h-7 w-7" />
                                </div>
                                <h4 className="text-3xl font-black">{tier.name}</h4>
                            </div>

                            <div className="mb-10 flex items-baseline gap-2">
                                <span className="text-6xl font-[1000] tracking-tight">
                                    <AnimatePresence mode="wait">
                                        <motion.span
                                            key={billingCycle}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                        >
                                            ${tier.price[billingCycle]}
                                        </motion.span>
                                    </AnimatePresence>
                                </span>
                                <span className={`text-lg font-bold ${tier.popular ? "text-slate-400" : "text-slate-500"}`}>
                                    /{billingCycle === "monthly" ? "mo" : "yr"}
                                </span>
                            </div>

                            <p className={`mb-10 text-lg font-medium leading-tight ${tier.popular ? "text-slate-300" : "text-slate-500"}`}>
                                {tier.description}
                            </p>

                            <ul className="mb-12 space-y-5 flex-1">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-4 text-lg font-bold">
                                        <div className={`flex h-6 w-6 items-center justify-center rounded-full ${tier.popular ? "bg-slate-800 text-yellow-400" : "bg-slate-900 text-white"}`}>
                                            <Check className="h-4 w-4 stroke-[4]" />
                                        </div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Magnetic>
                                <Button
                                    size="lg"
                                    className={`h-20 w-full text-xl font-black rounded-3xl transition-all hover:scale-105 active:scale-95 ${tier.popular
                                        ? "bg-white text-slate-900 hover:bg-slate-100"
                                        : "bg-slate-900 text-white hover:bg-slate-800"
                                        }`}
                                >
                                    Start with {tier.name}
                                </Button>
                            </Magnetic>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
