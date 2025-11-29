import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
    {
        quote: "Our electric bill dropped by 80% in the first month. The entire process was smooth and professional.",
        author: "Ragini Mishra",
        role: "Homeowner",
    },
    {
        quote: "A fantastic investment. Their team handled everything from incentives to installation.",
        author: "Saurav Singh",
        role: "Business Owner",
    },
    {
        quote: "Highly recommended! The team is knowledgeable and the installation was quick and clean.",
        author: "Amit Patel",
        role: "Homeowner",
    },
];

export function Testimonials() {
    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
                    <p className="text-muted-foreground text-lg">
                        Join hundreds of satisfied customers who have switched to clean energy.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="bg-secondary/20 border-none">
                            <CardContent className="pt-8">
                                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                                <p className="text-lg italic mb-6 text-foreground/80">
                                    "{testimonial.quote}"
                                </p>
                                <div>
                                    <p className="font-bold text-primary">{testimonial.author}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
