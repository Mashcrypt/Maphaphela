import { images } from "../config/images";
import type { KotaProduct } from "../types/commerce";

export const defaultKotaProducts: KotaProduct[] = [
  {
    id: "classic-kota",
    name: "Classic Kota",
    description: "Fresh bread, polony, chips, atchar, and sauce.",
    price: 45,
    image: images.food.grilledSausage,
    active: true,
  },
  {
    id: "cheese-kota",
    name: "Cheese Kota",
    description: "A classic kota stacked with melted cheese and crispy chips.",
    image: images.food.grilledSausage,
    price: 50,
    active: true,
  },
  {
    id: "russian-kota",
    name: "Russian Kota",
    description: "Loaded with russian, chips, sauce, and township flavour.",
    image: images.food.grilledSausage,
    price: 58,
    active: true,
  },
  {
    id: "full-house-kota",
    name: "Full House Kota",
    description: "A heavier kota with polony, egg, russian, cheese, and chips.",
    image: images.food.africanPlatter,
    price: 72,
    active: true,
  },
  {
    id: "spicy-kota",
    name: "Spicy Kota",
    description: "Turn up the heat with spicy sauce, crunchy chips, and a fiery finish.",
    image: images.food.grilledSausage,
    price: 55,
    active: true,
  },
  {
    id: "chicken-kota",
    name: "Chicken Kota",
    description: "Tender chicken, chips, and signature sauce on a soft kota roll.",
    image: images.food.africanPlatter,
    price: 60,
    active: true,
  },
];
