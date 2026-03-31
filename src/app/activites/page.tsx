import Link from "next/link";

const activities = [
    {
        slug: "basket",
        title: "Basket",
        date: "4 janvier 2026",
        desc: "Entraînement et matchs pour les jeunes",
        img: "https://images.unsplash.com/photo-1546519638-68e109498ffc",
    },
    {
        slug: "danse-urbaine",
        title: "Danse urbaine",
        date: "25 Mars 2026",
        desc: "Hip-hop et street dance",
        img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad",
    },
    {
        slug: "fitness",
        title: "Fitness",
        date: "14 Juillet 2026",
        desc: "Séances sportives collectives",
        img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    },
];

export default function ActivitiesPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-20">
            <h1 className="text-3xl font-bold mb-10 text-center">Nos Activités</h1>

            <div className="grid md:grid-cols-3 gap-8">
                {activities.map((act) => (
                    <Link
                        key={act.slug}
                        href={`/activites/${act.slug}`}
                        className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
                    >
                        <img
                            src={act.img}
                            alt={act.title}
                            className="rounded-t-xl h-48 w-full object-cover"
                        />
                        <div className="p-5">
                            <h3 className="font-semibold text-xl">{act.title}</h3>
                            <p className="text-gray-500 text-sm">{act.date}</p>
                            <p className="text-gray-600 text-sm mt-2">{act.desc}</p>
                            <p className="mt-4 text-yellow-500 font-semibold">Voir plus →</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}