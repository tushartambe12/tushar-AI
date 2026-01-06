"use client";

import { Zap, Twitter, Github, Linkedin, Instagram } from "lucide-react";
import Link from "next/link";

export function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="border-t border-slate-100 bg-white py-24 px-6 lg:px-12">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-2 gap-12 md:grid-cols-4 lg:grid-cols-5">
                    <div className="col-span-2 lg:col-span-2 space-y-6">
                        <div
                            className="flex items-center gap-2 cursor-pointer group w-fit"
                            onClick={scrollToTop}
                        >
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white transition-transform group-hover:rotate-12 shadow-lg shadow-slate-200/50">
                                <Zap className="h-6 w-6 fill-current" />
                            </div>
                            <span className="text-2xl font-black tracking-tight text-slate-900">
                                Tushar<span className="text-yellow-500">AI</span>
                            </span>
                        </div>
                        <p className="max-w-xs text-lg font-medium text-slate-500 leading-relaxed">
                            The high-performance AI workspace engineered by Tushar. Automate the mundane, focus on the extraordinary.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Github, Linkedin, Instagram].map((Icon, i) => (
                                <Link key={i} href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white transition-all">
                                    <Icon className="h-5 w-5" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Product</h4>
                        <ul className="mt-6 space-y-4">
                            <li><Link href="#features" className="text-lg font-bold text-slate-500 hover:text-slate-900 transition-colors">Features</Link></li>
                            <li><Link href="#solutions" className="text-lg font-bold text-slate-500 hover:text-slate-900 transition-colors">Solutions</Link></li>
                            <li><Link href="#pricing" className="text-lg font-bold text-slate-500 hover:text-slate-900 transition-colors">Pricing</Link></li>
                            <li><Link href="#updates" className="text-lg font-bold text-slate-500 hover:text-slate-900 transition-colors">Changelog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Expertise</h4>
                        <ul className="mt-6 space-y-4">
                            <li><Link href="#" className="text-lg font-bold text-slate-500 hover:text-slate-900 transition-colors">API Docs</Link></li>
                            <li><Link href="#" className="text-lg font-bold text-slate-500 hover:text-slate-900 transition-colors">OSS Library</Link></li>
                            <li><Link href="#" className="text-lg font-bold text-slate-500 hover:text-slate-900 transition-colors">Architecture</Link></li>
                            <li><Link href="#" className="text-lg font-bold text-slate-500 hover:text-slate-900 transition-colors">Case Studies</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Legal</h4>
                        <ul className="mt-6 space-y-4">
                            <li><Link href="#" className="text-lg font-bold text-slate-500 hover:text-slate-900 transition-colors">Privacy</Link></li>
                            <li><Link href="#" className="text-lg font-bold text-slate-500 hover:text-slate-900 transition-colors">Terms</Link></li>
                            <li><Link href="#" className="text-lg font-bold text-slate-500 hover:text-slate-900 transition-colors">Security</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-20 border-t border-slate-100 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-lg font-bold text-slate-400">
                        © {new Date().getFullYear()} Tushar AI Technologies. All rights reserved.
                    </p>
                    <div className="flex gap-8">
                        <Link href="#" className="text-sm font-black uppercase tracking-widest text-slate-900 hover:text-yellow-500">Status: Operational</Link>
                        <Link href="#" className="text-sm font-black uppercase tracking-widest text-slate-900 hover:text-yellow-500">System v5.0.0</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
