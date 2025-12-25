import { Product } from './product';
import { UserReview } from './user-review';

const review1: UserReview = {
  id: 'rev_001A',
  productId: 'P001',
  userName: 'AstroNaut_88',
  userImageUrl: 'https://example.com/images/avatars/astronaut88.jpg',
  rating: 5,
  title: 'Absolutely Essential for Stargazing!',
  comment:
    "This new telescope is a game-changer. Crystal clear optics and the automated tracking is flawless. I spotted Jupiter's moons on the first night! Highly recommend for amateur astronomers.",
  reviewDate: new Date('2025-11-20T10:30:00Z'),
};

// --- Sample Review 2 ---
const review2: UserReview = {
  id: 'rev_002B',
  productId: 'P002',
  userName: 'BookwormBeth',
  userImageUrl: 'https://example.com/images/avatars/beth_reads.png',
  rating: 4,
  title: 'Great E-Reader, Minor Software Glitches',
  comment:
    'The screen quality is perfect for reading for hours, and the battery life is insane. Dropped one star because the syncing occasionally freezes, but a quick restart always fixes it.',
  reviewDate: new Date('2025-12-05T15:45:00Z'),
};

// --- Sample Review 3 ---
const review3: UserReview = {
  id: 'rev_003C',
  productId: 'P003',
  userName: 'ChefAntoine',
  userImageUrl: 'https://example.com/images/avatars/antoine_chef.jpg',
  rating: 2,
  title: 'Disappointing Quality for the Price',
  comment:
    'The induction cooktop heats unevenly, and the coating on the surface is already showing wear after only a month of light use. Expected better durability from a premium brand.',
  reviewDate: new Date('2025-12-24T09:00:00Z'),
};

const product1: Product = {
  id: 'P001',
  name: 'Premium Wireless Headphones',
  description:
    'Experience crystal-clear audio with noise-cancelling technology and long-lasting battery life.',
  price: 199.99,
  imageUrl: 'https://example.com/images/headphones.jpg',
  rating: 4.5,
  reviewCount: 1500,
  inStock: true,
  category: 'Electronics',
  reviews: [review1],
};

const product2: Product = {
  id: 'P002',
  name: 'Organic Cotton T-Shirt',
  description: 'A comfortable, sustainable, and lightweight t-shirt made from 100% organic cotton.',
  price: 29.5,
  imageUrl: 'https://example.com/images/tshirt.jpg',
  rating: 4.8,
  reviewCount: 520,
  inStock: true,
  category: 'Apparel',
  reviews: [review2],
};

const product3: Product = {
  id: 'P003',
  name: 'Stainless Steel Water Bottle (1L)',
  description: 'Keeps drinks cold for 24 hours and hot for 12. Eco-friendly and leak-proof.',
  price: 34.99,
  imageUrl: 'https://example.com/images/waterbottle.jpg',
  rating: 4.2,
  reviewCount: 880,
  inStock: false, // Example of an out-of-stock item
  category: 'Home Goods',
  reviews: [review3],
};

export const productData = [product1, product2, product3];
