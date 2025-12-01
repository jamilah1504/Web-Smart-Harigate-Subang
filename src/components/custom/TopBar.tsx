import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, Zap } from "lucide-react";
import Link from "next/link";

interface TopBarProps {
  title?: string;
  showFlash?: boolean;
  onFlashToggle?: () => void;
  flashOn?: boolean;
}

export default function TopBar({
  title,
  showFlash = false,
  onFlashToggle,
  flashOn,
}: TopBarProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="flex items-center justify-between p-4">
        <Link href="/">
          <Button variant="ghost" size="icon" className="text-white">
            <ArrowLeft className="h-6 w-6" />
          </Button>
        </Link>

        {title && (
          <h1 className="text-white font-semibold absolute left-1/2 -translate-x-1/2">
            {title}
          </h1>
        )}

        <div className="flex items-center gap-2">
          {showFlash && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onFlashToggle}
              className="text-white"
            >
              <Zap
                className={`h-5 w-5 ${
                  flashOn ? "fill-yellow-400 text-yellow-400" : ""
                }`}
              />
            </Button>
          )}
          <Button variant="ghost" size="icon" className="text-white">
            <Share2 className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
