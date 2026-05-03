"use client";

export default function ThemeToggle() {
  const toggle = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <button
      onClick={toggle}
      className="px-4 py-2 bg-foreground text-background rounded"
    >
      Toggle Theme
    </button>
  );
}