import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="p-10 space-y-4">
      <p className="text-text-primary text-display">Primary</p>
      <p className="text-white dark:text-black text-display">Primary</p>
      <p className="text-text-normal text-h1">Normal</p>
      <p className="text-text-muted text-h2">Muted</p>
      <p className="text-text-disabled text-h3">Disabled</p>
      <p className="text-text-normal text-body">Body</p>
      <p className="text-text-normal text-small">Small</p>
      <p className="text-text-normal text-xs">xs</p>
      <ThemeToggle />
    </div>
  );
}
