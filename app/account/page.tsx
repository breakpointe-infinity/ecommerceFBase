"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/hooks/use-auth";
import { 
  Package, 
  Settings, 
  LogOut, 
  Clock, 
  ChevronRight, 
  ExternalLink,
  CreditCard,
  MapPin,
  Plus,
  Trash2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";

const MOCK_ORDERS = [
  { id: "CT-99482-X", date: "2026-04-01", status: "Delivered", total: 425.50, items: 3 },
  { id: "CT-98120-A", date: "2026-03-15", status: "Delivered", total: 1250.00, items: 12 },
  { id: "CT-97554-B", date: "2026-02-28", status: "Delivered", total: 89.99, items: 1 }
];

const MOCK_CARDS = [
  { id: "card_1", brand: "Visa", last4: "4242", expMonth: 12, expYear: 2028, isDefault: true },
  { id: "card_2", brand: "Mastercard", last4: "5555", expMonth: 8, expYear: 2027, isDefault: false }
];

export default function AccountPage() {
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Orders");
  const [isAddingCard, setIsAddingCard] = useState(false);

  if (!isAuthenticated) {
    if (typeof window !== 'undefined') router.push("/login");
    return null;
  }

  const renderOrders = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="h2">Order History</h1>
        <div className="flex items-center gap-2 text-xs font-bold text-text-subtle uppercase tracking-widest">
          <Clock className="w-4 h-4" />
          Last 6 Months
        </div>
      </div>

      <div className="space-y-4">
        {MOCK_ORDERS.map((order) => (
          <div key={order.id} className="lab-card flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-lg bg-surface-alt border border-border flex items-center justify-center text-text-subtle">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-text-primary">{order.id}</span>
                  <span className="px-2 py-0.5 bg-success/10 text-success text-[10px] font-bold rounded uppercase tracking-wider border border-success/20">
                    {order.status}
                  </span>
                </div>
                <div className="text-xs text-text-subtle">
                  Placed on {new Date(order.date).toLocaleDateString()} • {order.items} items
                </div>
              </div>
            </div>
            <div className="flex items-center gap-8 w-full sm:w-auto justify-between sm:justify-end">
              <div className="text-right">
                <div className="text-xs text-text-subtle mb-1">Total Amount</div>
                <div className="font-bold text-text-primary">${order.total.toFixed(2)}</div>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                Details
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Support CTA */}
      <div className="p-8 bg-surface-alt border border-border rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-md text-center md:text-left">
          <h3 className="h3 mb-2">Need Help with an Order?</h3>
          <p className="body-small">Our technical support team is available Mon-Fri to assist with RMA requests or shipping inquiries.</p>
        </div>
        <Button asChild variant="outline" className="gap-2">
          <Link href="/contact">
            Contact Support
            <ExternalLink className="w-4 h-4" />
          </Link>
        </Button>
      </div>
    </div>
  );

  const renderPayments = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="h2">Payment Methods</h1>
        {!isAddingCard && (
          <Button onClick={() => setIsAddingCard(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Add New Card
          </Button>
        )}
      </div>

      {isAddingCard ? (
        <div className="lab-card space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <h3 className="h3">Add New Payment Method</h3>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Cardholder Name</label>
              <input type="text" className="lab-input w-full" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Card Number</label>
              <input type="text" className="lab-input w-full" placeholder="0000 0000 0000 0000" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">Expiry Date</label>
                <input type="text" className="lab-input w-full" placeholder="MM/YY" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">CVC</label>
                <input type="text" className="lab-input w-full" placeholder="123" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 pt-4">
            <Button onClick={() => setIsAddingCard(false)} className="w-full">Save Payment Method</Button>
            <Button variant="outline" onClick={() => setIsAddingCard(false)} className="w-full">Cancel</Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {MOCK_CARDS.map((card) => (
            <div key={card.id} className="lab-card flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-lg bg-surface-alt border border-border flex items-center justify-center text-text-subtle">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-text-primary">{card.brand} ending in {card.last4}</span>
                    {card.isDefault && (
                      <span className="px-2 py-0.5 bg-accent/10 text-accent text-[10px] font-bold rounded uppercase tracking-wider border border-accent/20">
                        Default
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-text-subtle">
                    Expires {card.expMonth.toString().padStart(2, '0')}/{card.expYear}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                {!card.isDefault && (
                  <Button variant="outline" size="sm">
                    Make Default
                  </Button>
                )}
                <Button variant="outline" size="icon" className="text-danger hover:text-danger hover:bg-danger/10">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 bg-bg">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12">
            {/* Sidebar */}
            <aside className="w-full md:w-64 space-y-2">
              <div className="p-6 bg-surface border border-border rounded-xl mb-6">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white font-bold text-xl mb-4">
                  {user?.name?.[0].toUpperCase()}
                </div>
                <h2 className="font-bold text-text-primary truncate">{user?.name}</h2>
                <p className="text-xs text-text-subtle truncate">{user?.company}</p>
              </div>

              <nav className="space-y-1">
                {[
                  { icon: Package, label: "Orders" },
                  { icon: MapPin, label: "Addresses" },
                  { icon: CreditCard, label: "Payments" },
                  { icon: Settings, label: "Settings" }
                ].map((item) => (
                  <button 
                    key={item.label}
                    onClick={() => setActiveTab(item.label)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === item.label ? 'bg-accent text-white' : 'text-text-muted hover:bg-surface-alt hover:text-text-primary'}`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
                <button 
                  onClick={() => { logout(); router.push("/"); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold text-danger hover:bg-danger/10 transition-colors mt-8"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </nav>
            </aside>

            {/* Content */}
            <div className="flex-1">
              {activeTab === "Orders" && renderOrders()}
              {activeTab === "Payments" && renderPayments()}
              {activeTab === "Addresses" && (
                <div className="space-y-8">
                  <h1 className="h2">Addresses</h1>
                  <p className="text-text-muted">Address management coming soon.</p>
                </div>
              )}
              {activeTab === "Settings" && (
                <div className="space-y-8">
                  <h1 className="h2">Settings</h1>
                  <p className="text-text-muted">Account settings coming soon.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
