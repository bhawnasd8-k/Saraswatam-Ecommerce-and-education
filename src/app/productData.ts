export interface ProductItem {
  id: number;
  image: string;
  title: string;
  category: string;
  price: number;
  oldPrice: number;
  badge: string;
  rating: number;
  link?: string;
}

export const products: ProductItem[] = [
  {
    id: 1,
    image: "/img/products/product-detail/panchanaga-ganesha-1.jpg",
    title: "Panchanaga Kirtimukha with Seated Ganesha On Top Wall Hanging",
    category: "Wall Decor",
    price: 9999,
    oldPrice: 12500,
    badge: "Featured",
    rating: 4.8,
    link: "/product-detail",
  },
  {
    id: 2,
    image: "/img/book/childs.png",
    title: "Balmanoranjini Sanskritgitika",
    category: "Bal Sahitya",
    price: 499,
    oldPrice: 699,
    badge: "Hot",
    rating: 4.8,
    link: "/product-detail",
  },
  {
    id: 3,
    image: "/img/book/books01.png",
    title: "Sanskrit Grammar",
    category: "Sanskrit",
    price: 399,
    oldPrice: 550,
    badge: "-20%",
    rating: 4.5,
    link: "/product-detail",
  },
  {
    id: 4,
    image: "/img/book/ram.png",
    title: "Ayurveda Darshan",
    category: "Ayurveda",
    price: 599,
    oldPrice: 799,
    badge: "New",
    rating: 5,
    link: "/product-detail",
  },
  {
    id: 5,
    image: "/img/book/01.png",
    title: "Bhagavad Gita",
    category: "Spiritual",
    price: 299,
    oldPrice: 399,
    badge: "",
    rating: 4.7,
    link: "/product-detail",
  },
  {
    id: 6,
    image: "/img/book/books01.png",
    title: "Sanskrit Grammar",
    category: "Sanskrit",
    price: 399,
    oldPrice: 550,
    badge: "-20%",
    rating: 4.5,
    link: "/product-detail",
  },
  {
    id: 7,
    image: "/img/book/ram.png",
    title: "Ayurveda Darshan",
    category: "Ayurveda",
    price: 599,
    oldPrice: 799,
    badge: "New",
    rating: 5,
    link: "/product-detail",
  },
  {
    id: 8,
    image: "/img/book/04.png",
    title: "Bhagavad Gita",
    category: "Spiritual",
    price: 299,
    oldPrice: 399,
    badge: "",
    rating: 4.7,
    link: "/product-detail",
  },
  {
    id: 9,
    image: "/img/book/01.png",
    title: "Bhagavad Gita",
    category: "Spiritual",
    price: 299,
    oldPrice: 399,
    badge: "",
    rating: 4.7,
    link: "/product-detail",
  },
  {
    id: 10,
    image: "/img/book/books01.png",
    title: "Sanskrit Grammar",
    category: "Sanskrit",
    price: 399,
    oldPrice: 550,
    badge: "-20%",
    rating: 4.5,
    link: "/product-detail",
  },
];
