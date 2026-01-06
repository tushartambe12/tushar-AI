"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";
import { useState, useEffect, createContext, useContext } from "react";

const RevealContext = createContext({ isRevealed: false });

export const useReveal = () => useContext(RevealContext);

export function EntranceTransition({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(true);
    const [isRevealed, setIsRevealed] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
            // Delay the revealed state slightly to match the exit animation
            setTimeout(() => setIsRevealed(true), 800);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <RevealContext.Provider value={{ isRevealed }}>
            <AnimatePresence mode="wait">
                {isLoading && (
                    <motion.div
                        key="loader"
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
                        exit={{
                            clipPath: "inset(0 0 100% 0)",
                            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
                        }}
                    >
                        <div className="flex flex-col items-center gap-6">
                            <motion.div
                                initial={{ rotate: -20, scale: 0.8 }}
                                animate={{ rotate: 20, scale: 1.2 }}
                                transition={{
                                    duration: 0.8,
                                    repeat: Infinity,
                                    repeatType: "mirror",
                                    ease: "easeInOut"
                                }}
                                className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-slate-900 text-white shadow-2xl shadow-slate-200"
                            >
                                <Zap className="h-12 w-12 fill-current" />
                            </motion.div>
                            <div className="overflow-hidden">
                                <motion.span
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="block text-2xl font-black tracking-tighter text-slate-900"
                                >
                                    Tushar<span className="text-yellow-500">AI</span>
                                </motion.span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <div className={isLoading ? "h-screen overflow-hidden" : ""}>
                {children}
            </div>
        </RevealContext.Provider>
    );
}
