"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export function LeadForm({ className }: { className?: string }) {
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);

        const formData = new FormData(event.currentTarget);
        const name = formData.get("name") as string;
        const contact = formData.get("phone") as string;
        const address = formData.get("address") as string;
        const monthlyBill = parseFloat(formData.get("bill") as string);

        try {
            const response = await fetch("https://api.bharatsolarplanet.com/api/v1/leads/website", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    contact,
                    address,
                    monthlyBill,
                }),
            });
            // gri
            if (!response.ok) {
                throw new Error("Failed to submit lead");
            }

            setIsLoading(false);
            setIsSubmitted(true);
        } catch (error) {
            console.error("Error submitting lead:", error);
            setIsLoading(false);
            // You might want to show an error message to the user here
        }
    }

    if (isSubmitted) {
        return (
            <Card className={className}>
                <CardHeader>
                    <CardTitle className="text-center text-primary">Thank You!</CardTitle>
                    <CardDescription className="text-center">
                        We have received your request. Our solar expert will contact you shortly to schedule your free consultation.
                    </CardDescription>
                </CardHeader>
                <CardFooter className="flex justify-center">
                    <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                        Submit Another Request
                    </Button>
                </CardFooter>
            </Card>
        );
    }

    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>Get Your Free Solar Quote</CardTitle>
                <CardDescription>
                    Fill out the form below to see how much you can save with solar.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" name="name" placeholder="John Doe" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <Textarea id="address" name="address" placeholder="Your street address, city, state" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="bill">Average Monthly Electricity Bill (₹)</Label>
                        <Input id="bill" name="bill" type="number" placeholder="e.g. 2500" required />
                    </div>
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white" disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            "Request Free Quote"
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
