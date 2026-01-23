import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <div className="flex-1 container mx-auto px-4 py-12 md:py-20 mt-16 max-w-4xl">
                <h1 className="text-3xl md:text-5xl font-bold mb-8 text-primary">Privacy Policy</h1>

                <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
                    <section>
                        <p className="lead">
                            At Bharat Solar Planet, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, disclose, and safeguard your data when you visit our website or use our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-foreground">1. Information We Collect</h2>
                        <p className="text-muted-foreground mb-4">
                            We may collect personal information that you voluntarily provide to us when you:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Request a quote or consultation for solar installation.</li>
                            <li>Contact us via phone, email, or our website contact forms.</li>
                            <li>Subscribe to our newsletter or updates.</li>
                        </ul>
                        <p className="text-muted-foreground mt-4">
                            The types of information we may collect include your name, email address, phone number, property address, and details about your energy usage relevant to providing solar solutions.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-foreground">2. How We Use Your Information</h2>
                        <p className="text-muted-foreground mb-4">
                            We use the information we collect for the following purposes:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>To provide, operate, and maintain our solar services.</li>
                            <li>To communicate with you, including responding to your inquiries and providing customer support.</li>
                            <li>To send you updates, promotional materials, and other information related to our services (you can opt-out at any time).</li>
                            <li>To improve our website and services based on user feedback and usage patterns.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-foreground">3. Information Sharing and Disclosure</h2>
                        <p className="text-muted-foreground">
                            We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners, trusted affiliates, and advertisers for the purposes outlined above.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-foreground">4. Data Security</h2>
                        <p className="text-muted-foreground">
                            We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information, username, password, transaction information, and data stored on our Site.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-foreground">5. Changes to This Privacy Policy</h2>
                        <p className="text-muted-foreground">
                            Bharat Solar Planet has the discretion to update this privacy policy at any time. When we do, we will revise the updated date at the bottom of this page. We encourage Users to frequently check this page for any changes to stay informed about how we are helping to protect the personal information we collect.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-foreground">6. Contact Us</h2>
                        <p className="text-muted-foreground">
                            If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact us at:
                        </p>
                        <address className="not-italic mt-4 text-muted-foreground border-l-4 border-primary pl-4">
                            <strong>Bharat Solar Planet</strong><br />
                            Head Office: Futiya, Chandauli, Varanasi, UP<br />
                            Email: rksrivastava2909@gmail.com<br />
                            Phone: +91 8303276707
                        </address>
                    </section>

                    <div className="pt-8 text-sm text-muted-foreground">
                        <p>Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
