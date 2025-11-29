import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            {/* Page Header */}
            <section className="pt-32 pb-12 bg-secondary/30">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Your Trusted Local Solar Experts dedicated to a cleaner, brighter future.
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-16">
                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold">Our Story</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Founded on the belief that clean energy should be accessible and affordable, Bharat Solar Planet has helped hundreds of customers transition to solar. Our team brings years of experience in electrical engineering, renewable energy, and sustainable construction.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            We are more than just a solar company; we are your partners in energy independence. From the initial consultation to the final installation and beyond, we are committed to providing exceptional service and top-quality solutions.
                        </p>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-lg">
                        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1605980413988-9ff24c537935?q=80&w=3174&auto=format&fit=crop')] bg-cover bg-center" />
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-16 bg-secondary/20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Integrity", desc: "Honest recommendations and transparent pricing." },
                            { title: "Quality", desc: "Top-tier craftsmanship and industry-leading warranties." },
                            { title: "Sustainability", desc: "A greener future for our communities." },
                            { title: "Innovation", desc: "Smart solutions that keep you ahead of rising energy costs." },
                        ].map((value, i) => (
                            <Card key={i} className="border-none shadow-sm">
                                <CardContent className="pt-6">
                                    <div className="mb-4 text-primary">
                                        <CheckCircle2 size={32} />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                                    <p className="text-muted-foreground">{value.desc}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
