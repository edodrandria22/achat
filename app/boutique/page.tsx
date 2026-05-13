import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";

type Product = {
  name: string;
  category: string;
  price: string;
  oldPrice?: string;
  image: string;
  alt: string;
  badge?: string;
};

const products: Product[] = [
  {
    name: "Kit Prothésiste",
    category: "Ongulaire",
    price: "89.90€",
    oldPrice: "109.90€",
    image: "/images/boutique/kit_prothesiste.png",
    alt: "Kit prothésiste ongulaire",
    badge: "Populaire",
  },
  {
    name: "Kit Cil à Cil",
    category: "Cils",
    price: "69.90€",
    image: "/images/boutique/kit_cil_a_cil.png",
    alt: "Kit cil à cil professionnel",
  },
  {
    name: "Lampe UV/LED",
    category: "Matériel",
    price: "49.90€",
    image: "/images/boutique/lampe_uv_led.png",
    alt: "Lampe UV LED professionnelle",
    badge: "Nouveau",
  },
];

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      <div className="relative h-64 bg-[#F8EBE6] overflow-hidden">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          quality={100}
          unoptimized
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain object-center p-6"
        />

        {product.badge && (
          <span className="absolute top-4 left-4 bg-[#C47B7B] text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full">
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">
          {product.category}
        </p>

        <h3 className="font-serif text-xl mb-3">
          {product.name}
        </h3>

        <div className="flex items-center gap-3 mb-5">
          <span className="text-xl font-bold text-gray-900">
            {product.price}
          </span>

          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through">
              {product.oldPrice}
            </span>
          )}
        </div>

        <div className="mt-auto flex gap-3">
          <button className="flex-1 bg-[#C47B7B] text-white py-3 rounded-md text-sm font-medium hover:bg-[#b06a6a] transition">
            Ajouter au panier
          </button>

          <button className="w-12 border border-gray-200 rounded-md hover:bg-gray-50 transition">
            ♡
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BoutiquePage() {
  return (
    <main className="font-sans text-gray-800 bg-[#FDF9F7] min-h-screen">
      {/* HERO BOUTIQUE */}
   

      {/* LISTE DES PRODUITS */}
      <section id="produits" className="px-8 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-gray-500">
                Catalogue boutique
              </span>

              <h2 className="text-3xl font-serif mt-2">
                Nos produits professionnels
              </h2>
            </div>

            <p className="text-sm text-gray-500">
              {products.length} produits disponibles
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}