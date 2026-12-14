
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function TombolTema() {
  const [gelap, setGelap] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("tema") === "gelap";
  });

  function gantiTema() {
    const isDark = !gelap;

    document.documentElement.classList.toggle("dark", isDark);
    setGelap(isDark);
    localStorage.setItem("tema", isDark ? "gelap" : "terang");
  }

  return (
    <Button
      variant="outline"
      onClick={gantiTema}
      className="border-white bg-transparent text-white hover:bg-aksen hover:text-white"
    >
      {gelap ? "Mode Terang" : "Mode Gelap"}
    </Button>
  );
}
