import { Flame } from "lucide-react";

export const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-primary blur-md opacity-60" />
      <div className="relative bg-gradient-primary rounded-md p-1.5">
        <Flame className="h-4 w-4 text-primary-foreground" strokeWidth={2.5} />
      </div>
    </div>
    <span className="font-bold text-lg tracking-tight">Forge<span className="text-gradient">AI</span></span>
  </div>
);
