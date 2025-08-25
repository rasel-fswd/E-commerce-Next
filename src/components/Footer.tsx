import Image from 'next/image';
import Link from 'next/link';

function Footer() {
  return (
    <div className=" mt-16 flex flex-col gap-8 md:gap-0 items-center md:flex-row md:items-start md:justify-between p-8 bg-gray-800 rounded-lg text-gray-100">
      <div className=' flex flex-col gap-4 items-center'>
        <Link href="/" className=" flex items-center">
          <Image
            src="/logo.png"
            alt="Logo"
            width={36}
            height={36}
            className=" w-6 h-6 md:h-9 md:w-9"
          />
          <p className=" hidden md:block text-sm font-medium tracking-wider text-white">
            TREND LAMA.
          </p>
        </Link>
        <p className=' text-sm text-gray-400'>&copy;2025 Trendlama.</p>
        <p className=' text-sm text-gray-400'>All rights reserved.</p>
      </div>
      <div className=' flex flex-col gap-4 items-center text-sm text-gray-400'>
        <p className=' text-amber-50'>Links</p>
        <Link href='/'>Home</Link>
        <Link href='/'>Contact</Link>
        <Link href='/'>Terms of Service</Link>
        <Link href='/'>Privacy Policy</Link>
      </div>
      <div className=' flex flex-col gap-4 items-center text-sm text-gray-400'>
        <p className=' text-amber-50'>Links</p>
        <Link href='/'>All Products</Link>
        <Link href='/'>New Arrival</Link>
        <Link href='/'>Best Salers</Link>
        <Link href='/'>Sale</Link>
      </div>
      <div className=' flex flex-col gap-4 items-center text-sm text-gray-400'>
        <p className=' text-amber-50'>Links</p>
        <Link href='/'>Home</Link>
        <Link href='/'>Contact</Link>
        <Link href='/'>Terms of Service</Link>
        <Link href='/'>Privacy Policy</Link>
      </div>
    </div>
  );
}

export default Footer;
