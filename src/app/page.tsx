export default function Home() {
    return (
        <div>
            <div style={{
                backgroundImage: `url("https://contents.mediadecathlon.com/p2542907/k$c3be185bbe9a002903bc25b9d2916f9a/1920x0/1327pt884/2654xcr817/photo_jogging.jpg?format=auto")`
            }}>
                <div
                    className="mx-auto px-4 py-4 sm:max-w-xl md:max-w-full md:px-24 lg:max-w-screen-xl lg:px-8 lg:py-8">
                    <div className="relative max-w-2xl sm:mx-auto sm:max-w-xl sm:text-center md:max-w-2xl">
                        <h2 className="mb-6 text-center font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl sm:leading-none">
                            Bienvenue sur 93Moove !
                        </h2>
                        <p className="mb-8 text-center text-base text-indigo-200 md:text-lg">
                            Envie de bouger, de découvrir ou de simplement passer un bon moment ?
                            93Moove vous propose une sélection d’activités variées pour tous les goûts et tous les âges.
                            Que vous soyez en solo, en famille ou entre amis, vous trouverez ici de quoi vivre des
                            expériences inoubliables !
                            <br/>Explorez, réservez et profitez… Votre prochaine aventure commence ici 🚀
                        </p>
                        <div className="relative">
                            <input
                                className="appearance-none border-2 pl-10 border-gray-300 hover:border-gray-400 transition-colors rounded-md w-full py-2 px-3 text-white leading-tight focus:outline-none focus:ring-purple-600 focus:border-purple-600 focus:shadow-outline"
                                type="text"
                                placeholder="Que cherchez-vous?"
                            />
                            <div className="absolute right-0 inset-y-0 flex items-center">
                                <svg
                                    className="-ml-1 mr-3 h-5 w-5 text-gray-400 hover:text-gray-500"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </div>

                            <div className="absolute left-0 inset-y-0 flex items-center">
                                <svg
                                    className="h-6 w-6 ml-3 text-gray-400 hover:text-gray-500"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="py-10" id="services">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Nos activités</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                            <img
                                src="https://aslsnet.fr/wp-content/uploads/2021/01/v%C3%A9lo-%C3%A9lectrique.jpg"
                                alt="Vélo"
                                className="w-full h-64 object-cover"/>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-medium text-gray-800 mb-2">1e activité</h3>
                                <p className="text-gray-700 text-base">Description activité 1</p>
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                            <img
                                src="https://www.lecercle-boxing.com/wp-content/uploads/2021/12/bienfaits-de-la-boxe-1.jpg"
                                alt="Boxe"
                                className="w-full h-64 object-cover"/>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-medium text-gray-800 mb-2">2e activité</h3>
                                <p className="text-gray-700 text-base">Description activité 2</p>
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                            <img
                                src="https://i.familiscope.fr/800x450/smart/2023/02/07/bowling-saint-gratien.jpg"
                                alt="Bowling"
                                className="w-full h-64 object-cover"/>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-medium text-gray-800 mb-2">3e activité</h3>
                                <p className="text-gray-700 text-base">Description activité 3
                                </p>

                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                            <img
                                src="https://paris-idf.fff.fr/wp-content/uploads/sites/19/2022/03/Screenshot_20220314-234019_Instagram-611x378.jpg"
                                alt="Foot"
                                className="w-full h-64 object-cover"/>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-medium text-gray-800 mb-2">4e activité</h3>
                                <p className="text-gray-700 text-base"> Description activité 4
                                </p>
                            </div>
                        </div>

                        <div
                            className="bg-white rounded-lg bg-gradient-to-tr from-pink-300 to-blue-300 p-0.5 shadow-lg overflow-hidden min-h-full">
                            <div className="text-center text-white font-medium">Activité de la saison</div>
                            <img
                                src="https://patrimoine.seinesaintdenis.fr/IMG/jpg/_mg_1111.jpg"
                                alt="Hiver"
                                className="w-full h-64 object-cover rounded-t-lg"/>
                            <div className="p-6 bg-white text-center rounded-b-lg md:min-h-full">
                                <h3 className="text-xl font-medium text-gray-800 mb-2">Activité de la saison</h3>
                                <p className="text-gray-700 text-base">
                                    Description activité spécial
                                </p>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                            <img
                                src="https://t3.ftcdn.net/jpg/07/01/27/36/360_F_701273674_V04KwiYV2zRRFaxQ5qZpfheR1RNgc5h9.jpg"
                                alt="More"
                                className="w-full h-64 object-cover"/>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-medium text-gray-800 mb-2">Voir plus</h3>
                                <p className="text-gray-700 text-base">
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="bg-gray-100" id="aboutus">
                <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
                        <div className="max-w-lg">
                            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Quelque chose</h2>
                            <p className="mt-4 text-gray-600 text-lg">Deez</p>
                        </div>
                        <div className="mt-12 md:mt-0">
                            <img src="https://images.unsplash.com/photo-1531973576160-7125cd663d86" alt="About Us Image"
                                 className="object-cover rounded-lg shadow-md"/>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )}