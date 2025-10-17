import { BiCategory } from "react-icons/bi";
import { IMAGES } from "./images";

export const sidebarContact = [
  {
    label: "Dashboard",
    icon: IMAGES.DASHBOARD,
    activeIcon: IMAGES.DASHBOARDACTIVE,
    path: "/",
  },
  {
    label: "All Products",
    icon: IMAGES.PRODUCTICON,
    activeIcon: IMAGES.PRODUCTICONACTIVE,
    path: "/products",
  },
  {
    label: "Order List",
    icon: IMAGES.LISTICON,
    activeIcon: IMAGES.LISTICONACTIVE,
    path: "/ordersList",
  },
  {
    label: "Category",
    icon: IMAGES.CATEGORYICON,
    activeIcon: IMAGES.CATEGORYICONACTIVE,
    path: "/category",
  },
  {
    label: "In-app Users",
    icon: "users-icon",
    isDropdown: true,
    children: [
      {
        label: "Buyers",
        icon: IMAGES.PROFILEICON,
        activeIcon: IMAGES.PROFILEICONACTIVE,
        path: "/buyersList",
      },
      {
        label: "Sellers",
        icon: IMAGES.SELERICON,
        activeIcon: IMAGES.SELERICONACTIVE,
        path: "/sellersList",
      },
    ],
  },
  {
    label: "KYC",
    icon: "kyc-icon",
    isDropdown: true,
    children: [
      {
        label: "Pending Approval",
        icon: IMAGES.SELERICON,
        activeIcon: IMAGES.SELERICONACTIVE,
        path: "/kyc/pendingAprovals",
      },
      {
        label: "Approved",
        icon: IMAGES.TICKICON,
        activeIcon: IMAGES.TICKICONACTIVE,
        path: "/kyc/approved",
      },
      {
        label: "Declined",
        icon: IMAGES.CANCELICON,
        activeIcon: IMAGES.CANCELICONACTIVE,
        path: "/kyc/declined",
      },
    ],
  },
  {
    label: "Profile",
    icon: IMAGES.PROFILEICON,
    activeIcon: IMAGES.PROFILEICONACTIVE,
    path: "/profile",
  },
];

export const ordersAnalaticsCards = [
  {
    title: "Total Oders ",
    icon: IMAGES.BAGICON,
    price: "₹126.500",
    percentage: "34.7%"
  },
  {
    title: "Escrow",
    icon: IMAGES.CASHPAYMENT,
    price: "₹126.500",
    percentage: "34.7%"
  },
  {
    title: "Completed Orders",
    icon: IMAGES.COMPLETEDORDERS,
    price: "₹126.500",
    percentage: "34.7%"
  },
  {
    title: "Disputed",
    icon: IMAGES.DISPUTE,
    price: "₹126.500",
    percentage: "34.7%"
  },
]

export const bestSallers = [
  {
    icon: IMAGES.BESTSALERSAVATAR,
    name: "Lorem Ipsum",
    price: "₹126.50",
    sales: "999 sales"
  },
  {
    icon: IMAGES.BESTSALERSAVATAR,
    name: "Lorem Ipsum",
    price: "₹126.50",
    sales: "999 sales"
  },
  {
    icon: IMAGES.BESTSALERSAVATAR,
    name: "Lorem Ipsum",
    price: "₹126.50",
    sales: "999 sales"
  },

]

export const orders = [
  { id: "#25426", date: "Nov 8th, 2023", customer: "Kavin", status: "Delivered", amount: "₹200.00" },
  { id: "#25425", date: "Nov 7th, 2023", customer: "Komael", status: "Canceled", amount: "₹200.00" },
  { id: "#25424", date: "Nov 6th, 2023", customer: "Nikhil", status: "Delivered", amount: "₹200.00" },
  { id: "#25423", date: "Nov 5th, 2023", customer: "Shivam", status: "Canceled", amount: "₹200.00" },
  { id: "#25422", date: "Nov 4th, 2023", customer: "Shadab", status: "Delivered", amount: "₹200.00" },
  { id: "#25421", date: "Nov 2nd, 2023", customer: "Yogesh", status: "Delivered", amount: "₹200.00" },
];

