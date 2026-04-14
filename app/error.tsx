"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Send, CheckCircle2 } from "lucide-react";
import { submitErrorReport } from "@/app/actions/inventory";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoading } = useAuth();
  
  const [userMessage, setUserMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application error:", error);
  }, [error]);

  // If we are still loading auth state, show a simple loader
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // If user is admin, provide a quick way to go to the admin dashboard
  if (user?.role === "admin") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-bg text-center">
        <AlertTriangle className="w-16 h-16 text-danger mb-6" />
        <h1 className="h2 mb-4">Admin Error Detected</h1>
        <p className="text-text-subtle mb-8 max-w-md">
          An error occurred on route: <code className="bg-surface-alt px-2 py-1 rounded">{pathname}</code>
        </p>
        <div className="bg-surface border border-border rounded-lg p-4 mb-8 max-w-2xl w-full text-left overflow-auto">
          <pre className="text-sm text-danger whitespace-pre-wrap font-mono">
            {error.message || "Unknown error"}
          </pre>
        </div>
        <div className="flex gap-4">
          <Button onClick={() => reset()} variant="outline">Try Again</Button>
          <Button onClick={() => router.push("/admin")}>Go to Admin Dashboard</Button>
        </div>
      </div>
    );
  }

  // For guests and regular users, show the contact form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await submitErrorReport({
        userEmail: user?.email || "Guest",
        route: pathname || "Unknown",
        errorMessage: error.message || "Unknown error",
        userMessage: userMessage
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Failed to submit error report", err);
      alert("Failed to send report. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentDate = new Date().toLocaleString();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-bg">
      <div className="max-w-md w-full bg-surface border border-border rounded-xl p-8 shadow-lg">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-danger/10 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-danger" />
          </div>
        </div>
        
        <h1 className="h3 text-center mb-2">Something went wrong!</h1>
        <p className="text-text-subtle text-center mb-8">
          We apologize for the inconvenience. Please send us a quick report so our site admin can fix this issue.
        </p>

        {submitted ? (
          <div className="text-center py-8">
            <CheckCircle2 className="w-16 h-16 text-success mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Report Sent!</h2>
            <p className="text-text-subtle mb-6">Thank you for helping us improve.</p>
            <Button onClick={() => router.push("/")} className="w-full">
              Return to Home
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-text-subtle uppercase tracking-wider">Date & Time</label>
              <div className="px-3 py-2 bg-surface-alt border border-border rounded-md text-sm text-text-muted">
                {currentDate}
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-text-subtle uppercase tracking-wider">Error Location</label>
              <div className="px-3 py-2 bg-surface-alt border border-border rounded-md text-sm text-text-muted font-mono truncate">
                {pathname || "Unknown Route"}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-text-subtle uppercase tracking-wider">What happened? (Optional)</label>
              <textarea 
                className="lab-input w-full min-h-[100px] resize-y"
                placeholder="E.g., I clicked the checkout button and the page crashed..."
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
              />
            </div>

            <div className="pt-4 flex gap-3">
              <Button type="button" variant="outline" className="flex-1" onClick={() => reset()}>
                Try Again
              </Button>
              <Button type="submit" className="flex-1 gap-2" disabled={isSubmitting}>
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Send className="w-4 h-4" />
                )}
                Send Report
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
