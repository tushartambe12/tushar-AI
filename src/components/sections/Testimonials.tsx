"use client";

import { motion } from "framer-motion";
import { Star, Quote, ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/ui/Magnetic";

const testimonials = [
    {
        name: "Alex Rivera",
        role: "Lead Systems Architect",
        company: "FutureFlow Inc.",
        content: "Tushar AI's logic core is decades ahead. We've replaced entire manual pipelines with a single instance of Tushar's engine. Efficiency is no longer an objective; it's a default.",
        avatar: "AR"
    },
    {
        name: "Sarah Chen",
        role: "VP of Engineering",
        company: "OrbitOS",
        content: "The density of information extraction in Tushar AI is unparalleled. It doesn't just summarize; it understands the engineering intent behind every line of code.",
        avatar: "SC"
    },
    {
        name: "Jameson Wright",
        role: "Founding Engineer",
        company: "Slate Technologies",
        content: "We've seen dozens of AI tools, but Tushar AI is different. It's built for engineers who demand absolute precision. The magnetic interface feels like the future.",
        avatar: "JW"
    }
];

export function Testimonials() {
    return (
        <section id="solutions" className="bg-white py-32 px-6 lg:px-12">
            <div className="mx-auto max-w-7xl">
                <div className="mb-24 flex flex-col md:flex-row items-end justify-between gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <h2 className="mb-4 inline-block rounded-full bg-slate-900 px-4 py-1.5 text-sm font-black tracking-widest text-white uppercase">Social Proof</h2>
                        <h3 className="text-5xl font-[1000] tracking-tight text-slate-900 leading-[0.8] sm:text-7xl">
                            Elite <br /><span className="text-yellow-500">Endorsements.</span>
                        </h3>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-xl font-bold text-slate-400 max-w-sm"
                    >
                        Trusted by the world's most demanding engineering teams to deliver peak performance.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="group h-full flex flex-col rounded-[2.5rem] border border-slate-100 bg-slate-50/50 p-10 transition-all hover:bg-slate-900 hover:text-white hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)]">
                                <div className="flex gap-1 mb-6">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star key={s} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <div className="relative mb-8">
                                    <Quote className="absolute -top-4 -left-4 h-12 w-12 text-slate-200 group-hover:text-slate-800 transition-colors -z-10" />
                                    <p className="text-xl font-bold leading-tight relative">
                                        "{testimonial.content}"
                                    </p>
                                </div>
                                <div className="mt-auto pt-8 border-t border-slate-100 group-hover:border-slate-800 flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white font-black group-hover:bg-yellow-400 group-hover:text-slate-900 transition-colors">
                                        {testimonial.avatar}
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-black">{testimonial.name}</h4>
                                        <p className="text-sm font-bold text-slate-400 group-hover:text-slate-500">{testimonial.role}, {testimonial.company}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 flex justify-center">
                    <Magnetic>
                        <button className="flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white font-black uppercase tracking-widest text-sm hover:scale-105 transition-all">
                            Read Case Studies
                            <ArrowRight className="h-5 w-5" />
                        </button>
                    </Magnetic>
                </div>
            </div>
        </section>
    );
}
