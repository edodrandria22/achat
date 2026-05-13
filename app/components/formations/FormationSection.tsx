import { ChevronRight } from "lucide-react";
import FormationCard from "./FormationCard";
import type { Formation } from "@/app/types/formation";
import Link from "next/link";
type FeaturedFormationsSectionProps = {
  formations: Formation[];
};

export default function FeaturedFormationsSection({
  formations,
}: FeaturedFormationsSectionProps) {
  return (
    <section className="px-8 py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-gray-500">
              Nos formations phares
            </span>

            <h2 className="text-3xl font-serif mt-2">
              Des formations concrètes pour un métier{" "}
              <span className="text-[#C47B7B]">rentable</span>
            </h2>
          </div>

          <Link
            href="/formations"
            className="hidden md:flex border border-gray-300 px-4 py-2 rounded-md text-sm hover:bg-gray-50 transition items-center"
          >
            Voir toutes les formations <ChevronRight className="w-4 h-4 ml-2" />
          </Link> 
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {formations.map((formation) => (
            <FormationCard
              key={formation.title}
              formation={formation}
            />
          ))}
        </div>
      </div>
    </section>
  );
}