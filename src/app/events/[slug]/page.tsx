import { notFound } from "next/navigation";

const events = [
    {
        slug: "tournoi-basket",
        title: "Tournoi Basket 2026",
        date: "25 Mars 2026",
        desc: "Viens participer au grand tournoi de basket ! Matchs pour tous les niveaux et ambiance garantie.",
        img: "https://images.unsplash.com/photo-1576426846595-64bac8ffd3a8?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
        slug: "danse-competition",
        title: "Compétition Danse Urbaine",
        date: "10 Avril 2026",
        desc: "Montre ton talent sur scène, rencontre d’autres danseurs et amuse-toi !",
        img: "https://images.unsplash.com/photo-1544511916-0148ccdeb877",
    },
    {
        slug: "fitness-marathon",
        title: "Fitness Marathon",
        date: "1 Mai 2026",
        desc: "Un marathon sportif collectif pour se mettre en forme et partager un moment convivial.",
        img: "https://images.unsplash.com/photo-1766970096504-145331b0b2cc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGZpdG5lc3MtbWFyYXRob258ZW58MHx8MHx8fDA%3D",
    },
];

type Props = { params: { slug: string } };

export default function EventPage({ params }: Props) {
    const event = events.find((e) => e.slug === params.slug);
    if (!event) return notFound();

    return (
        <div className="max-w-4xl mx-auto px-6 py-20">
            <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
            <p className="text-gray-500 mb-6">{event.date}</p>

            <img
                src={event.img}
                alt={event.title}
                className="rounded-xl mb-6 w-full h-80 object-cover"
            />

            <p className="text-gray-700 mb-8">{event.desc}</p>

            <h2 className="text-2xl font-semibold mb-4">S’inscrire à cet événement</h2>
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