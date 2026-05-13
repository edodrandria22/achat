import React from 'react';
import { CheckCircle2, ChevronRight,Star } from 'lucide-react';
import Image from 'next/image';
import FeaturedFormationsSection from './components/formations/FormationSection';
import { formations } from './data/formation';
import BottomHomeSection from './components/BottonHomeSection';
import Footer from './components/Footer';
import Link from "next/link";
export default function Home() {

  return (
    <div className="font-sans text-gray-800 bg-[#FDF9F7]">
      
      {/* 3. SECTION HÉRO */}
      <section className="relative px-8 py-16 md:py-24 bg-[#F8EBE6] overflow-hidden min-h-[620px]">
        {/* Image principale de la fille, comme sur la maquette */}
       <div className="absolute inset-y-0 right-0 hidden md:block w-[58%]">
          <Image
            src="/images/fille-beauty.png"
            alt="Modèle beauté prothésiste ongulaire"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 58vw"
            quality={100}
            className="object-cover object-center"
          />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row relative z-10">
          
          {/* Contenu Texte */}
          <div className="md:w-1/2 space-y-6">
            <span className="text-xs font-bold tracking-widest uppercase text-gray-500">Devenez Experte</span>
            <h1 className="text-5xl md:text-6xl font-serif leading-tight">
              Prothésiste <br />
              <span className="text-[#C47B7B]">Ongulaire</span> & Experte <br />
              Cils
            </h1>
            <p className="text-lg text-gray-700">
              Formations professionnelles 100% pratiques, accessibles et rentables.
            </p>

            {/* Avantages */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-sm py-4">
              <div className="flex items-start space-x-2">
                <CheckCircle2 className="w-5 h-5 text-[#C47B7B] flex-shrink-0" />
                <span>Formations intensives<br/><span className="text-xs text-gray-500">Apprenez vite, maîtrisez l'essentiel</span></span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle2 className="w-5 h-5 text-[#C47B7B] flex-shrink-0" />
                <span>Certification reconnue<br/><span className="text-xs text-gray-500">Attestations à la fin de la formation</span></span>
              </div>
            </div>

            {/* Boutons */}
           <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/formations"
                className="bg-[#C47B7B] text-white px-6 py-3 rounded-md font-medium flex items-center justify-center hover:bg-[#b06a6a] transition"
              >
                Voir nos formations <ChevronRight className="w-4 h-4 ml-2" />
              </Link>

              <Link
                href="/contact"
                className="border border-black px-6 py-3 rounded-md font-medium flex items-center justify-center hover:bg-gray-50 transition"
              >
                📞 Réserver un appel
              </Link>
            </div>

            {/* Preuve Sociale */}
            <div className="flex items-center space-x-4 pt-6">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-300"></div>
                ))}
              </div>
              <div>
                <div className="flex text-yellow-400 text-sm">
                  <Star className="w-4 h-4" fill="currentColor" />
                  <Star className="w-4 h-4" fill="currentColor" />
                  <Star className="w-4 h-4" fill="currentColor" />
                  <Star className="w-4 h-4" fill="currentColor" />
                  <Star className="w-4 h-4" fill="currentColor" />
                  <span className="text-black ml-2 font-bold">4.9/5</span>
                </div>
                <div className="text-xs text-gray-500">+2500 élèves déjà formées avec succès</div>
              </div>
            </div>
          </div>

          {/* Image visible sur mobile */}
          <div className="md:hidden relative mt-10 h-[430px] rounded-2xl overflow-hidden shadow-sm">
            <Image
              src="/images/fille-beauty.png"
              alt="Modèle beauté prothésiste ongulaire"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Cartes flottantes sur l'image */}
          <div className="hidden md:block md:w-1/2 relative min-h-[420px]">
            <div className="absolute right-0 top-0 space-y-3">
              <div className="bg-white/80 backdrop-blur-md px-5 py-4 rounded-xl shadow-md w-36">
                <p className="text-2xl font-serif text-[#C47B7B]">+2500</p>
                <p className="text-xs text-gray-500">Élèves formées</p>
              </div>
              <div className="bg-white/80 backdrop-blur-md px-5 py-4 rounded-xl shadow-md w-36">
                <p className="text-2xl font-serif text-[#C47B7B]">98%</p>
                <p className="text-xs text-gray-500">Taux de satisfaction</p>
              </div>
              <div className="bg-white/80 backdrop-blur-md px-5 py-4 rounded-xl shadow-md w-36">
                <p className="text-2xl font-serif text-[#C47B7B]">100%</p>
                <p className="text-xs text-gray-500">De réussite</p>
              </div>
            </div>

            <div className="absolute right-6 bottom-0 bg-white/85 backdrop-blur-md p-4 rounded-xl shadow-lg w-80">
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-16 rounded-lg overflow-hidden bg-[#F8EBE6]">
                  <Image
                    src="/images/fille-beauty.png"
                    alt="Aperçu formation prothésiste ongulaire"
                    fill
                    sizes="80px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-500 uppercase">Formation Prothésiste Ongulaire</p>
                  <p className="text-sm font-medium">2 jours intensifs</p>
                </div>
              </div>
              <div className="flex justify-between items-end mt-3">
                <span className="text-3xl font-serif">300€</span>
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION FORMATIONS PHARES */}
       <FeaturedFormationsSection formations={formations} />
       <BottomHomeSection />
       <Footer />

    </div>
  );
}
