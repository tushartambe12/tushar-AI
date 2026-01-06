"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Menu, X, ArrowRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Magnetic } from "@/components/ui/Magnetic";
import { useReveal } from "./EntranceTransition";

const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Solutions", href: "#solutions" },
    { name: "Pricing", href: "#pricing" },
    { name: "Expertise", href: "#updates" },
];

export function Navbar() {
    const { isRevealed } = useReveal();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        setIsOpen(false);
        const element = document.querySelector(href);
        if (element) {
            const offsetPos = element.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({
                top: offsetPos,
                behavior: "smooth",
            });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={isRevealed ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 z-50 w-full transition-all duration-500 ${isScrolled
                ? "bg-white/80 py-4 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.05)]"
                : "bg-transparent py-8"
                }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
                {/* Brand */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isRevealed ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 }}
                    className="flex items-center gap-2 group cursor-pointer"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-xl shadow-slate-200 transition-transform group-hover:rotate-12">
                        <Zap className="h-6 w-6 fill-current" />
                    </div>
                    <span className="text-2xl font-black tracking-tight text-slate-900">
                        Tushar<span className="text-yellow-500">AI</span>
                    </span>
                </motion.div>

                {/* Desktop Navigation */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isRevealed ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 }}
                    className="hidden items-center gap-x-10 rounded-full border border-slate-100 bg-white/50 px-8 py-3 backdrop-blur-md lg:flex"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => scrollToSection(e, link.href)}
                            className="group relative text-sm font-black uppercase tracking-widest text-slate-500 transition-colors hover:text-slate-900"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-yellow-400 transition-all group-hover:w-full" />
                        </a>
                    ))}
                </motion.div>

                {/* Desktop CTA */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={isRevealed ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 }}
                    className="hidden items-center gap-4 lg:flex"
                >
                    <Button variant="ghost" className="text-sm font-black uppercase tracking-widest text-slate-900 hover:bg-slate-50">
                        Log In
                    </Button>
                    <Magnetic>
                        <Button className="h-12 rounded-2xl bg-slate-900 px-6 text-sm font-black uppercase tracking-widest text-white shadow-lg shadow-slate-200 transition-all hover:scale-105 active:scale-95">
                            Start Free
                        </Button>
                    </Magnetic>
                </motion.div>

                {/* Mobile menu */}
                <div className="lg:hidden">
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-xl hover:bg-slate-50">
                                <Menu className="h-6 w-6 text-slate-900" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[70%] sm:w-[40%] border-l border-white/20 bg-white/5 backdrop-blur-3xl p-0 shadow-2xl overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
                            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                            <SheetDescription className="sr-only">Access site sections and features</SheetDescription>

                            <div className="flex flex-col h-full relative z-10">
                                <div className="flex items-center justify-between p-8 border-b border-white/10 bg-white/5">
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg">
                                            <Zap className="h-6 w-6 fill-current" />
                                        </div>
                                        <span className="text-2xl font-[1000] tracking-tight text-slate-900">Tushar<span className="text-yellow-500">AI</span></span>
                                    </div>
                                </div>

                                <div className="flex-1 px-8 py-16 space-y-12 overflow-y-auto">
                                    {navLinks.map((link, i) => (
                                        <motion.div
                                            key={link.name}
                                            initial={{ opacity: 0, x: 40, skewX: -10 }}
                                            animate={{ opacity: 1, x: 0, skewX: 0 }}
                                            transition={{
                                                duration: 0.6,
                                                delay: 0.1 * i + 0.2,
                                                ease: [0.22, 1, 0.36, 1]
                                            }}
                                        >
                                            <a
                                                href={link.href}
                                                onClick={(e) => {
                                                    scrollToSection(e, link.href);
                                                }}
                                                className="group flex items-center justify-between"
                                            >
                                                <span className="text-5xl font-[1000] text-slate-900 transition-all group-hover:text-yellow-500 group-hover:translate-x-2 group-active:scale-95">{link.name}</span>
                                                <div className="h-10 w-10 rounded-full bg-slate-900 flex items-center justify-center opacity-0 -translate-x-4 transition-all group-hover:opacity-100 group-hover:translate-x-0">
                                                    <ArrowRight className="h-6 w-6 text-yellow-500" />
                                                </div>
                                            </a>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="p-8 pb-12 bg-white/5 border-t border-white/10">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.8 }}
                                    >
                                        <Magnetic>
                                            <Button className="h-20 w-full rounded-[2rem] bg-slate-900 text-xl font-black uppercase tracking-widest text-white shadow-2xl shadow-slate-200">
                                                Start Project
                                            </Button>
                                        </Magnetic>
                                    </motion.div>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </motion.nav>
    );
}
