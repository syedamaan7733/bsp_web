import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Building2, Factory, School, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function CommercialPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-secondary/30">
                <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                            Reduce Operating Costs & <span className="text-primary">Boost Sustainability</span>
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            We help businesses lower energy expenses and meet sustainability goals with scalable, efficient solar solutions.
                        </p>
                        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
                            <Link href="/contact">Request Consultation</Link>
                        </Button>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?q=80&w=3270&auto=format&fit=crop')] bg-cover bg-center" />
                    </div>
                </div>
            </section>

            {/* Industries */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Industries We Serve</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: ShoppingBag, title: "Retail & Office" },
                            { icon: Factory, title: "Manufacturing" },
                            { icon: Building2, title: "Agriculture" }, // Using Building2 as placeholder for farm/agri if needed, or just generic
                            { icon: School, title: "Schools & Nonprofits" },
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center text-center p-8 bg-background border rounded-xl hover:border-primary/50 transition-colors">
                                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-6 text-primary">
                                    <item.icon size={32} />
                                </div>
                                <h3 className="font-bold text-xl">{item.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Include */}
            <section className="py-20 bg-primary text-primary-foreground">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Commercial Services Include</h2>
                            <ul className="space-y-4">
                                {[
                                    "System design & engineering",
                                    "Structural analysis",
                                    "Performance monitoring",
                                    "Maintenance & support",
                                    "Assistance with rebates, grants & tax incentives"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-lg">
                                        <div className="w-2 h-2 rounded-full bg-white" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="relative h-[300px] rounded-2xl overflow-hidden shadow-lg border-4 border-white/20">
                            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=3174&auto=format&fit=crop')] bg-cover bg-center" />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
