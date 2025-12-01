"use client";
import { Home, Compass, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const navItems = [
  { icon: Home, label: "Beranda", href: "/" },
  { icon: Compass, label: "Jelajah", href: "/explore" },
  { icon: ShoppingBag, label: "Belanja", href: "/marketplace" },
  { icon: User, label: "Akun", href: "/profile" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className="flex flex-col gap-1 h-auto px-3"
              >
                <Icon
                  className={`h-6 w-6 ${
                    active ? "text-orange-500" : "text-gray-500"
                  }`}
                />
                <span
                  className={`text-xs ${
                    active ? "text-orange-500 font-medium" : "text-gray-500"
                  }`}
                >
                  {item.label}
                </span>
              </Button>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
