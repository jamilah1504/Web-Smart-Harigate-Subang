"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mountain, ShoppingBag, Sparkles, ArrowRight } from "lucide-react";
import BottomNav from "@/components/custom/BottomNav";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      {/* Hero Section dengan Background Alam Subang */}
      <div className="relative min-h-screen overflow-hidden bg-black">
        {/* Background Image + Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('data:image/webp;base64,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')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <br />
            <br />
            <br />
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
              Subang
              <br />
              <span className="text-orange-400">Dalam Genggaman</span>
            </h1>
            <p className="text-lg md:text-xl mb-12 text-orange-100">
              Jelajahi budaya, wisata alam, dan oleh-oleh khas Subang dengan
              teknologi AR
            </p>
          </motion.div>

          {/* Tombol Utama */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl w-full mt-10"
          >
            {/* Card AR Sisingaan */}
            <Link href="/ar/sisingaan">
              <Card className="group bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer">
                <div className="p-8 text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Sparkles className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">
                    Pembelajaran Budaya
                  </h3>
                  <p className="text-sm text-orange-100 mb-4">
                    Lihat tarian singa khas Subang dalam 3D
                  </p>
                  <Button
                    variant="ghost"
                    className="text-white group-hover:text-orange-400"
                  >
                    Coba Sekarang <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </Link>

            {/* Card Wisata */}
            <Link href="/destination/curug-cina">
              <Card className="group bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer">
                <div className="p-8 text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                    <Mountain className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Wisata Alam</h3>
                  <p className="text-sm text-orange-100 mb-4">
                    Curug, gunung, dan pantai indah Subang
                  </p>
                  <Button
                    variant="ghost"
                    className="text-white group-hover:text-orange-400"
                  >
                    Jelajahi <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </Link>

            {/* Card Marketplace */}
            <Link href="/marketplace">
              <Card className="group bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer">
                <div className="p-8 text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                    <ShoppingBag className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Oleh-Oleh</h3>
                  <p className="text-sm text-orange-100 mb-4">
                    Keripik nanas, dodol, batik, dan lainnya
                  </p>
                  <Button
                    variant="ghost"
                    className="text-white group-hover:text-orange-400"
                  >
                    Belanja <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Section Tambahan (Opsional) */}
      <div className="bg-gradient-to-b from-black to-gray-900 py-20 px-6 text-center text-white">
        <h2 className="text-4xl font-bold mb-6">
          Subang, Surga Tersembunyi Jawa Barat
        </h2>
        <p className="text-lg max-w-2xl mx-auto text-gray-300">
          Dari air terjun yang menakjubkan, seni tradisional yang hidup, hingga
          kuliner khas yang menggoda — sem19 semua kini ada di genggaman Anda.
        </p>
      </div>

      <BottomNav />
    </>
  );
}
