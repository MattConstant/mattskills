import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 bg-orange-500">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-gray-900">
          MC
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/" aria-label="Home">
            <Image src="/home.png" alt="Logo" width={781} height={393} className="h-13 w-25" />
          </Link>

          <Link href="/about" aria-label="About">
            <Image src="/about.png" alt="Logo" width={781} height={393} className="h-12 w-25" />
          </Link>

          <Link href="/tests" aria-label="Tests">
            <Image src="/about.png" alt="Logo" width={781} height={393} className="h-12 w-25" />
          </Link>
        
        </div>
      </div>
    </nav>
  );
}
