import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo-mark.jpg"
            alt="9LOVE heartmark"
            width={34}
            height={34}
            className="rounded-full opacity-90"
          />
          <span className="font-display text-lg font-bold tracking-wide">
            9LOVE
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-fog sm:flex">
          <Link href="/shop" className="transition hover:text-acid">
            Shop
          </Link>
          <Link href="/#story" className="transition hover:text-acid">
            Story
          </Link>
          <Link href="/#lookbook" className="transition hover:text-acid">
            Lookbook
          </Link>
          <Link href="/designs" className="transition hover:text-acid">
            Designs
          </Link>
        </nav>

        <Link
          href="/shop"
          className="border border-acid/50 px-4 py-2 text-xs uppercase tracking-widest2 text-bone transition hover:border-acid hover:bg-acid hover:text-ink"
        >
          Shop now
        </Link>
      </div>
    </header>
  );
}
