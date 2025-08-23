"use client";
import React from "react";

export function ThemeToggleBar() {
  const [currentTheme, setCurrentTheme] = React.useState<"A"|"B"|"C"|"D"|"E">("A");
  
  React.useEffect(() => {
    // 从localStorage读取保存的主题
    try {
      const saved = localStorage.getItem("theme") as "A"|"B"|"C"|"D"|"E" | null;
      if (saved && ["A","B","C","D","E"].includes(saved)) {
        setCurrentTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch {}
  }, []);
  
  const apply = (key: "A"|"B"|"C"|"D"|"E") => {
    document.documentElement.setAttribute("data-theme", key);
    setCurrentTheme(key);
    try { localStorage.setItem("theme", key); } catch {}
  };
  
  const themeColors = {
    A: "bg-green-500", // Wordly绿色
    B: "bg-blue-500",  // 蓝色
    C: "bg-purple-500", // 紫色
    D: "bg-amber-500",  // 橙色
    E: "bg-pink-500"    // 粉色
  };
  
  return (
    <div className="fixed bottom-3 right-3 bg-card rounded-xl shadow-lg p-2 border border-border">
      <div className="flex gap-2">
        {(["A","B","C","D","E"] as const).map(k => (
          <button
            key={k}
            onClick={() => apply(k)}
            className={`
              w-8 h-8 rounded-full font-bold text-white text-sm transition-all duration-200
              ${themeColors[k]}
              ${currentTheme === k ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : 'hover:scale-105'}
            `}
            title={`主题 ${k}`}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}


