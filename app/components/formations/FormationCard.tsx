import Image from "next/image";
import type { Formation } from "@/app/types/formation";
type FormationCardProps = {
  formation: Formation;
};

export default function FormationCard({ formation }: FormationCardProps) {
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition bg-white flex flex-col">
      <div className="h-40 bg-gray-200 relative overflow-hidden">
        <Image
          src={formation.image}
          alt={formation.alt}
          fill
          quality={100}
          sizes="(max-width: 768px) 100vw, 20vw"
          className="object-cover object-center"
        />

        {formation.badge && (
          <span className="absolute top-2 left-2 bg-[#C47B7B] text-white text-[10px] uppercase font-bold px-2 py-1 rounded">
            {formation.badge}
          </span>
        )}
      </div>

      <div className="p-4 flex-grow flex flex-col">
        <h3 className="font-serif text-lg leading-tight mb-1">
          {formation.title}
        </h3>

        <span className="text-xs text-gray-500 mb-2">
          {formation.duration}
        </span>

        <span className="font-bold text-lg mb-4">
          {formation.price}
        </span>

        <ul className="text-sm text-gray-600 space-y-1 mb-6 flex-grow">
          {formation.features.map((feature) => (
            <li key={feature}>• {feature}</li>
          ))}
        </ul>

        <button className="w-full bg-[#C47B7B] text-white py-2 rounded-md text-sm font-medium hover:bg-[#b06a6a] transition">
          Réserver ma place
        </button>
      </div>
    </div>
  );
}