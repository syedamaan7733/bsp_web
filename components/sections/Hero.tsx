"use client";

import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/forms/LeadForm";
import Link from "next/link";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 z-10" />
                {/* Placeholder for a real hero image - using a dark gradient for now if no image */}
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=3264&auto=format&fit=crop')] bg-cover bg-center" />
            </div>

            <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-white space-y-6"
                >
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                        Power Your Future With <span className="text-primary">Clean, Affordable</span> Solar Energy
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 max-w-xl">
                        Reduce energy costs, increase property value, and make a positive impact on the planet with Bharat Solar Planet.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg px-8 py-6 rounded-full">
                            <Link href="/contact">Get a Free Quote</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full">
                            <Link href="/about">Learn More</Link>
                        </Button>
                    </div>
                </motion.div>

                {/* Lead Form */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hidden lg:block"
                >
                    <LeadForm className="bg-white/95 backdrop-blur-sm shadow-2xl border-none" />
                </motion.div>
            </div>
        </section>
    );
}
