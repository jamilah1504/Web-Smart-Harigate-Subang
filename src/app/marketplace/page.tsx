"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Search } from "lucide-react";
import BottomNav from "@/components/custom/BottomNav";

const products = [
  { name: "Keripik Nanas Madu", price: 25000, type: "ambil" },
  { name: "Miniatur Singa Kayu", price: 75000, type: "kirim" },
  { name: "Batik Ganasan", price: 175000, type: "kirim" },
  { name: "Dodol Nanas", price: 30000, type: "ambil" },
];

export default function MarketplacePage() {
  return (
    <>
      <div className="min-h-screen bg-gray-50 pb-20">
        {/* Header */}
        <div className="bg-gradient-to-b from-orange-500 to-orange-600 text-white pt-12 pb-6">
          <div className="px-6">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold">Marketplace Oleh-oleh</h1>
              <Button variant="secondary" size="icon" className="relative">
                <ShoppingCart className="h-6 w-6" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  1
                </span>
              </Button>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
              <Input
                placeholder="Cari Keripik Nanas, Batik, dll..."
                className="pl-12 bg-white/20 border-white/30 placeholder:text-white/70 text-white"
              />
            </div>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="px-6 py-4 flex gap-3 overflow-x-auto no-scrollbar">
          {["Kuliner", "Kerajinan", "Fashion", "Terlaris"].map((cat) => (
            <Badge
              key={cat}
              variant={cat === "Terlaris" ? "default" : "secondary"}
              className="whitespace-nowrap"
            >
              {cat}
            </Badge>
          ))}
        </div>

        {/* Product Grid */}
        <div className="px-6 grid grid-cols-2 gap-4">
          {products.map((p) => (
            <Card key={p.name} className="overflow-hidden">
              <div className="bg-gray-200 border-2 border-dashed rounded-t-xl w-full h-40" />
              <div className="p-4">
                <h3 className="font-semibold text-sm mb-1">{p.name}</h3>
                <p className="text-lg font-bold text-orange-600">
                  Rp {p.price.toLocaleString("id-ID")}
                </p>
                <Button
                  size="sm"
                  className="w-full mt-3"
                  variant={p.type === "ambil" ? "default" : "outline"}
                >
                  {p.type === "ambil" ? "Ambil Disini" : "Kirim ke Rumah"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <BottomNav />
    </>
  );
}
