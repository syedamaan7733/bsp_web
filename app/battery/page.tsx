import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { BatteryCharging, Zap, Shield, BarChart3 } from "lucide-react";
import Link from "next/link";

export default function BatteryPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-secondary/30">
                <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                            Power When You <span className="text-primary">Need It Most</span>
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Keep your home or business running—even during outages—with cutting-edge energy storage systems.
                        </p>
                        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
                            <Link href="/contact">Get Storage Quote</Link>
                        </Button>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?q=80&w=3271&auto=format&fit=crop')] bg-cover bg-center" />
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Why Add Battery Storage?</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Shield, title: "Backup Power", desc: "During grid failures" },
                            { icon: Zap, title: "Maximize Usage", desc: "Store excess solar energy" },
                            { icon: BatteryCharging, title: "Independence", desc: "Lower reliance on utility" },
                            { icon: BarChart3, title: "Smart Management", desc: "Optimize energy consumption" },
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center text-center p-8 bg-background border rounded-xl hover:shadow-lg transition-shadow">
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                                    <item.icon size={32} />
                                </div>
                                <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
