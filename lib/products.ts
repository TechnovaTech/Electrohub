export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  image: string;
  brand: string;
  rating: number;
  reviews: number;
  description: string;
  specs: Record<string, string>;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Samsung 55" 4K Smart TV',
    category: 'TV',
    price: 45999,
    originalPrice: 69999,
    image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=500&h=500&fit=crop',
    brand: 'Samsung',
    rating: 4.5,
    reviews: 2540,
    description: 'Crystal clear 4K display with HDR support',
    specs: {
      'Screen Size': '55 inches',
      'Resolution': '4K (3840x2160)',
      'Refresh Rate': '60Hz',
      'HDR': 'Yes',
      'Smart Features': 'Tizen OS',
    },
  },
  {
    id: 2,
    name: 'LG 480L French Door Refrigerator',
    category: 'Fridge',
    price: 125000,
    originalPrice: 165000,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&h=500&fit=crop',
    brand: 'LG',
    rating: 4.3,
    reviews: 890,
    description: 'Energy efficient fridge with ice maker',
    specs: {
      'Capacity': '480 Liters',
      'Energy Rating': '5 Star',
      'Type': 'French Door',
      'Cooling Technology': 'Inverter Compressor',
      'Features': 'Ice Maker, Water Dispenser',
    },
  },
  {
    id: 3,
    name: 'Daikin 1.5 Ton 5-Star Split AC',
    category: 'AC',
    price: 38500,
    originalPrice: 52000,
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&h=500&fit=crop',
    brand: 'Daikin',
    rating: 4.6,
    reviews: 3200,
    description: 'Super cooling technology with low noise',
    specs: {
      'Capacity': '1.5 Ton',
      'Energy Rating': '5 Star',
      'Type': 'Split AC',
      'Cooling Speed': 'Super Cooling',
      'Noise Level': '22 dB',
    },
  },
  {
    id: 4,
    name: 'iPhone 15 Pro Max',
    category: 'Mobile',
    price: 199999,
    originalPrice: 229999,
    image: 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=500&h=500&fit=crop',
    brand: 'Apple',
    rating: 4.8,
    reviews: 8950,
    description: 'Latest flagship phone with A17 Pro chip',
    specs: {
      'Display': '6.7" Super Retina XDR',
      'Processor': 'A17 Pro',
      'RAM': '8GB',
      'Storage': '256GB',
      'Camera': '48MP',
    },
  },
  {
    id: 5,
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Mobile',
    price: 129999,
    originalPrice: 149999,
    image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=500&h=500&fit=crop',
    brand: 'Samsung',
    rating: 4.7,
    reviews: 5670,
    description: 'Powerful flagship with AI features',
    specs: {
      'Display': '6.8" Dynamic AMOLED',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB',
      'Storage': '256GB',
      'Camera': '200MP',
    },
  },
  {
    id: 6,
    name: 'MacBook Pro 16" M3 Max',
    category: 'Laptop',
    price: 279999,
    originalPrice: 319999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop',
    brand: 'Apple',
    rating: 4.9,
    reviews: 2100,
    description: 'Most powerful laptop for creators',
    specs: {
      'Display': '16" Liquid Retina XDR',
      'Processor': 'M3 Max',
      'RAM': '36GB Unified',
      'Storage': '1TB SSD',
      'Battery': 'Up to 18 hours',
    },
  },
  {
    id: 7,
    name: 'Dell XPS 15 i7',
    category: 'Laptop',
    price: 149999,
    originalPrice: 179999,
    image: 'https://images.unsplash.com/photo-1588872657840-90a53d2b99d5?w=500&h=500&fit=crop',
    brand: 'Dell',
    rating: 4.6,
    reviews: 1540,
    description: 'Premium Windows laptop for professionals',
    specs: {
      'Display': '15.6" 4K OLED',
      'Processor': 'Intel i7 13th Gen',
      'RAM': '32GB',
      'Storage': '512GB NVMe SSD',
      'Graphics': 'NVIDIA RTX 4070',
    },
  },
  {
    id: 8,
    name: 'Philips Air Fryer 6.2L',
    category: 'Kitchen Appliances',
    price: 12999,
    originalPrice: 18999,
    image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd33e3d?w=500&h=500&fit=crop',
    brand: 'Philips',
    rating: 4.4,
    reviews: 4230,
    description: 'Healthier cooking with less oil',
    specs: {
      'Capacity': '6.2 Liters',
      'Power': '1700W',
      'Temperature Range': '75-200°C',
      'Features': 'Digital Display, Timer',
      'Warranty': '2 Years',
    },
  },
  {
    id: 9,
    name: 'Bosch Washing Machine IQ700',
    category: 'Kitchen Appliances',
    price: 79999,
    originalPrice: 109999,
    image: 'https://images.unsplash.com/photo-1559574615-cd4628902249?w=500&h=500&fit=crop',
    brand: 'Bosch',
    rating: 4.5,
    reviews: 2890,
    description: 'Front-load with AI wash system',
    specs: {
      'Capacity': '9kg',
      'Energy Rating': '5 Star',
      'Type': 'Front Load',
      'Motor': 'Digital Inverter',
      'Programs': '24+ Wash Cycles',
    },
  },
  {
    id: 10,
    name: 'Sony WH-1000XM5 Headphones',
    category: 'Mobile',
    price: 29999,
    originalPrice: 39999,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    brand: 'Sony',
    rating: 4.8,
    reviews: 3450,
    description: 'Premium noise cancelling headphones',
    specs: {
      'Driver Size': '40mm',
      'Noise Cancellation': 'Active (ANC)',
      'Battery Life': 'Up to 30 hours',
      'Connection': 'Bluetooth 5.3',
      'Features': 'Touch Controls, Built-in Mic',
    },
  },
];

export const categories = [
  { name: 'TV', icon: '📺' },
  { name: 'Fridge', icon: '❄️' },
  { name: 'AC', icon: '❅' },
  { name: 'Mobile', icon: '📱' },
  { name: 'Laptop', icon: '💻' },
  { name: 'Kitchen Appliances', icon: '🍳' },
];

export const brands = ['Apple', 'Samsung', 'LG', 'Daikin', 'Dell', 'Sony', 'Bosch', 'Philips'];

export const priceRanges = [
  { label: 'Under ₹10,000', min: 0, max: 10000 },
  { label: '₹10,000 - ₹50,000', min: 10000, max: 50000 },
  { label: '₹50,000 - ₹1,00,000', min: 50000, max: 100000 },
  { label: 'Above ₹1,00,000', min: 100000, max: Infinity },
];
