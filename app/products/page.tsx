import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Check } from "lucide-react";

const products = {
    ongrid: [
        {
            name: "Mono Crystalline Panel",
            description: "High efficiency panels perfect for residential rooftops.",
            features: ["High efficiency", "Space saving", "Long lifespan"],
            image: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=3174&auto=format&fit=crop"
        },
        {
            name: "Topcon Panel",
            description: "Next-generation technology for superior performance in low light.",
            features: ["Better low-light performance", "Lower degradation", "Higher bifaciality"],
            image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6f?q=80&w=3174&auto=format&fit=crop"
        },
        {
            name: "Bifacial Panel",
            description: "Generates power from both sides, maximizing energy yield.",
            features: ["Dual-sided generation", "Higher yield", "Durability"],
            image: "https://images.unsplash.com/photo-1624397640148-949b1732bb0a?q=80&w=3174&auto=format&fit=crop"
        }
    ],
    offgrid: [
        {
            name: "Mono Crystalline Off-Grid Kit",
            description: "Complete kit with inverter and batteries for total independence.",
            features: ["Grid independence", "Includes battery bank", "Easy installation"],
            image: "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?q=80&w=3270&auto=format&fit=crop"
        },
        {
            name: "Topcon Off-Grid System",
            description: "Premium off-grid solution with high-efficiency Topcon panels.",
            features: ["Maximum power output", "Advanced battery management", "Remote monitoring"],
            image: "https://images.unsplash.com/photo-1508514177221-188b1cf2f24f?q=80&w=3270&auto=format&fit=crop"
        },
        {
            name: "Bifacial Off-Grid Setup",
            description: "Capture reflected light for more power in remote locations.",
            features: ["High yield in snow/sand", "Robust structure", "Scalable battery storage"],
            image: "https://images.unsplash.com/photo-1548613053-220e75371624?q=80&w=3176&auto=format&fit=crop"
        }
    ],
    hybrid: [
        {
            name: "Mono Crystalline Hybrid",
            description: "Best of both worlds - grid connected with battery backup.",
            features: ["Grid interaction", "Battery backup", "Smart switching"],
            image: "https://images.unsplash.com/photo-1594818379496-da1e345b0ded?q=80&w=3262&auto=format&fit=crop"
        },
        {
            name: "Topcon Hybrid System",
            description: "Advanced hybrid system for maximum savings and security.",
            features: ["Peak shaving", "Time-of-use optimization", "High efficiency"],
            image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?q=80&w=3174&auto=format&fit=crop"
        },
        {
            name: "Bifacial Hybrid Solution",
            description: "Maximize generation and storage with bifacial technology.",
            features: ["Highest energy density", "Premium inverter", "Long-term warranty"],
            image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=3264&auto=format&fit=crop"
        }
    ]
};

export default function ProductsPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <section className="pt-32 pb-12 bg-secondary/30">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Top-tier solar panels and systems for every need.
                    </p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4">
                    <Tabs defaultValue="ongrid" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto mb-12">
                            <TabsTrigger value="ongrid">On-Grid Systems</TabsTrigger>
                            <TabsTrigger value="offgrid">Off-Grid Systems</TabsTrigger>
                            <TabsTrigger value="hybrid">Hybrid Models</TabsTrigger>
                        </TabsList>

                        {Object.entries(products).map(([category, items]) => (
                            <TabsContent key={category} value={category} className="space-y-8">
                                <div className="grid md:grid-cols-3 gap-8">
                                    {items.map((product, index) => (
                                        <Card key={index} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
                                            <div className="relative h-48 w-full">
                                                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${product.image})` }} />
                                            </div>
                                            <CardHeader>
                                                <CardTitle>{product.name}</CardTitle>
                                                <CardDescription>{product.description}</CardDescription>
                                            </CardHeader>
                                            <CardContent className="flex-grow">
                                                <ul className="space-y-2">
                                                    {product.features.map((feature, i) => (
                                                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                                            <Check size={16} className="text-primary" />
                                                            {feature}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </CardContent>
                                            <CardFooter>
                                                <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white">
                                                    <Link href="/contact">Get Quote</Link>
                                                </Button>
                                            </CardFooter>
                                        </Card>
                                    ))}
                                </div>
                                <div className="bg-secondary/20 p-6 rounded-xl text-center">
                                    <p className="text-muted-foreground mb-4">
                                        All {category === 'ongrid' ? 'On-Grid' : category === 'offgrid' ? 'Off-Grid' : 'Hybrid'} systems come with inverter and mounting structure included.
                                    </p>
                                </div>
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>
            </section>

            <Footer />
        </main>
    );
}
