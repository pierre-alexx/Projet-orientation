import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface DocumentCardProps {
  title: string
  description: string
  category: string
  tags: string[]
  fileSize: number
  onView: () => void
  onDownload: () => void
}

export default function DocumentCard({
  title,
  description,
  category,
  tags,
  fileSize,
  onView,
  onDownload
}: DocumentCardProps) {
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{title}</CardTitle>
            <CardDescription className="mt-1">{description}</CardDescription>
          </div>
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
            {category}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>{formatFileSize(fileSize)}</span>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={onView}>
                Voir
              </Button>
              <Button variant="outline" size="sm" onClick={onDownload}>
                Télécharger
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
