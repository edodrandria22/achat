import FormationCard from "../components/formations/FormationCard";
import { formations } from "../data/formation";
import Footer from "../components/Footer";

export default function FormationsPage() {
  return (
    <main className="font-sans text-gray-800 bg-[#FDF9F7] min-h-screen">
      {/* HERO PAGE FORMATIONS */}
     

      {/* LISTE DES FORMATIONS */}
      <section id="formations" className="px-8 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-gray-500">
                Catalogue complet
              </span>

              <h2 className="text-3xl font-serif mt-2">
                Choisissez la formation qui vous correspond
              </h2>
            </div>

            <p className="text-sm text-gray-500">
              {formations.length} formations disponibles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {formations.map((formation) => (
              <FormationCard
                key={formation.title}
                formation={formation}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}