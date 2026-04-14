"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

export function FitmentChecker() {
  const [modelInput, setModelInput] = useState("");
  const [isValidated, setIsValidated] = useState<boolean | null>(null);

  const handleValidate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase();
    setModelInput(val);
    if (val === "A3257") {
      setIsValidated(true);
    } else if (val.length >= 5) {
      setIsValidated(false);
    } else {
      setIsValidated(null);
    }
  };

  return (
    <div className="lab-card shadow-lg relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent/50 to-transparent"></div>
      <label className="block text-[10px] font-mono text-text-subtle uppercase tracking-[0.2em] mb-3">
        Verify your Model Number
      </label>
      <div className="relative">
        <input 
          type="text" 
          value={modelInput}
          onChange={handleValidate}
          placeholder="e.g., A3257" 
          className={`lab-input w-full font-mono placeholder:text-text-subtle ${isValidated === true ? 'border-success/50 focus:border-success' : isValidated === false ? 'border-danger/50 focus:border-danger' : ''}`}
        />
        {isValidated === true && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-success flex items-center gap-1 bg-surface pl-2">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        )}
      </div>
      
      {/* Validation Feedback */}
      <div className="mt-3 h-6">
        {isValidated === true && (
          <p className="text-xs text-success font-bold flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Confirmed Fit: iPhone 17 Pro Max
          </p>
        )}
        {isValidated === false && (
          <p className="text-xs text-danger font-bold flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1">
            <XCircle className="w-3.5 h-3.5" />
            Model not found. Try A3257.
          </p>
        )}
      </div>
    </div>
  );
}
