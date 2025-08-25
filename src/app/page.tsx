import ProductList from '@/components/ProductList';
import Carousel from '@/components/Carousel';

const images = [
  '/images/carousel-image-1.png',
  'https://images.unsplash.com/photo-1755302436715-e08108972771?q=80&w=2075&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1755366204962-3cb4bc8452b1?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1750779940923-8d6cf0867df7?q=80&w=2071&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1533371452382-d45a9da51ad9?q=80&w=2073&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1729660717279-41603b2c6d2d?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1754206352604-0a4f13ca2a22?q=80&w=2071&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1605378560393-b890db1c687a?q=80&w=1974&auto=format&fit=crop',
];

const Homepage = () => {
  return (
    <div>
      <Carousel images={images} />
      <ProductList />
    </div>
  );
};

export default Homepage;
