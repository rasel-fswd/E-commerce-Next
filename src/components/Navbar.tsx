import Image from 'next/image';
import Link from 'next/link';
import Searchbar from './Searchbar';
import { Bell, Home, ShoppingCart } from 'lucide-react';

function Navbar() {
  return (
    <nav className=" flex justify-between items-center border-b border-gray-200 p-4 mb-6">
      <Link href="/" className=" flex items-center">
        <Image
          src="/logo.png"
          alt="Logo"
          width={36}
          height={36}
          className=" w-6 h-6 md:h-9 md:w-9"
        />
        <p className=" hidden md:block text-sm font-medium tracking-wider">
          TREND LAMA.
        </p>
      </Link>
      <div className=" flex items-center gap-6">
        <Searchbar />
        <Link href="/">
          <Home className=" h-4 w-4 text-gray-600" />
        </Link>
        <ShoppingCart className=" h-4 w-4 text-gray-600" />
        <Bell className=" h-4 w-4 text-gray-600" />
        <Link href="/login">Sign In</Link>
      </div>
    </nav>
  );
}

export default Navbar;
