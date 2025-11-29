import { ShieldCheck, Zap, Award, HeartHandshake } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
    {
        title: "Custom-Engineered Solutions",
        description: "Every system is designed for maximum efficiency and long-term reliability tailored to your specific needs.",
        icon: Zap,
    },
    {
        title: "Certified Professionals",
        description: "Our installation team is fully licensed, insured, and trained to industry-leading standards.",
        icon: ShieldCheck,
    },
    {
        title: "Premium-Quality Equipment",
        description: "We partner with top solar manufacturers to deliver dependable performance for 25+ years.",
        icon: Award,
    },
    {
        title: "Exceptional Customer Care",
        description: "We take time to explain your options, answer your questions, and guide you through every step.",
        icon: HeartHandshake,
    },
];

export function Features() {
    return (
        <section className="py-20 bg-secondary/30">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Go Solar With Us?</h2>
                    <p className="text-muted-foreground text-lg">
                        We provide end-to-end solar solutions with a focus on quality, integrity, and customer satisfaction.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow duration-300">
                            <CardHeader className="pb-2">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                                    <feature.icon size={24} />
                                </div>
                                <CardTitle className="text-xl">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">
                                    {feature.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
