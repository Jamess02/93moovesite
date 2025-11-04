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
                    <h3 className="font-semibold p-1">Commentaires des utilisateurs</h3>
                        <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
                                <div className="max-w-lg mx-auto border px-6 py-4 rounded-lg">
                                    <div className="flex items-center mb-6">
                                        <img src="https://randomuser.me/api/portraits/men/97.jpg" alt="Avatar"
                                             className="w-12 h-12 rounded-full mr-4"/>
                                        <div>
                                            <div className="text-lg font-medium text-gray-800">John Doe</div>
                                            <div className="text-gray-500">2 hours ago</div>
                                        </div>
                                    </div>
                                    <p className="text-lg leading-relaxed mb-6">Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elit. Sed sit amet lorem
                                        nulla. Donec consequat urna a tortor sagittis lobortis.</p>
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <a href="#" className="text-gray-500 hover:text-gray-700 mr-4"><i
                                                className="far fa-thumbs-up"></i> Like</a>
                                            <a href="#" className="text-gray-500 hover:text-gray-700"><i
                                                className="far fa-comment-alt"></i> Reply</a>
                                        </div>
                                        <div className="flex items-center">
                                            <a href="#" className="text-gray-500 hover:text-gray-700 mr-4"><i
                                                className="far fa-flag"></i> Report</a>
                                        </div>

                                    </div>
                                </div>
                                <div className="max-w-lg mx-auto border px-6 py-4 rounded-lg">
                                    <div className="flex items-center mb-6">
                                        <img src="https://randomuser.me/api/portraits/men/97.jpg" alt="Avatar"
                                             className="w-12 h-12 rounded-full mr-4"/>
                                        <div>
                                            <div className="text-lg font-medium text-gray-800">John Doe</div>
                                            <div className="text-gray-500">2 hours ago</div>
                                        </div>
                                    </div>
                                    <p className="text-lg leading-relaxed mb-6">Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elit. Sed sit amet lorem
                                        nulla. Donec consequat urna a tortor sagittis lobortis.</p>
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <a href="#" className="text-gray-500 hover:text-gray-700 mr-4"><i
                                                className="far fa-thumbs-up"></i> Like</a>
                                            <a href="#" className="text-gray-500 hover:text-gray-700"><i
                                                className="far fa-comment-alt"></i> Reply</a>
                                        </div>
                                        <div className="flex items-center">
                                            <a href="#" className="text-gray-500 hover:text-gray-700 mr-4"><i
                                                className="far fa-flag"></i> Report</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
            </section>
        </div>
)
}