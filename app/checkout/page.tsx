"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/hooks/use-cart";
import { useState } from "react";
import { ShieldCheck, Lock, CreditCard, Truck, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Step = "shipping" | "payment" | "processing" | "success" | "error";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<Step>("shipping");
  const router = useRouter();

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("processing");
    
    // Mock processing delay
    setTimeout(() => {
      // 90% success rate for mock
      if (Math.random() > 0.1) {
        setStep("success");
        clearCart();
      } else {
        setStep("error");
      }
    }, 2000);
  };

  if (step === "success") {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-success/10 border border-success/20 flex items-center justify-center text-success mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="h1 mb-4">Order Confirmed</h1>
          <p className="body-large text-text-muted mb-2">Order #CT-99482-X</p>
          <p className="body-base text-text-muted mb-8 max-w-md">
            Your parts are being pulled from the Houston warehouse. You&apos;ll receive a tracking number via email within 2 hours.
          </p>
          <div className="flex gap-4">
            <Button asChild variant="outline">
              <Link href="/account/orders">View Order History</Link>
            </Button>
            <Button asChild>
              <Link href="/home">Back to Home</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (step === "error") {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-danger/10 border border-danger/20 flex items-center justify-center text-danger mb-6">
            <AlertCircle className="w-10 h-10" />
          </div>
          <h1 className="h2 mb-4">Payment Declined</h1>
          <p className="body-base text-text-muted mb-8 max-w-md">
            The transaction could not be processed. Please check your billing details or try a different payment method.
          </p>
          <Button onClick={() => setStep("payment")}>
            Try Again
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  if (step === "processing") {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mb-8"></div>
          <h1 className="h2 mb-4">Securing Your Parts...</h1>
          <p className="body-base text-text-muted">Verifying inventory and processing payment.</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 bg-bg">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex items-center gap-4 mb-12 overflow-x-auto pb-4">
            <div className={`flex items-center gap-2 shrink-0 ${step === 'shipping' ? 'text-accent' : 'text-text-subtle'}`}>
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold ${step === 'shipping' ? 'border-accent bg-accent/10' : 'border-border'}`}>1</div>
              <span className="text-sm font-bold uppercase tracking-widest">Shipping</span>
            </div>
            <div className="w-12 h-px bg-border shrink-0"></div>
            <div className={`flex items-center gap-2 shrink-0 ${step === 'payment' ? 'text-accent' : 'text-text-subtle'}`}>
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold ${step === 'payment' ? 'border-accent bg-accent/10' : 'border-border'}`}>2</div>
              <span className="text-sm font-bold uppercase tracking-widest">Payment</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form Area */}
            <div className="lg:col-span-2">
              {step === "shipping" && (
                <form onSubmit={handleShippingSubmit} className="space-y-8">
                  <div className="lab-card">
                    <h2 className="h3 mb-6 flex items-center gap-2">
                      <Truck className="w-5 h-5 text-accent" />
                      Shipping Address
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">First Name</label>
                        <input required type="text" className="lab-input w-full" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">Last Name</label>
                        <input required type="text" className="lab-input w-full" />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">Company (Optional)</label>
                        <input type="text" className="lab-input w-full" />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">Street Address</label>
                        <input required type="text" className="lab-input w-full" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">City</label>
                        <input required type="text" className="lab-input w-full" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">State</label>
                          <input required type="text" className="lab-input w-full" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">ZIP</label>
                          <input required type="text" className="lab-input w-full" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lab-card">
                    <h2 className="h3 mb-6">Shipping Method</h2>
                    <div className="space-y-4">
                      {[
                        { id: 'ground', name: 'UPS Ground', price: 12.50, time: '3-5 Business Days' },
                        { id: 'express', name: 'FedEx 2-Day', price: 24.99, time: '2 Business Days' },
                        { id: 'overnight', name: 'UPS Next Day Air', price: 45.00, time: 'Next Business Day' }
                      ].map((method) => (
                        <label key={method.id} className="flex items-center justify-between p-4 bg-surface-alt border border-border rounded-lg cursor-pointer hover:border-accent transition-colors">
                          <div className="flex items-center gap-4">
                            <input type="radio" name="shipping" defaultChecked={method.id === 'ground'} className="accent-accent" />
                            <div>
                              <div className="font-bold text-text-primary">{method.name}</div>
                              <div className="text-xs text-text-subtle">{method.time}</div>
                            </div>
                          </div>
                          <div className="font-bold">${method.price.toFixed(2)}</div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <Button type="submit" className="w-full h-12 font-bold">
                    Continue to Payment
                  </Button>
                </form>
              )}

              {step === "payment" && (
                <form onSubmit={handlePaymentSubmit} className="space-y-8">
                  <div className="lab-card">
                    <h2 className="h3 mb-6 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-accent" />
                      Payment Details
                    </h2>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">Card Number</label>
                        <div className="relative">
                          <input required type="text" className="lab-input w-full pl-12" placeholder="0000 0000 0000 0000" />
                          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-subtle" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">Expiry Date</label>
                          <input required type="text" className="lab-input w-full" placeholder="MM / YY" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">CVC</label>
                          <input required type="text" className="lab-input w-full" placeholder="123" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-subtle">Cardholder Name</label>
                        <input required type="text" className="lab-input w-full" placeholder="John Doe" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-surface-alt border border-border rounded-xl flex items-start gap-4">
                    <Lock className="w-5 h-5 text-success shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-text-primary text-sm">Secure Transaction</h4>
                      <p className="body-small">Your payment information is encrypted and processed securely. We never store your full card details.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={() => setStep("shipping")} className="flex-1 h-12">
                      Back
                    </Button>
                    <Button type="submit" className="flex-[2] h-12 font-bold">
                      Complete Order (${(subtotal / 100).toFixed(2)})
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="space-y-6">
              <div className="lab-card">
                <h2 className="h3 mb-6">In Your Cart</h2>
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <div className="w-12 h-12 bg-surface-alt rounded border border-border overflow-hidden shrink-0">
                        <img src={item.image || "https://picsum.photos/seed/part/100"} alt={item.name} className="w-full h-full object-cover grayscale" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-text-primary truncate">{item.name}</div>
                        <div className="text-[10px] text-text-subtle">Qty: {item.quantity}</div>
                      </div>
                      <div className="text-xs font-bold">${((item.price * item.quantity) / 100).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 pt-6 border-t border-border">
                  <div className="flex justify-between text-xs">
                    <span className="text-text-subtle">Subtotal</span>
                    <span className="font-bold text-text-primary">${(subtotal / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-subtle">Shipping</span>
                    <span className="font-bold text-text-primary">$12.50</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-text-primary pt-3">
                    <span>Total</span>
                    <span>${((subtotal + 1250) / 100).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-text-subtle justify-center">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">CellTech Pro Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
