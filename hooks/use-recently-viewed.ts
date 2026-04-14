"use client";

import { useState, useEffect } from "react";
import { Device } from "@/components/device-card";

export function useRecentlyViewed() {
  const [recentDevices, setRecentDevices] = useState<Device[]>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("celltech_recent_devices");
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch (e) {
          console.error("Failed to parse recent devices", e);
        }
      }
    }
    return [];
  });

  const addRecentDevice = (device: Device) => {
    setRecentDevices((prev) => {
      const filtered = prev.filter((d) => d.id !== device.id);
      const newRecent = [device, ...filtered].slice(0, 3);
      localStorage.setItem("celltech_recent_devices", JSON.stringify(newRecent));
      return newRecent;
    });
  };

  return { recentDevices, addRecentDevice };
}
