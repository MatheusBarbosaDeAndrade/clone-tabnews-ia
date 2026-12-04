"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Decorativo: carrega a biblioteca só depois da hidratação, fora do bundle inicial.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function ConfettiCelebration() {
  const [size, setSize] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;

    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [finished]);

  // Ao fim da animação, desmonta o canvas e remove o listener de resize.
  if (!size || finished) return null;

  return (
    <Confetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={500}
      onConfettiComplete={() => setFinished(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
