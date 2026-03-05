import lipgloss from "../assets/lipgloss.png";
import sunglasses from "../assets/sunglass.png";
import boots from "../assets/boots.png";
import hoops from "../assets/goldhoops.png";
import bag from "../assets/HandBag.png";
import hoodie from "../assets/hoodie.png";
import type { Product } from "../types/types";

export const products: Product[] = [
  {
    id: 1,
    name: "Gloss Boss Lip Oil",
    price: 499,
    image: lipgloss,
  },

  {
    id: 2,
    name: "Y2K Mini Sunglasses",
    price: 899,
    image: sunglasses,
  },

  {
    id: 3,
    name: "Chunky Platform Boots",
    price: 1999,
    image: boots,
  },

  {
    id: 4,
    name: "Gold Hoop Earrings",
    price: 699,
    image: hoops,
  },

  {
    id: 5,
    name: "Mini Shoulder Bag",
    price: 1499,
    image: bag,
  },

  {
    id: 6,
    name: "Oversized Baddie Hoodie",
    price: 1299,
    image: hoodie,
  },
];
