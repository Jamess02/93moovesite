import { notFound } from "next/navigation";

const activities = [
    {
        slug: "basket",
        title: "Basket",
        desc: "Entraînement et matchs pour les jeunes. Venez vous améliorer et faire partie de notre équipe !",
        img: "https://images.unsplash.com/photo-1546519638-68e109498ffc",
    },
    {
        slug: "danse-urbaine",
        title: "Danse urbaine",
        desc: "Hip-hop et street dance pour tous niveaux. Prépare-toi à bouger !",
        img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad",
    },
    {
        slug: "fitness",
        title: "Fitness",
        desc: "Séances sportives collectives pour se mettre en forme et s’amuser.",
        img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    },
];

type Props = { params: { slug: string } };

export default function ActivityPage({ params }: Props) {
    const activity = activities.find((act) => act.slug === params.slug);
    if (!activity) return notFound();

    return (
        <div className="max-w-4xl mx-auto px-6 py-20">
            <h1 className="text-4xl font-bold mb-6">{activity.title}</h1>

            <img
                src={activity.img}
                alt={activity.title}
                className="rounded-xl mb-6 w-full h-80 object-cover"
            />

            <p className="text-gray-700 mb-8">{activity.desc}</p>

            <h2 className="text-2xl font-semibold mb-4">S’inscrire à cette activité</h2>
            <form className="flex flex-col gap-4 max-w-md">
                <input
                    type="text"
                    placeholder="Nom complet"
                    className="p-3 rounded border border-gray-300"
                />
                <input
                    type="email"
                    placeholder="Email"
                    className="p-3 rounded border border-gray-300"
                />
                <button
                    type="submit"
                    className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold"
                >
                    S’inscrire
                </button>
            </form>
        </div>
    );
}