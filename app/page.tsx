import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Testimonials } from "@/components/sections/Testimonials";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <Hero />

      <Features />

      {/* About Teaser */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            {/* Placeholder for About Image */}
            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=3174&auto=format&fit=crop')] bg-cover bg-center" />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Your Trusted Local Solar Experts</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Founded on the belief that clean energy should be accessible and affordable, Bharat Solar Planet has helped hundreds of customers transition to solar. Our team brings years of experience in electrical engineering, renewable energy, and sustainable construction.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 font-medium">
                <div className="w-2 h-2 rounded-full bg-primary" />
                Integrity – Honest recommendations and transparent pricing.
              </li>
              <li className="flex items-center gap-2 font-medium">
                <div className="w-2 h-2 rounded-full bg-primary" />
                Quality – Top-tier craftsmanship and industry-leading warranties.
              </li>
              <li className="flex items-center gap-2 font-medium">
                <div className="w-2 h-2 rounded-full bg-primary" />
                Sustainability – A greener future for our communities.
              </li>
            </ul>
            <Button asChild variant="outline" className="mt-4">
              <Link href="/about" className="flex items-center gap-2">
                Learn More About Us <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Solar Solutions</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Whether for your home or business, we have the right energy solution for you.
          </p>
        </div>
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          {/* Residential */}
          <div className="group relative overflow-hidden rounded-2xl shadow-lg aspect-[4/5]">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=3269&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <h3 className="text-2xl font-bold mb-2">Residential Solar</h3>
              <p className="text-gray-200 mb-4">Power your home with clean, reliable energy and save on bills.</p>
              <Link href="/residential" className="inline-flex items-center gap-2 hover:text-primary transition-colors font-medium">
                Explore Residential <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Commercial */}
          <div className="group relative overflow-hidden rounded-2xl shadow-lg aspect-[4/5]">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?q=80&w=3270&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <h3 className="text-2xl font-bold mb-2">Commercial Solar</h3>
              <p className="text-gray-200 mb-4">Reduce operating costs and boost sustainability for your business.</p>
              <Link href="/commercial" className="inline-flex items-center gap-2 hover:text-primary transition-colors font-medium">
                Explore Commercial <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Battery */}
          <div className="group relative overflow-hidden rounded-2xl shadow-lg aspect-[4/5]">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?q=80&w=3271&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <h3 className="text-2xl font-bold mb-2">Battery Storage</h3>
              <p className="text-gray-200 mb-4">Keep your power on during outages with smart energy storage.</p>
              <Link href="/battery" className="inline-flex items-center gap-2 hover:text-primary transition-colors font-medium">
                Explore Storage <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Final CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Start Saving on Day One</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Request a free, no-obligation solar assessment and discover how much you can save on energy costs.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-primary hover:bg-white/90 text-lg px-8 py-6 rounded-full font-bold">
            <Link href="/contact">Get a Free Quote</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
