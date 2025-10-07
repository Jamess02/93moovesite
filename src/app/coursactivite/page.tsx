export default function Page() {
    return (
    <body className="bg-gray-50 font-sans">
    <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between">
                <div className="flex space-x-7">
                    <div>
                        <a href="#" className="flex items-center py-4 px-2">
                            <span className="font-semibold text-gray-500 text-2xl">Fashion Haven</span>
                        </a>
                    </div>
    <div className="hidden md:flex items-center space-x-1">
                        <a href="#"
                           className="py-4 px-2 text-pink-600 font-semibold border-b-4 border-pink-600">Home</a>
                        <a href="#"
                           className="py-4 px-2 text-gray-500 font-semibold hover:text-pink-600 transition duration-300">Women</a>
                        <a href="#"
                           className="py-4 px-2 text-gray-500 font-semibold hover:text-pink-600 transition duration-300">Girls</a>
                        <a href="#"
                           className="py-4 px-2 text-gray-500 font-semibold hover:text-pink-600 transition duration-300">Shoes</a>
                        <a href="#"
                           className="py-4 px-2 text-gray-500 font-semibold hover:text-pink-600 transition duration-300">Sale</a>
                    </div>
                </div>
                <div className="hidden md:flex items-center space-x-3">
                    <a href="#" className="py-2 px-2 text-gray-500 hover:text-pink-600 transition duration-300">
                        <i className="fas fa-search"></i>
                    </a>
                    <a href="#" className="py-2 px-2 text-gray-500 hover:text-pink-600 transition duration-300">
                        <i className="fas fa-user"></i>
                    </a>
                    <a href="#"
                       className="py-2 px-2 text-gray-500 hover:text-pink-600 transition duration-300 relative">
                        <i className="fas fa-shopping-cart"></i>
                        <span
                            className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">3</span>
                    </a>
                </div>
                <div className="md:hidden flex items-center">
                    <button className="outline-none mobile-menu-button">
                        <i className="fas fa-bars text-gray-500 text-xl"></i>
                    </button>
                </div>
            </div>
        </div>
        <div className="hidden mobile-menu">
            <ul>
                <li className="active"><a href="index.html"
                                          className="block text-sm px-2 py-4 text-white bg-pink-600 font-semibold">Home</a>
                </li>
                <li><a href="women.html"
                       className="block text-sm px-2 py-4 hover:bg-pink-600 hover:text-white transition duration-300">Women</a>
                </li>
                <li><a href="girls.html"
                       className="block text-sm px-2 py-4 hover:bg-pink-600 hover:text-white transition duration-300">Girls</a>
                </li>
                <li><a href="shoes.html"
                       className="block text-sm px-2 py-4 hover:bg-pink-600 hover:text-white transition duration-300">Shoes</a>
                </li>
                <li><a href="sale.html"
                       className="block text-sm px-2 py-4 hover:bg-pink-600 hover:text-white transition duration-300">Sale</a>
                </li>
            </ul>
        </div>

    </nav>

    <div className="relative bg-pink-100 overflow-hidden">
        <div className="max-w-7xl mx-auto">
            <div className="relative z-10 pb-8 bg-pink-100 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
                <div className="pt-10 sm:pt-16 lg:pt-8 lg:pb-14 lg:overflow-hidden">
                    <div className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                        <div className="sm:text-center lg:text-left">
                            <h2 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                                <span className="block">New Collection</span>
                                <span className="block text-pink-600">Spring 2025</span>
                            </h2>
                            <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                Discover our latest arrivals for women and girls. Fresh styles for every occasion.
                            </p>
                            <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                <div className="rounded-md shadow">
                                    <a href="#"
                                       className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700 md:py-4 md:text-lg md:px-10">
                                        Shop Now
                                    </a>
                                </div>
                                <div className="mt-3 sm:mt-0 sm:ml-3">
                                    <a href="#"
                                       className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-pink-700 bg-pink-200 hover:bg-pink-300 md:py-4 md:text-lg md:px-10">
                                        View Lookbook
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
            <img className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
                 src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
                 alt="Fashion model"/>
        </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <a href="#" className="group relative block bg-gray-100 rounded-lg overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
                    alt="Women's clothing"
                    className="w-full h-64 object-cover transition-opacity group-hover:opacity-75"/>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="text-xl font-semibold text-white">Women Clothing</h3>
                    <p className="mt-1 text-sm text-gray-300">Shop Now</p>
                </div>
            </a>
            <a href="#" className="group relative block bg-gray-100 rounded-lg overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=736&q=80"
                    alt="Girls' clothing"
                    className="w-full h-64 object-cover transition-opacity group-hover:opacity-75"/>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="text-xl font-semibold text-white">Girls Clothing</h3>
                    <p className="mt-1 text-sm text-gray-300">Shop Now</p>
                </div>
            </a>
            <a href="#" className="group relative block bg-gray-100 rounded-lg overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1112&q=80"
                    alt="Women's shoes" className="w-full h-64 object-cover transition-opacity group-hover:opacity-75"/>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="text-xl font-semibold text-white">Women Shoes</h3>
                    <p className="mt-1 text-sm text-gray-300">Shop Now</p>
                </div>
            </a>
            <a href="#" className="group relative block bg-gray-100 rounded-lg overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
                    alt="Girls' shoes" className="w-full h-64 object-cover transition-opacity group-hover:opacity-75"/>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="text-xl font-semibold text-white">Girls Shoes</h3>
                    <p className="mt-1 text-sm text-gray-300">Shop Now</p>
                </div>
            </a>
        </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 md:mb-0">Featured Products</h2>
            <div className="flex space-x-4">
                <div className="relative">
                    <select
                        className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500">
                        <option>Sort by: Featured</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                        <option>Newest Arrivals</option>
                    </select>
                    <div
                        className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <i className="fas fa-chevron-down text-xs"></i>
                    </div>
                </div>
                <button className="p-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300">
                    <i className="fas fa-filter"></i>
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div
                className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=686&q=80"
                        alt="Floral dress" className="w-full h-80 object-cover"/>
                    <div className="absolute top-2 right-2">
                        <button
                            className="p-2 rounded-full bg-white text-gray-700 hover:bg-pink-100 hover:text-pink-600 transition-colors duration-300">
                            <i className="far fa-heart"></i>
                        </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                        <span className="text-xs font-semibold text-white">New Arrival</span>
                    </div>
                </div>
                <div className="p-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-sm font-medium text-gray-900">
                                <a href="#">
                                    <span aria-hidden="true" className="absolute inset-0"></span>
                                    Floral Summer Dress
                                </a>
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">Women Dress</p>
                        </div>
                        <p className="text-sm font-medium text-pink-600">$39.99</p>
                    </div>
                    <div className="mt-4 flex space-x-2">
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">S</span>
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">M</span>
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">L</span>
                    </div>
                    <div className="mt-4">
                        <button
                            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors duration-300">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>

            <div
                className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=736&q=80"
                        alt="Girl's dress" className="w-full h-80 object-cover"/>
                    <div className="absolute top-2 right-2">
                        <button
                            className="p-2 rounded-full bg-white text-gray-700 hover:bg-pink-100 hover:text-pink-600 transition-colors duration-300">
                            <i className="far fa-heart"></i>
                        </button>
                    </div>
                </div>
                <div className="p-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-sm font-medium text-gray-900">
                                <a href="#">
                                    <span aria-hidden="true" className="absolute inset-0"></span>
                                    Pink Polka Dot Dress
                                </a>
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">Girl Dress</p>
                        </div>
                        <p className="text-sm font-medium text-pink-600">$29.99</p>
                    </div>
                    <div className="mt-4 flex space-x-2">
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">4-5Y</span>
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">6-7Y</span>
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">8-9Y</span>
                    </div>
                    <div className="mt-4">
                        <button
                            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors duration-300">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>

            <div
                className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1112&q=80"
                        alt="Women's shoes" className="w-full h-80 object-cover"/>
                    <div className="absolute top-2 right-2">
                        <button
                            className="p-2 rounded-full bg-white text-gray-700 hover:bg-pink-100 hover:text-pink-600 transition-colors duration-300">
                            <i className="far fa-heart"></i>
                        </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                        <span className="text-xs font-semibold text-white">Bestseller</span>
                    </div>
                </div>
                <div className="p-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-sm font-medium text-gray-900">
                                <a href="#">
                                    <span aria-hidden="true" className="absolute inset-0"></span>
                                    White Sneakers
                                </a>
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">Women Shoes</p>
                        </div>
                        <p className="text-sm font-medium text-pink-600">$49.99</p>
                    </div>
                    <div className="mt-4 flex space-x-2">
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">6</span>
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">7</span>
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">8</span>
                    </div>
                    <div className="mt-4">
                        <button
                            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors duration-300">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>

            <div
                className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
                        alt="Girl's shoes" className="w-full h-80 object-cover"/>
                    <div className="absolute top-2 right-2">
                        <button
                            className="p-2 rounded-full bg-white text-gray-700 hover:bg-pink-100 hover:text-pink-600 transition-colors duration-300">
                            <i className="far fa-heart"></i>
                        </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                        <span className="text-xs font-semibold text-white">Sale</span>
                    </div>
                </div>
                <div className="p-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-sm font-medium text-gray-900">
                                <a href="#">
                                    <span aria-hidden="true" className="absolute inset-0"></span>
                                    Sparkly Sandals
                                </a>
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">Girl Shoes</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-pink-600">$24.99</p>
                            <p className="text-xs text-gray-500 line-through">$34.99</p>
                        </div>
                    </div>
                    <div className="mt-4 flex space-x-2">
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">1</span>
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">2</span>
                        <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">3</span>
                    </div>
                    <div className="mt-4">
                        <button
                            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors duration-300">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div className="mt-12 text-center">
            <button
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                View All Products
                <i className="fas fa-arrow-right ml-2"></i>
            </button>
        </div>
    </div>

    <div className="bg-pink-100">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center">
            <div className="lg:w-0 lg:flex-1">
                <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                    Sign up for our newsletter
                </h2>
                <p className="mt-3 max-w-3xl text-lg leading-6 text-gray-500">
                    Get the latest updates on new arrivals, special offers, and fashion tips.
                </p>
            </div>
            <div className="mt-8 lg:mt-0 lg:ml-8">
                <form className="sm:flex">
                    <label htmlFor="email-address" className="sr-only">Email address</label>
                    <input id="email-address" name="email" type="email" autoComplete="email" required
                           className="w-full px-5 py-3 border border-gray-300 shadow-sm placeholder-gray-400 focus:ring-pink-500 focus:border-pink-500 sm:max-w-xs rounded-md"
                           placeholder="Enter your email"/>
                    <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3 sm:flex-shrink-0">
                        <button type="submit"
                                className="w-full flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500">
                            Subscribe
                        </button>
                    </div>
                </form>
                <p className="mt-3 text-sm text-gray-500">
                    We care about your data. Read our
                    <a href="#" className="font-medium text-pink-600 underline">
                        Privacy Policy
                    </a>.
                </p>
            </div>
        </div>
    </div>

    <footer className="bg-white">
        <div className="max-w-7xl mx-auto py-12 px-4 overflow-hidden sm:px-6 lg:px-8">
            <nav className="-mx-5 -my-2 flex flex-wrap justify-center" aria-label="Footer">
                <div className="px-5 py-2">
                    <a href="#" className="text-base text-gray-500 hover:text-gray-900">
                        About
                    </a>
                </div>
                <div className="px-5 py-2">
                    <a href="#" className="text-base text-gray-500 hover:text-gray-900">
                        Blog
                    </a>
                </div>
                <div className="px-5 py-2">
                    <a href="#" className="text-base text-gray-500 hover:text-gray-900">
                        Jobs
                    </a>
                </div>
                <div className="px-5 py-2">
                    <a href="#" className="text-base text-gray-500 hover:text-gray-900">
                        Press
                    </a>
                </div>
                <div className="px-5 py-2">
                    <a href="#" className="text-base text-gray-500 hover:text-gray-900">
                        Accessibility
                    </a>
                </div>
                <div className="px-5 py-2">
                    <a href="#" className="text-base text-gray-500 hover:text-gray-900">
                        Partners
                    </a>
                </div>
            </nav>
            <div className="mt-8 flex justify-center space-x-6">
                <a href="#" className="text-gray-400 hover:text-pink-600">
                    <span className="sr-only">Facebook</span>
                    <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-pink-600">
                    <span className="sr-only">Instagram</span>
                    <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-pink-600">
                    <span className="sr-only">Twitter</span>
                    <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-pink-600">
                    <span className="sr-only">Pinterest</span>
                    <i className="fab fa-pinterest-p"></i>
                </a>
            </div>
            <p className="mt-8 text-center text-base text-gray-400">
                &copy; 2023 Fashion Haven. All rights reserved.
            </p>
        </div>
    </footer>

    <div className="fixed inset-0 overflow-hidden z-50 hidden" id="cart-sidebar">
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
            <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
                <div className="w-screen max-w-md">
                    <div className="h-full flex flex-col bg-white shadow-xl overflow-y-scroll">
                        <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                            <div className="flex items-start justify-between">
                                <h2 className="text-lg font-medium text-gray-900">Shopping cart</h2>
                                <div className="ml-3 h-7 flex items-center">
                                    <button type="button" className="-m-2 p-2 text-gray-400 hover:text-gray-500"
                                            id="close-cart">
                                        <span className="sr-only">Close panel</span>
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>
                            </div>

                            <div className="mt-8">
                                <div className="flow-root">
                                    <ul className="-my-6 divide-y divide-gray-200">
                                        <li className="py-6 flex">
                                            <div
                                                className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                                                <img
                                                    src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=686&q=80"
                                                    alt="Floral Summer Dress"
                                                    className="w-full h-full object-center object-cover"/>
                                            </div>

                                            <div className="ml-4 flex-1 flex flex-col">
                                                <div>
                                                    <div
                                                        className="flex justify-between text-base font-medium text-gray-900">
                                                        <h3>
                                                            Floral Summer Dress
                                                        </h3>
                                                        <p className="ml-4">
                                                            $39.99
                                                        </p>
                                                    </div>
                                                    <p className="mt-1 text-sm text-gray-500">
                                                        Women Dress - Size M
                                                    </p>
                                                </div>
                                                <div className="flex-1 flex items-end justify-between text-sm">
                                                    <p className="text-gray-500">
                                                        Qty 1
                                                    </p>

                                                    <div className="flex">
                                                        <button type="button"
                                                                className="font-medium text-pink-600 hover:text-pink-500">
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>

                                        <li className="py-6 flex">
                                            <div
                                                className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                                                <img
                                                    src="https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1112&q=80"
                                                    alt="White Sneakers"
                                                    className="w-full h-full object-center object-cover"/>
                                            </div>

                                            <div className="ml-4 flex-1 flex flex-col">
                                                <div>
                                                    <div
                                                        className="flex justify-between text-base font-medium text-gray-900">
                                                        <h3>
                                                            White Sneakers
                                                        </h3>
                                                        <p className="ml-4">
                                                            $49.99
                                                        </p>
                                                    </div>
                                                    <p className="mt-1 text-sm text-gray-500">
                                                        Women Shoes - Size 7
                                                    </p>
                                                </div>
                                                <div className="flex-1 flex items-end justify-between text-sm">
                                                    <p className="text-gray-500">
                                                        Qty 1
                                                    </p>

                                                    <div className="flex">
                                                        <button type="button"
                                                                className="font-medium text-pink-600 hover:text-pink-500">
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                            <div className="flex justify-between text-base font-medium text-gray-900">
                                <p>Subtotal</p>
                                <p>$89.98</p>
                            </div>
                            <p className="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
                            <div className="mt-6">
                                <a href="#"
                                   className="flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-pink-600 hover:bg-pink-700">
                                    Checkout
                                </a>
                            </div>
                            <div className="mt-6 flex justify-center text-sm text-center text-gray-500">
                                <p>
                                    or
                                    <button type="button" className="text-pink-600 font-medium hover:text-pink-500"
                                            id="continue-shopping">
                                        Continue Shopping<span aria-hidden="true"> &rarr;</span>
                                    </button>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </body>

    )}