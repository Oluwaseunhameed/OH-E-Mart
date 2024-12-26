import { formatPrice } from "@/lib/utils";
import {
  FaCarrot,
  FaCog,
  FaHome,
  FaShoppingBag,
  FaInfoCircle,
  FaUsers,
  FaBlog,
  FaEnvelope,
  FaWineBottle,
  FaFish,
  FaShippingFast,
  FaHandsHelping,
  FaUndo,
  FaLock,
  FaTv,
  FaMobileAlt,
  FaSpa,
  FaChair,
  FaTshirt,
  FaShoppingBasket,
  FaLaptop,
  FaBaby,
  FaGamepad,
  FaPuzzlePiece
} from "react-icons/fa";

import { GiElectric } from "react-icons/gi";

export const iconMapping = {
  "Appliances": FaTv,
  "Phones & Tablets": FaMobileAlt,
  "Health & Beauty": FaSpa,
  "Home & Office": FaChair,
  "Electronics": GiElectric,
  "Fashion": FaTshirt,
  "Supermarket": FaShoppingBasket,
  "Computing": FaLaptop,
  "Baby Product": FaBaby,
  "Gaming": FaGamepad,
  "Other categories": FaPuzzlePiece,
};

export const headers = [
  "ORDER ID",
  "CUSTOMER NAME",
  "CUSTOMER EMAIL",
  "ORDER NO",
  "TOTAL AMOUNT",
  "ORDER STATUS",
  "PAYMENT STATUS",
];

