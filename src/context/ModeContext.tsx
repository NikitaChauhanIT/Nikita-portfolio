"use client";

import React, { createContext, useContext, useState } from "react";

export type PortfolioMode = "dual" | "video" | "code";
export type PortfolioCategory = "profile" | "ai-ml" | "python";

interface ModeContextType {
  mode: PortfolioMode;
  setMode: (mode: PortfolioMode) => void;
  accentColor: string;
}

const ModeContext = createContext<ModeContextType>({
  mode: "dual",
  setMode: () => {},
  accentColor: "#ff4d00",
});

interface PortfolioCategoryContextType {
  category: PortfolioCategory;
  setCategory: (category: PortfolioCategory) => void;
}

const PortfolioCategoryContext = createContext<PortfolioCategoryContextType>({
  category: "profile",
  setCategory: () => {},
});

export const usePortfolioMode = () => useContext(ModeContext);
export const usePortfolioCategory = () => useContext(PortfolioCategoryContext);

export const ModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<PortfolioMode>("dual");
  const [category, setCategory] = useState<PortfolioCategory>("profile");

  // Dynamic accent color based on active mode
  const accentColor =
    mode === "video"
      ? "#ff2200" // Cinema Anamorphic Flame Red
      : mode === "code"
      ? "#00e5ff" // Cyber Terminal Electric Cyan
      : "#ff4d00"; // Dual Mode Fiery Ember

  return (
    <ModeContext.Provider value={{ mode, setMode, accentColor }}>
      <PortfolioCategoryContext.Provider value={{ category, setCategory }}>
        {children}
      </PortfolioCategoryContext.Provider>
    </ModeContext.Provider>
  );
};
