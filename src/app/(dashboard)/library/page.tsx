'use client'

import { useState } from 'react'
import DocumentCard from '@/components/library/DocumentCard'
import SearchBar from '@/components/library/SearchBar'
import PDFViewer from '@/components/library/PDFViewer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

// Mock data - will be replaced with real data from Supabase
const mockDocuments = [
  {
    id: '1',
    title: 'Guide Orientation Lycée',
    description: 'Guide complet pour l\'orientation au lycée avec toutes les filières disponibles',
    category: 'Orientation',
    tags: ['lycée', 'orientation', 'guide'],
    fileSize: 1024000,
    filePath: '/pdfs/guide-orientation-lycee.pdf'
  },
  {
    id: '2',
    title: 'Métiers du Numérique',
    description: 'Présentation détaillée des métiers du secteur numérique et des compétences requises',
    category: 'Métiers',
    tags: ['numérique', 'métiers', 'informatique'],
    fileSize: 2048000,
    filePath: '/pdfs/metiers-numerique.pdf'
  },
  {
    id: '3',
    title: 'Formations Post-Bac',
    description: 'Guide des formations disponibles après le baccalauréat : université, BTS, IUT, etc.',
    category: 'Formations',
    tags: ['post-bac', 'formations', 'université'],
    fileSize: 1536000,
    filePath: '/pdfs/formations-post-bac.pdf'
  }
]

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDocument, setSelectedDocument] = useState<typeof mockDocuments[0] | null>(null)
  const [filteredDocuments, setFilteredDocuments] = useState(mockDocuments)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim() === '') {
      setFilteredDocuments(mockDocuments)
    } else {
      const filtered = mockDocuments.filter(doc =>
        doc.title.toLowerCase().includes(query.toLowerCase()) ||
        doc.description.toLowerCase().includes(query.toLowerCase()) ||
        doc.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      )
      setFilteredDocuments(filtered)
    }
  }

  const handleViewDocument = (document: typeof mockDocuments[0]) => {
    setSelectedDocument(document)
  }

  const handleDownloadDocument = (document: typeof mockDocuments[0]) => {
    // In a real app, this would trigger a download
    console.log('Downloading:', document.title)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Bibliothèque de ressources</h1>
        <p className="text-gray-600">Explorez notre collection de guides et documents d'orientation</p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Rechercher dans la bibliothèque</CardTitle>
          <CardDescription>
            Trouvez les ressources qui correspondent à vos besoins d'orientation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SearchBar onSearch={handleSearch} />
        </CardContent>
      </Card>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            {searchQuery ? `Résultats pour "${searchQuery}"` : 'Toutes les ressources'}
          </h2>
          <span className="text-sm text-gray-500">
            {filteredDocuments.length} document{filteredDocuments.length > 1 ? 's' : ''}
          </span>
        </div>

        {filteredDocuments.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500">Aucun document trouvé pour votre recherche.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocuments.map((document) => (
              <DocumentCard
                key={document.id}
                title={document.title}
                description={document.description}
                category={document.category}
                tags={document.tags}
                fileSize={document.fileSize}
                onView={() => handleViewDocument(document)}
                onDownload={() => handleDownloadDocument(document)}
              />
            ))}
          </div>
        )}
      </div>

      {/* PDF Viewer Modal */}
      {selectedDocument && (
        <PDFViewer
          isOpen={!!selectedDocument}
          onClose={() => setSelectedDocument(null)}
          pdfUrl={selectedDocument.filePath}
          title={selectedDocument.title}
        />
      )}
    </div>
  )
}
