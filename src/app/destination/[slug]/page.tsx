"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Heart, Users, Clock, Star } from "lucide-react";
import BottomNav from "@/components/custom/BottomNav";

// Data destinasi — gambar diambil dari public/images/destinations/
const destinations: Record<
  string,
  {
    name: string;
    slug: string;
    image: string; // path dari folder public
    rating: number;
    reviews: number;
    price: number;
    status: "SEPI" | "NORMAL" | "RAMAI" | "PENUH";
    current: number;
    capacity: number;
    description: string;
  }
> = {
  "curug-cina": {
    name: "Curug Cina Subang",
    slug: "curug-cina",
    image:
      "https://cdn1.katadata.co.id/media/images/thumb/2021/11/17/Ilustrasi_Curug_Cileat_di_Subang-2021_11_17-17_08_59_f215f9c86157c92d941115044740f25d_960x640_thumb.jpg",
    rating: 4.8,
    reviews: 342,
    price: 15000,
    status: "RAMAI",
    current: 180,
    capacity: 200,
    description:
      "Curug Cina adalah air terjun setinggi ±30 meter yang terletak di Desa Cipancar, Kecamatan Sagaranten. Airnya jernih, udara sejuk, dan dikelilingi tebing hijau yang indah. Cocok untuk healing dan foto-foto!",
  },
  // Tambah destinasi lain di sini kalau mau
};

export default function DestinationPage({
  params,
}: {
  params: { slug: string };
}) {
  const dest = destinations[params.slug];
  if (!dest) notFound();

  const crowdPercentage = (dest.current / dest.capacity) * 100;

  return (
    <>
      <div className="min-h-screen bg-gray-50 pb-32">
        {/* HERO IMAGE – dari folder public */}
        <div className="relative h-96 md:h-screen max-h-[90vh] overflow-hidden">
          <motion.div
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          >
            <Image
              src={dest.image}
              alt={dest.name}
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
          </motion.div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

          {/* Header Buttons */}
          <div className="fixed top-0 left-0 right-0 z-50 p-4">
            <div className="flex justify-between">
              <Link href="/">
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-black/40 backdrop-blur-md text-white hover:bg-black/60"
                >
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="bg-black/40 backdrop-blur-md text-white hover:bg-black/60"
              >
                <Heart className="h-6 w-6" />
              </Button>
            </div>
          </div>

          {/* Judul di Hero */}
          <div className="absolute bottom-8 left-6 right-6 text-white">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-4xl md:text-5xl font-bold drop-shadow-2xl"
            >
              {dest.name}
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-2 mt-2"
            >
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="text-xl font-semibold">{dest.rating}</span>
              <span className="text-gray-300">({dest.reviews} ulasan)</span>
            </motion.div>
          </div>
        </div>

        {/* Content Card – Glassmorphism */}
        <div className="relative px-6 -mt-32 z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card className="bg-white/90 backdrop-blur-xl border-white/30 shadow-2xl rounded-3xl overflow-hidden">
              <CardContent className="pt-8">
                {/* IoT Crowd Widget */}
                <div className="mb-8 p-6 bg-gradient-to-r from-red-500 to-pink-600 rounded-2xl text-white shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <Badge className="bg-white/30 border-0 text-white mb-2">
                        {dest.status}
                      </Badge>
                      <div className="flex items-center gap-2 text-sm opacity-90">
                        <Clock className="h-4 w-4" />
                        <span>
                          Update:{" "}
                          {new Date().toLocaleTimeString("id-ID", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}{" "}
                          WIB
                        </span>
                      </div>
                      <p className="text-2xl font-bold mt-2">
                        <Users className="inline h-6 w-6 mr-2" />
                        {dest.current} / {dest.capacity} pengunjung
                      </p>
                    </div>
                    <div className="text-7xl animate-pulse">Warning</div>
                  </div>
                  <div className="w-full bg-white/30 rounded-full h-4 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${crowdPercentage}%` }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="h-full bg-white rounded-full"
                    />
                  </div>
                </div>

                {/* Tabs */}
                <Tabs defaultValue="deskripsi" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 mb-6 bg-gray-100">
                    <TabsTrigger value="deskripsi">Deskripsi</TabsTrigger>
                    <TabsTrigger value="ulasan">Ulasan</TabsTrigger>
                    <TabsTrigger value="lokasi">Lokasi</TabsTrigger>
                  </TabsList>

                  <TabsContent
                    value="deskripsi"
                    className="space-y-4 text-gray-700"
                  >
                    <p className="leading-relaxed">{dest.description}</p>
                    <div className="pt-4 border-t border-gray-200 text-sm">
                      <p>
                        <strong>Tiket masuk:</strong> Rp{" "}
                        {dest.price.toLocaleString("id-ID")}
                      </p>
                      <p>
                        <strong>Jam buka:</strong> 07:00 – 17:00 WIB
                      </p>
                    </div>
                  </TabsContent>

                  <TabsContent value="ulasan">
                    <p className="text-gray-500 text-center py-8">
                      Belum ada ulasan. Jadilah yang pertama!
                    </p>
                  </TabsContent>

                  <TabsContent value="lokasi">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-64 flex items-center justify-center text-gray-500">
                      Peta lokasi akan ditampilkan di sini
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Sticky Beli Tiket Button */}
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ delay: 1 }}
          className="fixed bottom-20 left-4 right-4 z-50"
        >
          <Button
            size="lg"
            className="w-full h-16 text-lg font-bold bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 rounded-full shadow-2xl"
          >
            BELI TIKET ONLINE – Rp {dest.price.toLocaleString("id-ID")}
          </Button>
        </motion.div>

        <BottomNav />
      </div>
    </>
  );
}
