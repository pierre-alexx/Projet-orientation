export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Conseillère d'Orientation IA
            </h3>
            <p className="text-gray-600">
              La conseillère d'orientation que chaque élève rêve d'avoir. 
              Des programmes personnalisés générés par IA à partir de notre bibliothèque de ressources.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="/about" className="text-gray-600 hover:text-gray-900">À propos</a></li>
              <li><a href="/login" className="text-gray-600 hover:text-gray-900">Se connecter</a></li>
              <li><a href="/signup" className="text-gray-600 hover:text-gray-900">S'inscrire</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Aide</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Contact</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Mentions légales</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-center text-gray-500">
            © 2024 Conseillère d'Orientation IA. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
