import Image from "next/image";
import Link from "next/link";

export default function DesignConceptsPage() {
  return (
    <main className="bg-ink text-bone">
      <header className="flex flex-wrap items-center justify-between gap-5 border-b border-line px-5 py-5 sm:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
          Visual studies / 9LOVE
        </p>
        <nav aria-label="Design concepts" className="flex gap-5 font-mono text-[10px] uppercase tracking-[0.15em] text-fog">
          <a className="transition hover:text-bone" href="#after-hours">01</a>
          <a className="transition hover:text-bone" href="#acid-ritual">02</a>
          <a className="transition hover:text-bone" href="#archive">03</a>
        </nav>
      </header>

      <section id="after-hours" className="relative isolate overflow-hidden">
        <Image
          src="/lookbook/lookbook-1.jpg"
          alt="Friends wearing 9LOVE hoodies in a low-lit room"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/35 to-black/10" />
        <div className="mx-auto flex min-h-[82svh] w-full max-w-[1400px] flex-col items-start justify-end px-5 pb-12 pt-16 sm:px-10 sm:pb-16 lg:px-16">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
            01 / After Hours
          </p>
          <p className="font-serif text-2xl italic text-white/75 sm:text-3xl">two nines, held together.</p>
          <h1 className="mt-3 font-display text-6xl font-black leading-[0.88] sm:text-7xl md:text-8xl lg:text-9xl">
            <span className="block">WORN</span>
            <span className="block max-w-full whitespace-nowrap text-base min-[360px]:text-3xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">AFTER DARK</span>
          </h1>
          <Link href="/shop" className="mt-7 inline-flex min-h-12 items-center bg-white px-6 text-xs font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-white/80">
            Shop the drop <span className="ml-4" aria-hidden="true">→</span>
          </Link>
        </div>
        <span className="absolute bottom-5 right-5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/60 sm:right-10">9LOVE / 2026</span>
      </section>

      <section id="acid-ritual" className="grid min-h-[82svh] bg-[#d8ff3f] text-[#111] lg:grid-cols-2">
        <div className="relative flex min-h-[34rem] flex-col items-start justify-center px-5 py-16 sm:px-10 lg:px-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em]">02 / Acid Ritual</p>
          <h2 className="mt-8 font-display text-4xl font-black leading-[0.82] min-[360px]:text-5xl sm:text-8xl lg:text-9xl">
            NO<br />SOFT<br />EDGES
          </h2>
          <p className="mt-7 max-w-xs text-sm leading-6">A louder, graphic-first drop for the ones who make their own rules.</p>
          <Link href="/shop" className="mt-8 inline-flex min-h-12 items-center bg-[#111] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#333]">
            Find your piece <span className="ml-4" aria-hidden="true">→</span>
          </Link>
          <span className="absolute bottom-5 left-5 font-mono text-[9px] uppercase tracking-[0.2em] sm:left-10 lg:left-16">9LOVE / 09—09</span>
        </div>
        <div className="relative min-h-[28rem] overflow-hidden bg-[#f2f1ed] lg:min-h-full">
          <Image
            src="/products/graphic-tee.webp"
            alt="Fear Nothing graphic tee"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain p-8 sm:p-14 lg:p-16"
          />
          <span className="absolute right-5 top-5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#111]/60 sm:right-10 sm:top-10">Fear Nothing / 001</span>
        </div>
      </section>

      <section id="archive" className="grid min-h-[82svh] min-w-0 bg-[#e7e8e7] text-[#151515] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative order-2 min-h-[28rem] min-w-0 overflow-hidden bg-white lg:order-1 lg:min-h-full">
          <Image
            src="/products/heartmark-hoodie-noir.jpg"
            alt="9LOVE Heartmark Hoodie in Noir"
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-contain p-8 sm:p-14 lg:p-16"
          />
          <span className="absolute bottom-5 left-5 font-mono text-[9px] uppercase tracking-[0.2em] text-black/60 sm:bottom-10 sm:left-10">Product study / 001</span>
        </div>
        <div className="relative order-1 flex min-h-[34rem] min-w-0 flex-col items-start justify-center px-5 py-16 sm:px-10 lg:order-2 lg:px-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8e2828]">03 / The Archive</p>
          <h2 className="mt-8 font-display text-xl font-black leading-[0.9] min-[400px]:text-3xl sm:text-6xl md:text-7xl lg:text-3xl xl:text-5xl">
            THE<br />HEARTMARK<br />HOODIE
          </h2>
          <p className="mt-7 max-w-sm text-sm leading-6 text-[#505050]">
            One mark. Heavyweight fleece. Made to stay in rotation.
          </p>
          <Link href="/shop" className="mt-8 inline-flex min-h-12 items-center border border-[#151515] px-6 text-xs font-semibold uppercase tracking-[0.16em] transition hover:bg-[#151515] hover:text-white">
            View the collection <span className="ml-4" aria-hidden="true">→</span>
          </Link>
          <span className="absolute bottom-5 right-5 font-mono text-[9px] uppercase tracking-[0.2em] text-black/50 sm:bottom-10 sm:right-10">9LOVE / EST. 2026</span>
        </div>
      </section>

    </main>
  );
}