"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Heart, MapPin, Clock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import BottomNav from "@/components/custom/BottomNav";
export default function DestinationPage() {
  return (
    <>
      <div className="min-h-screen bg-gray-50 pb-24">
        {/* Header */}
        <div className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/70 to-transparent">
          <div className="flex items-center justify-between p-4">
            <Link href="/">
              <Button
                variant="ghost"
                size="icon"
                className="text-white bg-black/30"
              >
                <ArrowLeft className="h-6 w-6" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="text-white bg-black/30"
            >
              <Heart className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* GANTI BAGIAN HERO IMAGE JADI YANG INI */}
        <div className="relative h-96 overflow-hidden">
          {/* PAKAI img BIASA — DIJAMIN LANGSUNG MUNCUL */}
          <img
            src="https://images.squarespace-cdn.com/content/v1/6400d98ffe02760fa8da2551/1704227294051-3YTXQSIIQIV856O1ZEC6/IMG_20220928_133819.jpg"
            alt="Curug Cina Subang"
            className="w-full h-full object-cover object-center"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="px-6 -mt-20 relative z-10">
          <Card className="mb-6">
            <CardContent className="pt-6">
              <h1 className="text-3xl font-bold mb-2">Curug Cina Subang</h1>
              <div className="flex items-center gap-2 text-yellow-500 mb-4">
                <span>4.8 ★★★★★</span>
                <span className="text-gray-500">(342 ulasan)</span>
              </div>

              {/* IoT Widget */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge variant="destructive" className="mb-2">
                      RAMAI
                    </Badge>
                    <p className="text-sm text-gray-600">Update: 10:00 WIB</p>
                    <p className="font-semibold mt-1">
                      Pengunjung saat ini: 180 / 200
                    </p>
                  </div>
                  <div className="text-6xl">🔴</div>
                </div>
              </div>

              <Tabs defaultValue="deskripsi" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="deskripsi">Deskripsi</TabsTrigger>
                  <TabsTrigger value="ulasan">Ulasan</TabsTrigger>
                  <TabsTrigger value="lokasi">Lokasi</TabsTrigger>
                </TabsList>
                <TabsContent value="deskripsi" className="mt-6">
                  <p className="text-gray-700 leading-relaxed">
                    Curug Cina memiliki ketinggian sekitar 30 meter dengan air
                    yang jernih dan udara yang sejuk...
                  </p>
                  <Button variant="link" className="p-0 h-auto mt-2">
                    Selengkapnya →
                  </Button>
                </TabsContent>
                {/* Isi ulasan & lokasi sesuka hati */}
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sticky Buy Ticket Button */}
        <div className="fixed bottom-20 left-4 right-4 z-50">
          <Button
            size="lg"
            className="w-full bg-orange-500 hover:bg-orange-600 text-lg h-14 rounded-full shadow-2xl"
          >
            BELI TIKET ONLINE - Rp 15.000
          </Button>
        </div>
      </div>

      <BottomNav />
    </>
  );
}
