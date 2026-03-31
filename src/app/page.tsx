import React from "react";

export default function Home() {
    const activities = [
        {
            title: "Basket",
            desc: "Entraînement et matchs pour les jeunes",
            img: "https://images.unsplash.com/photo-1546519638-68e109498ffc"
        },
        {
            title: "Danse urbaine",
            desc: "Hip-hop et street dance",
            img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad"
        },
        {
            title: "Fitness",
            desc: "Séances sportives collectives",
            img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
        },
        {
            title: "Tournois",
            desc: "Compétitions et événements",
            img: "https://images.unsplash.com/photo-1771257807779-a72e74deaa11?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        }
    ];

    return (
        <div className="bg-gray-50">

            {/* HERO */}
            <section className="bg-black text-white py-24">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
                    <div>
                        <h1 className="text-5xl font-bold mb-6">
                            Bouge avec <span className="text-yellow-400">93Moove</span>
                        </h1>
                        <p className="text-lg mb-6">
                            Une association sportive et culturelle pour les jeunes du 93.
                            Activités, événements et bonne ambiance !
                        </p>

                        <a href="/inscription" className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold">
                            Découvrir les activités
                        </a>
                    </div>

                    <img
                        src="https://images.unsplash.com/photo-1517649763962-0c623066013b"
                        alt="sport"
                        className="rounded-xl"
                    />
                </div>
            </section>

            {/* ACTIVITIES */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <h2 className="text-3xl font-bold mb-10 text-center text-gray-900">
                    Nos Activités
                </h2>

                <div className="grid md:grid-cols-4 gap-8">
                    {activities.map((item, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-xl shadow hover:shadow-lg transition"
                        >
                            <img
                                src={item.img}
                                alt={item.title}
                                className="rounded-t-xl h-48 w-full object-cover"
                            />

                            <div className="p-5">
                                <h3 className="text-gray-900 font-semibold text-xl">{item.title}</h3>
                                <p className="text-gray-600 text-sm mt-2">{item.desc}</p>

                                <a href="/activites" className="mt-4 text-yellow-500 font-semibold">
                                    Voir plus →
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="bg-yellow-400 py-16 text-center">
                <h2 className="text-3xl font-bold mb-4">
                    Rejoins l'association 93Moove
                </h2>

                <p className="mb-6">
                    Participe à nos activités et événements !
                </p>

                <a href="/login" className="bg-black text-white px-6 py-3 rounded-lg">
                    S'inscrire
                </a>
            </section>
        </div>
    );
}