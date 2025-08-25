'use client';

import { cn } from '@/utils/cn';
import {
  Footprints,
  Glasses,
  Briefcase,
  Shirt,
  ShoppingBasket,
  Hand,
  Venus,
} from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const categories = [
  {
    name: 'All',
    icon: <ShoppingBasket className="w-4 h-4" />,
    slug: 'all',
  },
  {
    name: 'T-shirts',
    icon: <Shirt className="w-4 h-4" />,
    slug: 't-shirts',
  },
  {
    name: 'Shoes',
    icon: <Footprints className="w-4 h-4" />,
    slug: 'shoes',
  },
  {
    name: 'Accessories',
    icon: <Glasses className="w-4 h-4" />,
    slug: 'accessories',
  },
  {
    name: 'Bags',
    icon: <Briefcase className="w-4 h-4" />,
    slug: 'bags',
  },
  {
    name: 'Dresses',
    icon: <Venus className="w-4 h-4" />,
    slug: 'dresses',
  },
  {
    name: 'Jackets',
    icon: <Shirt className="w-4 h-4" />,
    slug: 'jackets',
  },
  {
    name: 'Gloves',
    icon: <Hand className="w-4 h-4" />,
    slug: 'gloves',
  },
];

function Catagories() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const selectedCategory = searchParams.get('category');

  function handleCategoryChange(slug: string | null) {
    const params = new URLSearchParams(searchParams);
    params.set('category', slug || 'all');
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }
  return (
    <div className=" grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 p-2 rounded-lg mb-4 text-sm mt-8">
      {categories.map(item => (
        <div
          className={cn(
            'flex items-center justify-center px-2 py-1 gap-2 bg-gray-50 rounded-md cursor-pointer text-gray-400',
            {
              'bg-yellow-100 text-gray-600': item.slug == selectedCategory,
            }
          )}
          key={item.name}
          onClick={() => handleCategoryChange(item.slug)}
        >
          {item.icon}
          {item.name}
        </div>
      ))}
    </div>
  );
}

export default Catagories;
