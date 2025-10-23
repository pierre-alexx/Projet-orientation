export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            À propos de notre conseillère IA
          </h1>
          <p className="text-xl text-gray-600">
            Révolutionner l'orientation scolaire et professionnelle grâce à l'intelligence artificielle
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Notre mission</h2>
          <p className="text-gray-600 mb-6">
            Nous croyons que chaque élève mérite une orientation personnalisée et de qualité. 
            Notre conseillère d'orientation IA utilise les dernières technologies d'intelligence 
            artificielle pour analyser votre profil et vous proposer des programmes d'orientation 
            adaptés à vos besoins spécifiques.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Comment ça marche ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
              <h3 className="font-semibold text-gray-900 mb-2">Analyse de profil</h3>
              <p className="text-gray-600 text-sm">Notre IA analyse vos intérêts, compétences et objectifs</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
              <h3 className="font-semibold text-gray-900 mb-2">Recherche intelligente</h3>
              <p className="text-gray-600 text-sm">Exploration de notre bibliothèque de ressources expertes</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
              <h3 className="font-semibold text-gray-900 mb-2">Programme personnalisé</h3>
              <p className="text-gray-600 text-sm">Génération d'un programme d'orientation sur mesure</p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Nos ressources</h2>
          <p className="text-gray-600 mb-6">
            Notre bibliothèque contient des milliers de ressources d'orientation validées par des experts :
            guides métiers, formations, établissements, témoignages, et bien plus encore. 
            Toutes ces ressources sont analysées et indexées par notre IA pour vous offrir 
            les recommandations les plus pertinentes.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Pourquoi nous faire confiance ?</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Technologie IA de pointe basée sur les dernières recherches</li>
            <li>Ressources validées par des conseillers d'orientation experts</li>
            <li>Approche personnalisée adaptée à chaque profil</li>
            <li>Mise à jour continue de notre base de données</li>
            <li>Respect total de la confidentialité de vos données</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
