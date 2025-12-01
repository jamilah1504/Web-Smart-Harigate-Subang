"use client";
import TopBar from "@/components/custom/TopBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Play, HelpCircle, Volume2 } from "lucide-react";
import { useState } from "react";

export default function SisingaanAR() {
  const [flashOn, setFlashOn] = useState(false);
  const [bottomSheetOpen, setBottomSheetOpen] = useState(true);

  return (
    <>
      <TopBar
        showFlash
        onFlashToggle={() => setFlashOn(!flashOn)}
        flashOn={flashOn}
      />

      {/* Fullscreen AR View */}
      <div className="fixed inset-0 bg-black flex items-center justify-center pt-16 pb-24">
        {/* Nanti di sini kamu taruh <model-viewer> atau A-Frame atau 8th Wall */}
        <div className="text-white text-center">
          <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-xl w-80 h-96 mx-auto mb-8 flex items-center justify-center">
            <p className="text-6xl animate-pulse">🦁</p>
          </div>
          <p className="text-2xl font-bold">OBJEK 3D SISINGAAN</p>
          <p className="text-gray-400 mt-2">Arahkan kamera ke lantai datar</p>
        </div>

        {/* Focus Icon */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2">
          <div className="bg-white/20 backdrop-blur rounded-full p-6">
            <div className="w-16 h-16 border-4 border-white rounded-full" />
          </div>
        </div>
      </div>

      {/* Bottom Sheet */}
      <Sheet open={bottomSheetOpen} onOpenChange={setBottomSheetOpen}>
        <SheetContent side="bottom" className="h-96 rounded-t-3xl">
          <div className="px-6 pt-4">
            <div className="w-16 h-1 bg-gray-300 rounded-full mx-auto mb-6" />
            <SheetHeader>
              <SheetTitle className="text-2xl">SISINGAAN SUBANG</SheetTitle>
            </SheetHeader>
            <SheetDescription className="mt-4 text-base">
              Sisingaan adalah seni pertunjukan tradisional khas Subang yang
              menampilkan barongan singa yang ditunggangi anak kecil...
            </SheetDescription>

            <div className="flex gap-4 mt-8">
              <Button className="flex-1" size="lg">
                <Play className="mr-2 h-5 w-5" /> Putar Audio Narasi
              </Button>
              <Button variant="outline" size="lg">
                <HelpCircle className="mr-2 h-5 w-5" /> Main Quiz
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
