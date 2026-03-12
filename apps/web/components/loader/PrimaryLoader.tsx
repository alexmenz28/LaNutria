
import { PrimaryLoaderProps } from "@/lib/types/ui";
import { cn } from "@/src/lib/utils";

export default function PrimaryLoader({ containerSize, iconSize, fontSize, className }: PrimaryLoaderProps) {
  return (
    <div className={cn("text-center", className)}>
      <div
        className="inline-flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg p-2 animate-pulse"
        style={{ width: `${containerSize}px`, height: `${containerSize}px` }}
      >
      </div>
      <p className="text-muted-foreground" style={{ fontSize: `${fontSize}px` }}>
        Loading...
      </p>
    </div>
  );
}
