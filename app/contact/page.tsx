"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, you'd send this to an API
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-24 bg-bg">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Info */}
              <div>
                <h1 className="h1 mb-6">Get in Touch</h1>
                <p className="body-large mb-12 text-text-muted">
                  Have a question about a specific SKU or bulk pricing? Our technical support team is ready to assist.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent-soft border border-accent-border flex items-center justify-center text-accent shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-text-primary mb-1">Email</h3>
                      <p className="body-base">orders@irepaircelltech.com</p>
                      <p className="body-small">Technical Support: tech@irepaircelltech.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent-soft border border-accent-border flex items-center justify-center text-accent shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-text-primary mb-1">Phone</h3>
                      <p className="body-base">(713) 555-0182</p>
                      <p className="body-small">Mon – Fri, 8 am – 6 pm CST</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent-soft border border-accent-border flex items-center justify-center text-accent shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-text-primary mb-1">Headquarters</h3>
                      <p className="body-base">4812 Westheimer Rd, Suite 300</p>
                      <p className="body-base">Houston, TX 77056</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-6 bg-surface-alt rounded-xl border border-border">
                  <div className="flex items-center gap-3 mb-4">
                    <MessageSquare className="w-5 h-5 text-accent" />
                    <h3 className="font-bold text-text-primary">Bulk Quote?</h3>
                  </div>
                  <p className="body-small">
                    Ordering more than 50 units of a single SKU? Contact our wholesale department directly for special volume pricing.
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lab-card">
                {isSubmitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-success/10 border border-success/20 flex items-center justify-center text-success mb-6">
                      <Send className="w-8 h-8" />
                    </div>
                    <h2 className="h2 mb-4">Message Sent</h2>
                    <p className="body-base text-text-muted mb-8">
                      Thank you for reaching out. A technician will review your inquiry and respond within 2 business hours.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-text-subtle">Full Name</label>
                        <input required type="text" className="lab-input w-full" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-text-subtle">Email Address</label>
                        <input required type="email" className="lab-input w-full" placeholder="john@shop.com" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-text-subtle">Subject</label>
                      <select className="lab-input w-full">
                        <option>General Inquiry</option>
                        <option>Wholesale/Bulk Pricing</option>
                        <option>Technical Support</option>
                        <option>Order Status</option>
                        <option>RMA/Returns</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-text-subtle">Message</label>
                      <textarea required className="lab-input w-full min-h-[150px] resize-none" placeholder="How can we help your bench today?"></textarea>
                    </div>
                    <Button type="submit" className="w-full h-12 font-bold">
                      Send Message
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
