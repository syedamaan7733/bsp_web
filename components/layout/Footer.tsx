import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-secondary/30 border-t border-border mt-auto">
            <div className="container mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div className="flex flex-col">
                            <span className="font-bold text-xl leading-none tracking-tight text-foreground">
                                BHARAT SOLAR
                            </span>
                            <span className="text-sm font-medium text-primary tracking-widest">
                                PLANET
                            </span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            Powering your future with clean, affordable solar energy. We are dedicated to helping homes and businesses transition to sustainable power.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Facebook size={20} />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Instagram size={20} />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Twitter size={20} />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Linkedin size={20} />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Our Solutions</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/residential" className="text-muted-foreground hover:text-primary transition-colors">
                                    Residential Solar
                                </Link>
                            </li>
                            <li>
                                <Link href="/commercial" className="text-muted-foreground hover:text-primary transition-colors">
                                    Commercial Solar
                                </Link>
                            </li>
                            <li>
                                <Link href="/battery" className="text-muted-foreground hover:text-primary transition-colors">
                                    Battery Storage
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                                    On-Grid Systems
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                                    Off-Grid Systems
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Contact Us</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                <span className="text-muted-foreground">
                                    Branch Office: Sandaha Chauraha, Bariyasanpur, Near Mahadev PG College, Varanasi, UP
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                <span className="text-muted-foreground">
                                    Head Office: Futiya, Chandauli, Varanasi, UP
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <span className="text-muted-foreground">
                                    +91 8303276707, +91 9696676767
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <span className="text-muted-foreground">
                                    rksrivastava2909@gmail.com
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Bharat Solar Planet. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
