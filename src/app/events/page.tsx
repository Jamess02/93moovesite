import Link from "next/link";

const events = [
    {
        slug: "tournoi-basket",
        title: "Tournoi Basket",
        date: "25 Mars 2026",
        desc: "Participe à notre grand tournoi de basket pour les jeunes !",
        img: "https://images.unsplash.com/photo-1576426846595-64bac8ffd3a8?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
        slug: "danse-competition",
        title: "Compétition Danse Urbaine",
        date: "10 Avril 2026",
        desc: "Montre ton talent sur scène et rencontre d’autres danseurs.",
        img: "https://images.unsplash.com/photo-1544511916-0148ccdeb877",
    },
    {
        slug: "fitness-marathon",
        title: "Fitness Marathon",
        date: "1 Mai 2026",
        desc: "Un marathon sportif pour se mettre en forme ensemble.",
        img: "https://images.unsplash.com/photo-1766970096504-145331b0b2cc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGZpdG5lc3MtbWFyYXRob258ZW58MHx8MHx8fDA%3D",
    },
];

export default function EventsPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-20">
            <h1 className="text-3xl font-bold mb-10 text-center">Nos Événements</h1>

            <div className="grid md:grid-cols-3 gap-8">
                {events.map((event) => (
                    <Link
                        key={event.slug}
                        href={`/events/${event.slug}`}
                        className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
                    >
                        <img
                            src={event.img}
                            alt={event.title}
                            className="rounded-t-xl h-48 w-full object-cover"
                        />
                        <div className="p-5">
                            <h3 className="font-semibold text-xl">{event.title}</h3>
                            <p className="text-gray-500 text-sm">{event.date}</p>
                            <p className="text-gray-600 text-sm mt-2">{event.desc}</p>
                            <p className="mt-4 text-yellow-500 font-semibold">Voir plus →</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}