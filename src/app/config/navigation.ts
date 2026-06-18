import { Home, Calendar, UtensilsCrossed, Building2, Phone, ShoppingBag } from "lucide-react";

export interface NavItem {
  name: string;
  path: string;
  icon: any;
}

export const navigation: NavItem[] = [
  { name: "Home", path: "/", icon: Home },
  { name: "About", path: "/about", icon: Building2 },
  { name: "Upcoming Events", path: "/events", icon: Calendar },
  { name: "Menu", path: "/menu", icon: UtensilsCrossed },
  { name: "Order Kotas", path: "/order-kotas", icon: ShoppingBag },
  { name: "Services", path: "/services", icon: Building2 },
  { name: "Contact", path: "/contact", icon: Phone },
];
