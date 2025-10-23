import { parsePDF } from './parser'
import { chunkText } from './chunker'
import { generateEmbedding } from '../openai/embeddings'

export async function processPDF(buffer: Buffer) {
  // Parse PDF
  const { text, pages, info } = await parsePDF(buffer)
  
  // Chunk text
  const chunks = chunkText(text)
  
  // Generate embeddings for each chunk
  const processedChunks = await Promise.all(
    chunks.map(async (chunk, index) => ({
      ...chunk,
      embedding: await generateEmbedding(chunk.text),
      chunkIndex: index,
    }))
  )
  
  return {
    text,
    pages,
    info,
    chunks: processedChunks,
  }
}
