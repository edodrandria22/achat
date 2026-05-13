import Link from "next/link";
import Footer from "../components/Footer";

export default function ContactPage() {
  return (
    <main className="font-sans text-gray-800 bg-[#FDF9F7] min-h-screen">
      
      {/* FORMULAIRE */}
      <section className="px-8 py-20 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Infos à gauche */}
          <div className="lg:col-span-4">
            <span className="text-xs font-bold tracking-widest uppercase text-gray-500">
              Informations
            </span>

            <h2 className="text-3xl font-serif mt-2 mb-6">
              Besoin d’un conseil avant de t’inscrire ?
            </h2>

            <p className="text-gray-600 leading-relaxed mb-8">
              Notre équipe peut t’accompagner pour choisir la bonne formation,
              connaître les tarifs, les disponibilités et les modalités de
              paiement.
            </p>

            <div className="space-y-5">
              <div className="bg-[#FDF9F7] border border-[#F1DEDA] rounded-xl p-5">
                <p className="text-sm font-bold mb-1">Téléphone</p>
                <p className="text-sm text-gray-600">034 08 608 88</p>
              </div>

              <div className="bg-[#FDF9F7] border border-[#F1DEDA] rounded-xl p-5">
                <p className="text-sm font-bold mb-1">Email</p>
                <p className="text-sm text-gray-600">
                  randriadode22@gmail.com
                </p>
              </div>

              <div className="bg-[#FDF9F7] border border-[#F1DEDA] rounded-xl p-5">
                <p className="text-sm font-bold mb-1">Disponibilité</p>
                <p className="text-sm text-gray-600">
                  Lundi au samedi, de 9h à 18h
                </p>
              </div>
            </div>
          </div>

          {/* Formulaire à droite */}
          <div className="lg:col-span-8">
            <div className="bg-[#FDF9F7] border border-[#F1DEDA] rounded-2xl p-6 md:p-10 shadow-sm">
              <h2 className="text-2xl font-serif mb-6">
                Formulaire de réservation
              </h2>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      placeholder="Votre nom"
                      className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:border-[#C47B7B]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      placeholder="+33 6 00 00 00 00"
                      className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:border-[#C47B7B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="votre@email.com"
                      className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:border-[#C47B7B]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Formation souhaitée
                    </label>
                    <select className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:border-[#C47B7B]">
                      <option>Prothésiste Ongulaire</option>
                      <option>Cil à Cil</option>
                      <option>Volume Russe</option>
                      <option>Nail Art</option>
                      <option>Business & Branding</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Date souhaitée
                    </label>
                    <input
                      type="date"
                      className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:border-[#C47B7B]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Créneau préféré
                    </label>
                    <select className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:border-[#C47B7B]">
                      <option>Matin</option>
                      <option>Après-midi</option>
                      <option>Soir</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Expliquez brièvement votre besoin..."
                    className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:border-[#C47B7B] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#C47B7B] text-white py-4 rounded-md text-sm font-medium hover:bg-[#b06a6a] transition"
                >
                  Envoyer ma demande
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Nous vous répondrons dans les plus brefs délais.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}