"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Residential", href: "/residential" },
    { name: "Commercial", href: "/commercial" },
    { name: "Battery Storage", href: "/battery" },
    { name: "Products", href: "/products" },
    { name: "Contact", href: "/contact" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const isTransparent = isHome && !scrolled;

    return (
        <nav
            className={cn(
                "fixed w-full z-50 transition-all duration-300",
                isTransparent
                    ? "bg-transparent py-4 text-white"
                    : "bg-background/80 backdrop-blur-md border-b shadow-sm py-2 text-foreground"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-primary">
                        <Image
                            src="/logo.jpg"
                            alt="Bharat Solar Planet Logo"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className={cn(
                            "font-bold text-lg md:text-xl leading-none tracking-tight",
                            isTransparent ? "text-white" : "text-foreground"
                        )}>
                            BHARAT SOLAR
                        </span>
                        <span className="text-xs md:text-sm font-medium text-primary tracking-widest">
                            PLANET
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors",
                                isTransparent ? "text-white/90 hover:text-white" : "text-foreground/80 hover:text-primary"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full px-6">
                        <Link href="/contact">Get a Quote</Link>
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={cn(
                        "lg:hidden p-2",
                        isTransparent ? "text-white" : "text-foreground"
                    )}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-background border-b overflow-hidden text-foreground"
                    >
                        <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-base font-medium py-2 border-b border-border/50 hover:text-primary transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Button asChild className="w-full mt-2 bg-primary hover:bg-primary/90 text-white">
                                <Link href="/contact" onClick={() => setIsOpen(false)}>
                                    Get a Quote
                                </Link>
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
