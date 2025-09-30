import Image from "next/image";
import Link from "next/link";

export default function Home() {
    return (
        <>
            <header className="w-full">
                <nav className="border-gray-200 bg-gray-900 py-2.5">
                    <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between px-4">
                        <Link href="/" className="flex items-center">
                            <span className="self-center text-xl font-semibold whitespace-nowrap text-white">93Moove</span>
                        </Link>
                        <div className="flex items-center lg:order-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white mr-2" fill="none"
                                 viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                            <Link href="/guest" className="rounded-lg border-2 border-white px-4 py-2 text-sm leading-[24px] font-medium text-white hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 focus:outline-none dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                                Log in
                            </Link>
                        </div>
                        <div className="hidden w-full items-center justify-between lg:order-1 lg:flex lg:w-auto" id="mobile-menu-2">
                            <ul className="mt-4 flex flex-col font-medium lg:mt-0 lg:flex-row lg:space-x-8">
                                <li>
                                    <Link href="/" className="block border-b py-2 pr-4 pl-3 text-gray-400 hover:text-white lg:border-0 lg:p-0 lg:hover:bg-transparent lg:hover:text-purple-700">
                                        Accueil
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/add" className="block border-b border-gray-700 py-2 pr-4 pl-3 text-gray-400 hover:text-white lg:border-0 lg:p-0 lg:hover:bg-transparent">
                                        Cours/Activité
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/add" className="block border-b border-gray-700 py-2 pr-4 pl-3 text-gray-400 hover:text-white lg:border-0 lg:p-0 lg:hover:bg-transparent">
                                        Planning
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/about" className="block border-b border-gray-700 py-2 pr-4 pl-3 text-gray-400 hover:text-white lg:border-0 lg:p-0 lg:hover:bg-transparent">
                                        À propos
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>

            {/* Section de bienvenue */}
            <div className="relative bg-gray-900">
                <div className="absolute inset-x-0 bottom-0">
                    <svg viewBox="0 0 224 12" fill="currentColor" className="-mb-1 w-full text-white" preserveAspectRatio="none">
                        <path d="M0,0 C48.8902582,6.27314026 86.2235915,9.40971039 112,9.40971039 C137.776408,9.40971039 175.109742,6.27314026 224,0 L224,12.0441132 L0,12.0441132 L0,0 Z"></path>
                    </svg>
                </div>
                <div className="mx-auto px-4 py-4 sm:max-w-xl md:max-w-full md:px-24 lg:max-w-screen-xl lg:px-8 lg:py-8">
                    <div className="relative max-w-2xl sm:mx-auto sm:max-w-xl sm:text-center md:max-w-2xl">
                        <h2 className="mb-6 text-center font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl sm:leading-none">
                            Bienvenue sur 93Moove !
                        </h2>
                        <p className="mb-8 text-center text-base text-indigo-200 md:text-lg">
                            Envie de bouger, de découvrir ou de simplement passer un bon moment ?
                            93Moove vous propose une sélection d’activités variées pour tous les goûts et tous les âges.
                            Que vous soyez en solo, en famille ou entre amis, vous trouverez ici de quoi vivre des expériences inoubliables !
                            <br />Explorez, réservez et profitez… Votre prochaine aventure commence ici 🚀
                        </p>
                        <Link href="/add" className="mx-auto inline-flex items-center rounded-lg border-2 border-white px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 focus:ring-4 focus:ring-gray-800">
                            Future barre de recherche
                            <svg className="ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                      d="M16 12H4m12 0-4 4m4-4-4-4m3-4h2a3 3 0 013 3v10a3 3 0 01-3 3h-2" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Sections fusionnées */}
            <section className="text-center py-12 px-4">
                <h2 className="text-2xl font-bold">Notre Mission</h2>
                <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
                    Notre mission consiste à proposer des activités gratuites pour les habitants.
                </p>
                <div className="flex justify-center space-x-8 mt-8 animate-fadeIn">
                    <div className="transition transform hover:scale-110">
                        <h3 className="text-xl font-bold">10+</h3>
                        <p className="text-gray-700">Activités</p>
                    </div>
                    <div className="transition transform hover:scale-110">
                        <h3 className="text-xl font-bold">5+</h3>
                        <p className="text-gray-700">Intervenants et animateurs</p>
                    </div>
                </div>
            </section>

            <section className="bg-yellow-500 text-white py-12 px-4">
                <h2 className="text-2xl font-bold text-center">Notre Vision</h2>
                <p className="mt-4 text-center max-w-2xl mx-auto">
                    Rendre accessibles à tout le monde plusieurs types dactivités, quelles soient sportives ou culturelles.
                </p>
            </section>

            <section className="text-center py-12 px-4">
                <h2 className="text-2xl font-bold">Cours disponibles</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-8">
                    {["Cardiology", "Neurology", "Pediatrics", "Oncology"].map((course, i) => (
                        <div key={i} className="p-4 shadow-lg rounded-lg bg-yellow-100 hover:bg-yellow-200 transition-colors">
                            <h3 className="text-xl font-bold">{course}</h3>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-gray-100 py-12 px-4">
                <h2 className="text-2xl font-bold text-center">Technologie de pointe</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-5xl mx-auto">
                    {[
                        { title: "Advanced Diagnostics", desc: "We utilize the latest technology for accurate diagnostics." },
                        { title: "Telemedicine", desc: "Consult with our specialists from the comfort of your home." },
                        { title: "Robotic Surgery", desc: "Minimally invasive procedures with precision." },
                        { title: "Electronic Health Records", desc: "Secure and easy access to your medical records." }
                    ].map((item, i) => (
                        <div key={i} className="p-4 shadow-lg rounded-lg bg-white hover:shadow-xl transition-shadow">
                            <h3 className="text-xl font-bold">{item.title}</h3>
                            <p className="text-gray-700 mt-2">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="text-center py-12 px-4">
                <h2 className="text-2xl font-bold">Engagés pour votre santé et votre bonheur</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-8">
                    {["Book Appointment", "Informed Staff", "Total Health", "Get Consultation"].map((item, i) => (
                        <div key={i} className="p-4 shadow-lg rounded-lg bg-yellow-100 hover:bg-yellow-200 transition-colors">
                            <h3 className="text-xl font-bold">{item}</h3>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-yellow-500 text-white text-center py-12 px-4">
                <h2 className="text-2xl font-bold">Retours des adhérents</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-8 max-w-5xl mx-auto">
                    {[
                        { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin sit amet tristique mi.", author: "Adhérent A" },
                        { text: "Nullam ac augue eget diam posuere vehicula. Vivamus quis nulla ac justo euismod posuere.", author: "Adhérent B" },
                        { text: "Un travail de finition, un arc au niveau du vestibule de la finition, un éros de masse pour une gestion des frontières", author: "Adhérent C" }
                    ].map((item, i) => (
                        <div key={i} className="p-4 shadow-lg rounded-lg bg-yellow-600 hover:bg-yellow-500 transition-colors">
                            <p>{item.text}</p>
                            <h3 className="mt-4 font-bold">- {item.author}</h3>
                        </div>
                    ))}
                </div>
            </section>

            <section className="text-center py-12 px-4 w-full">
                <h2 className="text-2xl font-bold">Avez-vous des questions pour nous ?</h2>
                <div className="mt-8">
                    {[
                        {
                            q: "Comment augmenter les disponibilités des cours ?",
                            a: "Vous pouvez réserver un créneau via notre site web ou notre application mobile."
                        },
                        {
                            q: "Quels types de tests médicaux proposez-vous ?",
                            a: "Nous proposons un large éventail de tests médicaux : analyses sanguines, imageries, etc."
                        },
                        {
                            q: "Acceptez-vous les assurances santé ?",
                            a: "Oui, nous acceptons la plupart des assurances principales."
                        }
                    ].map((faq, i) => (
                        <div key={i} className="p-4 border rounded-lg shadow-md transition transform hover:scale-100 scale-90 mt-4">
                            <h3 className="text-xl font-bold">{faq.q}</h3>
                            <p className="mt-2 text-gray-700">{faq.a}</p>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="bg-yellow-500 text-white text-center py-8">
                <p>&copy; 93MooveGoat. Tous droits réservés. Réalisé par Binary Boats ⛵</p>
            </footer>
        </>
    );
}
