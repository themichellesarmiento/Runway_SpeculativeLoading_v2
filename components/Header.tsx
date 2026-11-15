import Link from "next/link";
import PerfModeToggle from "./Performance/PerformanceModeToggle";

const Header = () => {
  return (
    <header className="bg-accent-two border-b-2 border-primary/80">
      <div className="w-full mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="text-2xl md:text-3xl font-black tracking-wide font-display uppercase">Runway</Link>
        <nav className="flex items-center gap-6 text-lg m:text-xl font-medium">
          <PerfModeToggle/>
          <Link href="/products"
            className="hover:opacity-60 transition-opacity">Shop</Link>
          <Link href="/cart"
            className="rounded-full bg-primary text-background px-4 py-2 hover:bg-accent-three hover:text-primary transition-colors">Cart</Link>
        </nav>
      </div>
    </header>
  )
}

export default Header;