export const blogs = [
    {
      image: "/images/blog1.jpg",
      title: "The Best Fashion Influencers",
      author: "Mr Admin",
      date: "February 10, 2021",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      image: "/images/blog6.jpg",
      title: "Summer Trending Fashion Market",
      author: "Mr Admin",
      date: "February 10, 2022",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      image: "/images/blog5.jpg",
      title: "Fashion Market Reveals Her Jacket",
      author: "Mr Admin",
      date: "February 10, 2023",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      image: "/images/blog4.jpg",
      title: "Best Designer Clothes for 2023",
      author: "Mr Admin",
      date: "February 13, 2023",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      image: "/images/blog3.jpg",
      title: "Top Trends for Winter Fashion",
      author: "Mr Admin",
      date: "February 18, 2023",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      image: "/images/blog2.jpg",
      title: "Best Designer Clothes for 2023",
      author: "Mr Admin",
      date: "February 21, 2023",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      image: "/images/blog1.jpg",
      title: "Top Trends for Winter Fashion",
      author: "Mr Admin",
      date: "February 10, 2024",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
  ];

export const data = [
  { id: 10565, orderTime: 'Nov 18, 2023 7:12 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€308.97', status: 'Pending' },
  { id: 10564, orderTime: 'Nov 18, 2023 6:57 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€428.74', status: 'Pending' },
  { id: 10563, orderTime: 'Nov 18, 2023 6:38 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€637.06', status: 'Pending' },
  { id: 10550, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'Vũ Tân', method: 'Cash', amount: '€158.03', status: 'Pending' },
  { id: 10551, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'Md Mahidul Islam', method: 'Cash', amount: '€108.12', status: 'Pending' },
  { id: 10552, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'ghrtyhtyrte yreyeryeyreyr', method: 'Cash', amount: '€558.12', status: 'Pending' },
  { id: 10520, orderTime: 'Nov 18, 2023 5:02 PM', customerName: 'cc vxcv', method: 'Cash', amount: '€172.72', status: 'Delivered' },
  { id: 10562, orderTime: 'Nov 18, 2023 5:02 PM', customerName: 'Md Mahidul Islam', method: 'Cash', amount: '€50.78', status: 'Cancel' },

  { id: 10565, orderTime: 'Nov 18, 2023 7:12 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€308.97', status: 'Pending' },
  { id: 10564, orderTime: 'Nov 18, 2023 6:57 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€428.74', status: 'Pending' },
  { id: 10563, orderTime: 'Nov 18, 2023 6:38 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€637.06', status: 'Pending' },
  { id: 10550, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'Vũ Tân', method: 'Cash', amount: '€158.03', status: 'Pending' },
  { id: 10551, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'Md Mahidul Islam', method: 'Cash', amount: '€108.12', status: 'Pending' },
  { id: 10552, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'ghrtyhtyrte yreyeryeyreyr', method: 'Cash', amount: '€558.12', status: 'Pending' },
  { id: 10520, orderTime: 'Nov 18, 2023 5:02 PM', customerName: 'cc vxcv', method: 'Cash', amount: '€172.72', status: 'Delivered' },
  { id: 10562, orderTime: 'Nov 18, 2023 5:02 PM', customerName: 'Md Mahidul Islam', method: 'Cash', amount: '€50.78', status: 'Cancel' },

  { id: 10565, orderTime: 'Nov 18, 2023 7:12 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€308.97', status: 'Pending' },
  { id: 10564, orderTime: 'Nov 18, 2023 6:57 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€428.74', status: 'Pending' },
  { id: 10563, orderTime: 'Nov 18, 2023 6:38 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€637.06', status: 'Pending' },
  { id: 10550, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'Vũ Tân', method: 'Cash', amount: '€158.03', status: 'Pending' },
  { id: 10551, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'Md Mahidul Islam', method: 'Cash', amount: '€108.12', status: 'Pending' },
  { id: 10552, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'ghrtyhtyrte yreyeryeyreyr', method: 'Cash', amount: '€558.12', status: 'Pending' },
  { id: 10520, orderTime: 'Nov 18, 2023 5:02 PM', customerName: 'cc vxcv', method: 'Cash', amount: '€172.72', status: 'Delivered' },
  { id: 10562, orderTime: 'Nov 18, 2023 5:02 PM', customerName: 'Md Mahidul Islam', method: 'Cash', amount: '€50.78', status: 'Cancel' },

  { id: 10565, orderTime: 'Nov 18, 2023 7:12 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€308.97', status: 'Pending' },
  { id: 10564, orderTime: 'Nov 18, 2023 6:57 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€428.74', status: 'Pending' },
  { id: 10563, orderTime: 'Nov 18, 2023 6:38 PM', customerName: 'sdf sdf', method: 'Cash', amount: '€637.06', status: 'Pending' },
  { id: 10550, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'Vũ Tân', method: 'Cash', amount: '€158.03', status: 'Pending' },
  { id: 10551, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'Md Mahidul Islam', method: 'Cash', amount: '€108.12', status: 'Pending' },
  { id: 10552, orderTime: 'Nov 18, 2023 5:03 PM', customerName: 'ghrtyhtyrte yreyeryeyreyr', method: 'Cash', amount: '€558.12', status: 'Pending' },
  { id: 10520, orderTime: 'Nov 18, 2023 5:02 PM', customerName: 'cc vxcv', method: 'Cash', amount: '€172.72', status: 'Delivered' },
  { id: 10562, orderTime: 'Nov 18, 2023 5:02 PM', customerName: 'Md Mahidul Islam', method: 'Cash', amount: '€50.78', status: 'Cancel' },
];

// Navigation items
export const navItems =[
  {
    name: "Home",
    href: "/",
    icon: <FaHome />,
    dropdown: null
  },
  {
    name: "Pages",
    href: "/pages",
    icon: <FaInfoCircle />,
    dropdown: [
      { label: "About Us", href: "/about-us" },
      { label: "FAQ", href: "/faq" },
      { label: "Terms", href: "/terms-and-condition" },
    ],
  },
  {
    name: "Markets",
    href: "/markets",
    icon: <FaShoppingBag />,
    dropdown: null
  },
  {
    name: "Vendors",
    href: "/vendors",
    icon: <FaUsers />,
    dropdown: null,
  },
  {
    name: "Blog",
    href: "/blog",
    icon: <FaBlog />,
    dropdown: null,
  },
  {
    name: "Contact Us",
    href: "/contact",
    icon: <FaEnvelope />,
    dropdown: null,
  },
];


// const links = [
//   {
//     href: "/category-1",
//     label: "Category 1",
//     icon: FaHome, // Just pass the icon component here
//     subItems: [
//       { title: "Subcategory 1-1", link: "/category-1/subcategory-1" },
//       { title: "Subcategory 1-2", link: "/category-1/subcategory-2" },
//     ],
//   },
//   {
//     href: "/category-2",
//     label: "Category 2",
//     icon: FaCog, // Another icon component
//     subItems: [
//       { title: "Subcategory 2-1", link: "/category-2/subcategory-1" },
//     ],
//   },
// ];


  export const categories = [
  {
    id: 1,
    name: "Vegetables & Fruit",
    icon: <FaCarrot className="text-green-500" />,
    link: "/categories/vegetables-fruit",
    subcategories: [
      { name: "Potato & Tomato", link: "/categories/vegetables-fruit/potato-tomato" },
      { name: "Cucumber & Capsicum", link: "/categories/vegetables-fruit/cucumber-capsicum" },
      { name: "Leafy Vegetables", link: "/categories/vegetables-fruit/leafy-vegetables" },
      { name: "Root Vegetables", link: "/categories/vegetables-fruit/root-vegetables" },
      { name: "Beans & Okra", link: "/categories/vegetables-fruit/beans-okra" },
      { name: "Cabbage & Cauliflower", link: "/categories/vegetables-fruit/cabbage-cauliflower" },
      { name: "Gourd & Drumstick", link: "/categories/vegetables-fruit/gourd-drumstick" },
    ],
  },
  {
    id: 2,
    name: "Beverages",
    icon: <FaWineBottle className="text-blue-500" />, // Changed icon
    link: "/categories/beverages",
    subcategories: [],
  },
  {
    id: 3,
    name: "Meats & Seafood",
    icon: <FaFish className="text-red-500" />, // Changed icon
    link: "/categories/meats-seafood",
    subcategories: [],
  },
];

export const infoCards = [
    {
      icon: <FaShippingFast />,
      title: "Free Shipping",
      description: `Free shipping on all Nigeria order or order above ${formatPrice(1000000)}`,
    },
    {
      icon: <FaHandsHelping />,
      title: "24x7 Support",
      description: "Contact us 24 hours a day, 7 days a week",
    },
    {
      icon: <FaUndo />,
      title: "30 Days Return",
      description: "Simply return it within 30 days for an exchange",
    },
    {
      icon: <FaLock />,
      title: "Payment Secure",
      description: "Contact us 24 hours a day, 7 days a week",
    },
  ];

  export const vendors = [
    {
      name: "Puma",
      products: 154,
      sales: 954,
      rating: 4,
      logo: "/images/puma-logo.jpg", // Replace with actual logo URL
      items: [
        "/images/puma-product1.jpg", // Replace with actual product images
        "/images/puma-product2.png",
        "/images/puma-product3.jpg",
        "/images/puma-product4.jpg",
      ],
    },
    {
      name: "Puma",
      products: 154,
      sales: 954,
      rating: 4,
      logo: "/images/puma-logo.jpg", // Replace with actual logo URL
      items: [
        "/images/puma-product1.jpg", // Replace with actual product images
        "/images/puma-product2.png",
        "/images/puma-product3.jpg",
        "/images/puma-product4.jpg",
      ],
    },
    {
      name: "Puma",
      products: 154,
      sales: 954,
      rating: 4,
      logo: "/images/puma-logo.jpg", // Replace with actual logo URL
      items: [
        "/images/puma-product1.jpg", // Replace with actual product images
        "/images/puma-product2.png",
        "/images/puma-product3.jpg",
        "/images/puma-product4.jpg",
      ],
    },
    {
      name: "Puma",
      products: 154,
      sales: 954,
      rating: 4,
      logo: "/images/puma-logo.jpg", // Replace with actual logo URL
      items: [
        "/images/puma-product1.jpg", // Replace with actual product images
        "/images/puma-product2.png",
        "/images/puma-product3.jpg",
        "/images/puma-product4.jpg",
      ],
    },
    {
      name: "Puma",
      products: 154,
      sales: 954,
      rating: 4,
      logo: "/images/puma-logo.jpg", // Replace with actual logo URL
      items: [
        "/images/puma-product1.jpg", // Replace with actual product images
        "/images/puma-product2.png",
        "/images/puma-product3.jpg",
        "/images/puma-product4.jpg",
      ],
    },
  ];