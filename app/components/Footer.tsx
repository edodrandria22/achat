export default function Footer() {
  return (
    <footer className="bg-[#111216] text-white">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Logo + description */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="text-4xl font-serif leading-none">K</div>

              <div>
                <p className="text-sm tracking-[0.25em] uppercase">
                  Beauty
                </p>
                <p className="text-xs tracking-[0.3em] uppercase text-gray-400">
                  Academy
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              La référence des formations beauté, ongles, cils & business.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-white/30 transition"
              >
                <span className="text-xs font-bold">IG</span>
              </a>

              <a
                href="#"
                aria-label="TikTok"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-white/30 transition"
              >
                <span className="text-sm font-bold">♪</span>
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-white/30 transition"
              >
                <span className="text-sm font-bold">▶</span>
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-white/30 transition"
              >
                <span className="text-sm font-bold">f</span>
              </a>
            </div>
          </div>

          {/* Formations */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-5">
              Formations
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  Prothésiste Ongulaire
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Cil à Cil
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Volume Russe
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Nail Art
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Toutes les formations
                </a>
              </li>
            </ul>
          </div>

          {/* Informations */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-5">
              Informations
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  À propos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Financement
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Questions fréquentes
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Boutique */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-5">
              Boutique
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  Kits Ongles
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Kits Cils
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Matériel
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Soins & Accessoires
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-5">
              Rejoins notre communauté
            </h3>

            <p className="text-sm text-gray-400 mb-5">
              Conseils, nouveautés, offres exclusives.
            </p>

            <form className="flex bg-[#181A1F] border border-white/10 rounded-md overflow-hidden">
              <div className="flex items-center px-3 text-gray-500">
                <span className="text-sm">✉</span>
              </div>

              <input
                type="email"
                placeholder="Ton email"
                className="w-full bg-transparent px-2 py-3 text-sm text-white placeholder:text-gray-500 outline-none"
              />

              <button
                type="submit"
                className="bg-[#C47B7B] px-5 text-sm font-medium text-white hover:bg-[#b06a6a] transition"
              >
                Recevoir
              </button>
            </form>
          </div>
        </div>

        {/* Bas du footer */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 K Beauty Academy. Tous droits réservés.</p>

          <div className="flex flex-wrap gap-5">
            <a href="#" className="hover:text-white transition">
              Mentions légales
            </a>
            <a href="#" className="hover:text-white transition">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-white transition">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}