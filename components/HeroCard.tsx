import Link from "next/link"

interface HeroCardProps {
  imageSrc: string,
  alt: string,
  title: string,
  name: string
}

const HeroCard = ({ imageSrc, title, name, alt }: HeroCardProps) => {
  return (
    <Link
      href="/products"
      className="group relative aspect-4/5 md:aspect-3/4 overflow-hidden bg-accent-one">
      <img src={imageSrc}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-linear-to-t from-primary/60 via-transparent to-transparent" />
      <div className="absolute bottom-6 left-6 text-background">
        <p className="text-lg font-semibold tracking-widest uppercase opacity-70 mb-1">{title}</p>
        <p className="text-4xl md:text-5xl text-primary font-bold">{name}</p>
      </div>
    </Link>
  )
}

export default HeroCard;