import Link from "next/link";
type Cours = {
    name: string;
};
//indique qu'on ne rechargera pas la page d'accueil, elle est figée
export const revalidate = false;
export default async function Home() {
    const res = await fetch("https://courapi.co/api/v2/cours?limit=10", {
        cache: "force-cache",
    });
    const data = await res.json();
//On crée un lien vers chaque page statique créée précédemment
    return (
        <div>
            <h1>Liste des Cours</h1>
            <ul>
                {data.results.map((p: Cours) => (
                    <li key={p.name}>
                        <Link href={`/Cours/${p.name}`}>{p.name}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}