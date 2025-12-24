import React from "react";
import { Link } from "react-router-dom";
import Button from "../Style/Button";

function HomePage() {
    return (
        <main className="flex-grow">
            {/* Hero Section */}
            <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 bg-gradient-to-b from-white to-indigo-50">
                <h1 className="text-5xl font-bold text-gray-900 mb-6">
                    Bienvenue sur UniShare 🎓
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mb-8">
                    Partagez vos cours, examens et échangez avec les étudiants de votre université.
                </p>
                <div className="flex gap-4">
                    <Link to="/auth">
                        <Button>Commencer maintenant</Button>
                    </Link>

                </div>
            </div>

            {/* Features Section */}
            <div className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-12">
                            Fonctionnalités principales
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="p-6 bg-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105">
                                <div className="text-4xl mb-4">📚</div>
                                <h3 className="text-xl font-semibold mb-2">Partage de cours</h3>
                                <p className="text-gray-600">
                                    Partagez facilement vos notes de cours et accédez à celles de vos camarades.
                                </p>
                            </div>

                            <div className="p-6 bg-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105">
                                <div className="text-4xl mb-4">📝</div>
                                <h3 className="text-xl font-semibold mb-2">Annales d'examens</h3>
                                <p className="text-gray-600">
                                    Retrouvez les annales des années précédentes pour mieux vous préparer.
                                </p>
                            </div>

                            <div className="p-6 bg-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105">
                                <div className="text-4xl mb-4">💬</div>
                                <h3 className="text-xl font-semibold mb-2">Discussion en direct</h3>
                                <p className="text-gray-600">
                                    Échangez en temps réel avec les autres étudiants de votre promotion.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* About Section */}
            <div className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
                        À propos de UniShare
                    </h2>
                    <div className="bg-white p-8 rounded-lg shadow-lg">
                        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-8">
                            UniShare est une plateforme gratuite dédiée aux étudiants universitaires.
                            Notre mission est de faciliter le partage de ressources pédagogiques entre étudiants.
                            Que ce soit pour partager des notes de cours, des annales d'examens ou pour échanger
                            en temps réel avec vos camarades, UniShare est l'outil idéal pour enrichir votre
                            expérience universitaire.
                        </p>
                        <div className="flex justify-center gap-4">
                            <Link to="/contact">
                                <Button>Nous contacter</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Statistics Section */}
            <div className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold text-indigo-600 mb-2">1000+</div>
                            <div className="text-gray-600">Étudiants inscrits</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-indigo-600 mb-2">500+</div>
                            <div className="text-gray-600">Documents partagés</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-indigo-600 mb-2">50+</div>
                            <div className="text-gray-600">Universités</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-indigo-600 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Prêt à rejoindre la communauté ?
                    </h2>
                    <p className="text-xl text-indigo-100 mb-8">
                        Inscrivez-vous gratuitement et commencez à partager dès aujourd'hui !
                    </p>
                    <Link to="/auth">
                        <Button className="bg-white text-indigo-600 hover:bg-indigo-50">
                            S'inscrire gratuitement
                        </Button>
                    </Link>
                </div>
            </div>
        </main>
    );
}

export default HomePage;