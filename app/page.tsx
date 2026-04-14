"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import Link from "next/link";
import { LogIn, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

function WireframePhone() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      group.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={group} dispose={null}>
        {/* Main Body */}
        <mesh>
          <boxGeometry args={[2.5, 5, 0.2]} />
          <meshBasicMaterial color="#D97706" wireframe={true} transparent opacity={0.3} />
        </mesh>
        
        {/* Screen */}
        <mesh position={[0, 0, 0.11]}>
          <boxGeometry args={[2.3, 4.8, 0.01]} />
          <meshBasicMaterial color="#D97706" wireframe={true} transparent opacity={0.15} />
        </mesh>

        {/* Camera Island */}
        <mesh position={[0.6, 2.1, -0.11]}>
          <boxGeometry args={[0.8, 0.8, 0.05]} />
          <meshBasicMaterial color="#D97706" wireframe={true} transparent opacity={0.4} />
        </mesh>

        {/* Internal Battery/Logic Board Representation */}
        <mesh position={[0, -0.5, 0]}>
          <boxGeometry args={[1.8, 2.5, 0.05]} />
          <meshBasicMaterial color="#D97706" wireframe={true} transparent opacity={0.2} />
        </mesh>
        
        <mesh position={[0, 1.5, 0]}>
          <boxGeometry args={[1.8, 1, 0.05]} />
          <meshBasicMaterial color="#D97706" wireframe={true} transparent opacity={0.2} />
        </mesh>
      </group>
    </Float>
  );
}

export default function SplashPage() {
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
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center relative overflow-hidden py-12">
      {/* Engineering Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:10px_10px] opacity-5"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center w-full max-w-md px-6"
      >
        {/* 3D Canvas Above the Box */}
        <div className="w-full h-[320px] mb-8 relative pointer-events-none">
          <Canvas camera={{ position: [0, 0, 8.5], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <WireframePhone />
            <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={10} blur={2} far={4} color="#D97706" />
            <Environment preset="city" />
          </Canvas>
        </div>

        {/* Technician Validation UI (Box Component) */}
        <div className="lab-card w-full shadow-2xl relative overflow-hidden text-left mb-6 bg-surface/80 backdrop-blur-md border-border">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent/50 to-transparent"></div>
          <label className="block text-xs font-mono text-text-subtle uppercase tracking-wider mb-3">
            Technician Validation
          </label>
          <div className="relative">
            <input 
              type="text" 
              value={modelInput}
              onChange={handleValidate}
              placeholder="Enter A-Series Number (e.g. A3257)" 
              className={`lab-input w-full font-mono placeholder:text-text-subtle bg-bg/50 ${isValidated === true ? 'border-success/50 focus:border-success' : isValidated === false ? 'border-danger/50 focus:border-danger' : ''}`}
              suppressHydrationWarning
            />
            {isValidated === true && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-success flex items-center gap-1 bg-transparent pl-2">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            )}
          </div>
          
          {/* Validation Feedback */}
          <div className="mt-3 h-6">
            {isValidated === true && (
              <p className="text-xs text-success font-medium flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Compatibility: iPhone 17 Pro Max
              </p>
            )}
            {isValidated === false && (
              <p className="text-xs text-danger font-medium flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1">
                Model not found. Try A3257.
              </p>
            )}
          </div>
        </div>

        {/* Secondary Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <Link 
            href={isValidated === true ? "/product/sku_ip17pm_oled" : "/welcome"} 
            className="flex-1 w-full h-12 flex items-center justify-center gap-2 bg-accent text-white rounded-lg font-medium hover:bg-accent-hover transition-all duration-200 group shadow-lg shadow-accent/20"
          >
            <span>{isValidated === true ? "View Verified Part" : "Enter Site"}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link 
            href="/login" 
            className="flex-1 w-full h-12 flex items-center justify-center gap-2 bg-surface/80 backdrop-blur-md border border-border rounded-lg text-text-primary font-medium hover:border-accent hover:text-accent transition-all duration-200 group"
          >
            <LogIn className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" />
            <span>Login</span>
          </Link>
        </div>
        
        <div className="mt-12 text-center">
          <div className="text-[10px] font-mono tracking-widest text-text-subtle uppercase">
            iRepair Celltech • Wholesale
          </div>
        </div>
      </motion.div>
    </div>
  );
}