export const batteryData = [
  {
    id: 1,
    name: "Alpha Battery",
    category: "Battery",
    price: "₹154.99",
    status: "Pending",
    summary: "  ",
    image: IMAGES.PRODUCT
  },
  {
    id: 2,
    name: "PowerCell X",
    category: "Battery",
    price: "₹199.00",
    status: "Rejected",
    summary: "Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.",
    image: IMAGES.PRODUCT
  },
  {
    id: 3,
    name: "TurboCharge",
    category: "Battery",
    price: "₹120.50",
    status: "Pending",
    summary: "Compact design with powerful output.",
    image: IMAGES.PRODUCT
  },
  {
    id: 4,
    name: "VoltPro",
    category: "Battery",
    price: "₹275.25",
    status: "Rejected",
    summary: "Reliable energy solution for vehicles.",
    image: IMAGES.PRODUCT
  },
  {
    id: 5,
    name: "MaxEnergy",
    category: "Battery",
    price: "₹145.70",
    status: "Pending",
    summary: "Advanced technology and safety features.",
    image: IMAGES.PRODUCT
  },
  {
    id: 6,
    name: "EcoBattery",
    category: "Battery",
    price: "₹178.20",
    status: "Rejected",
    summary: "Ideal for backup power systems.",
    image: IMAGES.PRODUCT
  },
  {
    id: 7,
    name: "LionVolt",
    category: "Battery",
    price: "₹230.00",
    status: "Pending",
    summary: "Lightweight and maintenance-free.",
    image: IMAGES.PRODUCT
  },
  {
    id: 8,
    name: "SparkCell",
    category: "Battery",
    price: "₹260.75",
    status: "Rejected",
    summary: "Extended warranty and premium quality.",
    image: IMAGES.PRODUCT
  },
  {
    id: 9,
    name: "VoltPro",
    category: "Battery",
    price: "₹199.95",
    status: "Pending",
    summary: "Compact design with powerful output.",
    image: IMAGES.PRODUCT
  },
  {
    id: 10,
    name: "PowerCell X",
    category: "Battery",
    price: "₹112.45",
    status: "Rejected",
    summary: "Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.",
    image: IMAGES.PRODUCT
  },
  {
    id: 11,
    name: "PowerCell X",
    category: "Battery",
    price: "₹112.45",
    status: "Rejected",
    summary: "Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.",
    image: IMAGES.PRODUCT
  },
  {
    id: 12,
    name: "PowerCell X",
    category: "Battery",
    price: "₹112.45",
    status: "Rejected",
    summary: "Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.",
    image: IMAGES.PRODUCT
  },
  {
    id: 13,
    name: "PowerCell X",
    category: "Battery",
    price: "₹112.45",
    status: "Rejected",
    summary: "Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.Environmentally friendly and efficient.",
    image: IMAGES.PRODUCT
  },
  {
    id: 14,
    name: "PowerCell X",
    category: "Battery",
    price: "₹112.45",
    status: "Rejected",
    summary: "High performance battery for long-lasting use.",
    image: IMAGES.PRODUCT
  },
];

export const purchases = [
  {
    id: "#25426",
    date: "Nov 8th, 2023",
    customer: "Kavin",
    status: "Completed",
    amount: "Rs:200.00",
  },
  {
    id: "#25425",
    date: "Nov 7th, 2023",
    customer: "Komael",
    status: "Pending",
    amount: "Rs:20000",
  },
  {
    id: "#25425",
    date: "Nov 7th, 2023",
    customer: "Komael",
    status: "Pending",
    amount: "Rs:20000",
  },
  {
    id: "#25425",
    date: "Nov 7th, 2023",
    customer: "Komael",
    status: "Pending",
    amount: "Rs:20000",
  },
  {
    id: "#25424",
    date: "Nov 6th, 2023",
    customer: "Nikhil",
    status: "Completed",
    amount: "Rs:200.00",
  },
  {
    id: "#25424",
    date: "Nov 6th, 2023",
    customer: "Nikhil",
    status: "Completed",
    amount: "Rs:200.00",
  },
  {
    id: "#25423",
    date: "Nov 5th, 2023",
    customer: "Shivam",
    status: "Disputed",
    amount: "Rs:2000",
  },
  {
    id: "#25423",
    date: "Nov 5th, 2023",
    customer: "Shivam",
    status: "Disputed",
    amount: "Rs:2000",
  },
  {
    id: "#25422",
    date: "Nov 4th, 2023",
    customer: "Shafdab",
    status: "Completed",
    amount: "Rs:200",
  },
  {
    id: "#25421",
    date: "Nov 2nd, 2023",
    customer: "Yogesh",
    status: "Completed",
    amount: "Rs:20000",
  },
  {
    id: "#25423",
    date: "Nov 1st, 2023",
    customer: "Sunita",
    status: "Pending",
    amount: "Rs:2000",
  },
  {
    id: "#25421",
    date: "Nov 1st, 2023",
    customer: "Priyanka",
    status: "Completed",
    amount: "Rs:20000",
  },
];


export const customer_data = {
  name: 'Randhir Kumar',
  location: 'Karachi, Pakistan',
  years: 2,
  address: 'Panapur langa, Hajipur, Karachi 844124, Pakistan',
  email: 'randhirppl@gmail.com',
  phone: '+92 8804789764',
  kycStatus: 'Pending',
  orders: [
    { id: '#23534D', date: 'May 25, 3:12 PM', status: 'Pending', price: 'Rs 200,000' },
    { id: '#12512B', date: 'May 10, 2:00 PM', status: 'Completed', price: 'Rs 200,000' },
    { id: '#23534D', date: 'April 18, 8:00 AM', status: 'Pending', price: 'Rs 200,000' },
    { id: '#76543E', date: 'April 12, 8:00 AM', status: 'Completed', price: 'Rs 200,000' },
    { id: '#51323C', date: 'April 10, 4:12 PM', status: 'Completed', price: 'Rs 200,000' },
  ],
};

