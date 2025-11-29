import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

export default function ResidentialPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-secondary/30">
                <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                            Power Your Home With <span className="text-primary">Clean, Reliable Energy</span>
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Our residential solar systems are engineered to deliver long-term value and energy independence.
                        </p>
                        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
                            <Link href="/contact">Get a Free Quote</Link>
                        </Button>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=3269&auto=format&fit=crop')] bg-cover bg-center" />
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Benefits of Going Solar</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            "Lower monthly utility bills",
                            "Increase your home’s value",
                            "Protection from rising electricity rates",
                            "Reduce your carbon footprint"
                        ].map((benefit, i) => (
                            <div key={i} className="flex flex-col items-center text-center p-6 bg-background border rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                                    <Check size={24} />
                                </div>
                                <p className="font-medium text-lg">{benefit}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What We Offer */}
            <section className="py-20 bg-secondary/20">
                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-lg order-2 md:order-1">
                        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1624397640148-949b1732bb0a?q=80&w=3174&auto=format&fit=crop')] bg-cover bg-center" />
                    </div>
                    <div className="space-y-6 order-1 md:order-2">
                        <h2 className="text-3xl font-bold">What We Offer</h2>
                        <ul className="space-y-4">
                            {[
                                "Custom roof- or ground-mounted systems",
                                "Battery storage & backup power options",
                                "Flexible financing & $0-down options",
                                "25-year performance warranty",
                                "Real-time monitoring app"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                                        <Check size={14} />
                                    </div>
                                    <span className="text-lg">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
