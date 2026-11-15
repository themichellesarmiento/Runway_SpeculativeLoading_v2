import HeroCard from "@/components/HeroCard";
import Link from "next/link";

const Home =()=>{
  return (
    <div className="-mx-6 md:-mx-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-2">
        <HeroCard imageSrc="/images/aero_glide_green_hero.jpg" alt="Runway sneakers, front view" title="New In" name="Aero Glide" />
        <HeroCard imageSrc="/images/trail_runner_hero.jpg" alt="Runway sneakers, side view" title="Just Landed" name="Trail Runner" />
      </div>

      <Link
        href="/products"
        className="group relative mt-2 flex flex-col items-center justify-center text-center bg-accent-two text-background overflow-hidden py-20 px-6">
        <p className="text-lg font-semibold tracking-widest uppercase text-accent-three mb-3">
          Limited time
        </p>
        <h2 className="text-5xl md:text-6xl font-bold mb-6">Sale</h2>
        <span className="text-lg inline-flex items-center gap-2 rounded-full bg-background text-primary font-semibold px-6 py-3 group-hover:bg-accent-three transition-colors">
          Shop now
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </Link>
    </div>
  );
}

export default Home;