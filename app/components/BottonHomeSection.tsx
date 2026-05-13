import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Gift,
  Headphones,
  LockKeyhole,
  ShoppingCart,
  Star,
  Users,
} from "lucide-react";

const products = [
  {
    name: "Kit Prothésiste",
    category: "Ongulaire",
    price: "89.90€",
    image: "/images/boutique/kit_prothesiste.png",
  },
  {
    name: "Kit Cil à Cil",
    category: "Complet",
    price: "69.90€",
    image: "/images/boutique/kit_cil_a_cil.png",
  },
  {
    name: "Lampe UV/LED",
    category: "Professionnelle",
    price: "49.90€",
    image: "/images/boutique/lampe_uv_led.png",
  },
];

const instagramImages = [
  "/images/instagram/insta-1.png",
  "/images/instagram/insta-2.png",
  "/images/instagram/insta-3.png",
  "/images/instagram/insta-4.png",
  "/images/instagram/insta-5.png",
  "/images/instagram/insta-6.png",
  "/images/instagram/insta-7.png",
];

export default function BottomHomeSection() {
  return (
    <>
      {/* Avantages rapides */}
      <section className="bg-white border-y border-[#F1DEDA]">
        <div className="max-w-7xl mx-auto px-8 py-5 grid grid-cols-2 md:grid-cols-5 gap-4 text-xs md:text-sm text-gray-600">
          <div className="flex items-center gap-2 justify-center">
            <LockKeyhole className="w-4 h-4 text-[#C47B7B]" />
            Paiement en 3x sans frais
          </div>

          <div className="flex items-center gap-2 justify-center">
            <Gift className="w-4 h-4 text-[#C47B7B]" />
            Kit de démarrage inclus
          </div>

          <div className="flex items-center gap-2 justify-center">
            <Headphones className="w-4 h-4 text-[#C47B7B]" />
            Support après formation
          </div>

          <div className="flex items-center gap-2 justify-center">
            <Users className="w-4 h-4 text-[#C47B7B]" />
            Groupe privé d’entraide
          </div>

          <div className="flex items-center gap-2 justify-center">
            <CheckCircle2 className="w-4 h-4 text-[#C47B7B]" />
            Accès à vie aux supports
          </div>
        </div>
      </section>

      {/* Résultats + boutique + pourquoi nous choisir */}
      <section className="px-8 py-16 bg-[#FDF9F7]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Résultats réels */}
          <div className="lg:col-span-4">
            <span className="text-xs font-bold tracking-widest uppercase text-gray-500">
              Résultats réels
            </span>

            <h2 className="text-2xl font-serif mt-2 mb-6">
              Elles ont changé de vie grâce à nos formations
            </h2>

           <div className="relative h-56 rounded-xl overflow-hidden bg-[#F8EBE6] shadow-sm">
              {/* Image Avant */}
              <div className="absolute inset-y-0 left-0 w-1/2">
                <Image
                  src="/images/resultats/resultat_avant.png"
                  alt="Résultat avant prothésiste ongulaire"
                  fill
                  quality={100}
                  unoptimized
                  sizes="(max-width: 768px) 50vw, 320px"
                  className="object-cover object-center"
                />
              </div>

              <div className="absolute inset-y-0 right-0 w-1/2">
                <Image
                  src="/images/resultats/resultat_apres.png"
                  alt="Résultat après prothésiste ongulaire"
                  fill
                  quality={100}
                  unoptimized
                  sizes="(max-width: 768px) 50vw, 320px"
                  className="object-cover object-center"
                />
              </div>
              {/* Ligne de séparation */}
              <div className="absolute inset-y-0 left-1/2 w-[2px] bg-white z-10" />

              {/* Icône centrale */}
              <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 bg-white w-9 h-9 rounded-full flex items-center justify-center shadow">
                ↔
              </div>

              {/* Texte Avant */}
              <span className="absolute left-3 bottom-3 z-20 text-white text-xs font-medium">
                Avant
              </span>

              {/* Texte Après */}
              <span className="absolute right-3 bottom-3 z-20 text-white text-xs font-medium">
                Après
              </span>
            </div>

            <div className="flex items-center justify-between mt-6">
              <button className="border border-gray-200 bg-white px-4 py-2 rounded-md text-sm hover:bg-gray-50 transition flex items-center">
                Voir tous les témoignages
                <ChevronRight className="w-4 h-4 ml-2" />
              </button>

              <div className="hidden sm:flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((item) => (
                    <div
                      key={item}
                      className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"
                    />
                  ))}
                </div>

                <p className="text-xs text-gray-500">
                  <span className="font-bold text-gray-800">+2500</span> élèves
                  satisfaites
                </p>
              </div>
            </div>
          </div>

          {/* Boutique */}
          <div className="lg:col-span-5">
            <span className="text-xs font-bold tracking-widest uppercase text-gray-500">
              Boutique professionnelle
            </span>

            <h2 className="text-2xl font-serif mt-2 mb-6">
              Tout le matériel pour réussir
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {products.map((product) => (
                  <div
                    key={product.name}
                    className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm"
                  >
                    <div className="relative h-40 mb-4 rounded-lg overflow-hidden bg-[#F8EBE6]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        quality={100}
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 240px"
                        className="object-contain object-center p-2"
                      />
                    </div>

                    <h3 className="font-semibold text-sm">{product.name}</h3>

                    <p className="text-xs text-gray-500 mb-2">
                      {product.category}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">{product.price}</span>

                      <button className="w-8 h-8 border border-gray-200 rounded-md flex items-center justify-center hover:bg-gray-50 transition">
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            <div className="flex justify-center mt-6">
              <Link
                href="/boutique"
                className="border border-gray-300 bg-white px-8 py-3 rounded-md text-sm hover:bg-gray-50 transition inline-flex items-center justify-center"
              >
                Voir toute la boutique
              </Link>
            </div>
          </div>

          {/* Pourquoi nous choisir */}
          <div className="lg:col-span-3 bg-[#F8EBE6] rounded-2xl p-8">
            <span className="text-xs font-bold tracking-widest uppercase text-gray-500">
              Pourquoi nous choisir ?
            </span>

            <ul className="space-y-4 mt-6 text-sm">
              {[
                "Formations 100% pratiques",
                "Format intensif & efficace",
                "Petits groupes",
                "Formatrices expérimentées",
                "Certification incluse",
                "Suivi personnalisé",
                "Réservée en plusieurs fois",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C47B7B] mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-8 w-full bg-[#C47B7B] text-white py-3 rounded-md text-sm font-medium hover:bg-[#b06a6a] transition flex items-center justify-center"
            >
              Réserver un appel
              <ChevronRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bandeau formation */}
      <section className="bg-[#EFB6B6] px-8 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold tracking-widest uppercase text-gray-700">
              2 jours pour changer ton avenir
            </span>

            <h2 className="text-4xl md:text-5xl font-serif mt-3 mb-4">
              Formation Prothésiste Ongulaire
            </h2>

            <div className="flex items-end gap-3 mb-6">
              <span className="text-5xl font-serif">300€</span>
              <span className="text-sm text-gray-700 mb-2">
                au lieu de 350€
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-5">
              <button className="bg-black text-white px-7 py-3 rounded-md text-sm font-medium hover:bg-gray-800 transition">
                Réserver maintenant
              </button>

              <div className="flex items-center gap-4 text-sm text-gray-700">
                <span>Support inclus</span>
                <span>Certification</span>
              </div>
            </div>

            <p className="text-xs text-gray-700">
              Places limitées par session, 15 personnes max.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-3 gap-4">
            {[
              "/images/cta/formation-salle.png",
              "/images/cta/ongles-formation-1.png",
              "/images/cta/ongles-formation-2.png",
            ].map((image, index) => (
              <div
                key={image}
                className="relative h-44 rounded-xl overflow-hidden bg-white/40 shadow-sm"
              >
                <Image
                  src={image}
                  alt={`Formation prothésiste ongulaire ${index + 1}`}
                  fill
                  quality={100}
                  unoptimized
                  sizes="220px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-1 flex justify-center">
            <div className="w-32 h-32 rounded-full bg-white flex flex-col items-center justify-center text-center shadow-sm">
              <Star className="w-5 h-5 text-[#C47B7B] mb-1" />
              <span className="text-3xl font-serif">-50€</span>
              <span className="text-xs text-gray-500">jusqu’au 30 juin</span>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="px-8 py-12 bg-[#FDF9F7]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-3">
            <span className="text-xs font-bold tracking-widest uppercase text-gray-500">
              Suivez-nous sur Instagram
            </span>

            <h2 className="text-2xl font-serif mt-2">@klbeauty.academy</h2>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
            {instagramImages.map((image, index) => (
              <div
                key={image}
                className="relative h-28 rounded-lg overflow-hidden bg-[#F8EBE6]"
              >
                <Image
                  src={image}
                  alt={`Publication Instagram ${index + 1}`}
                  fill
                  quality={100}
                  sizes="140px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}