export function chunkText(text: string, chunkSize: number = 1000, overlap: number = 200) {
  const chunks = []
  let start = 0
  
  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length)
    const chunk = text.slice(start, end)
    
    if (chunk.trim()) {
      chunks.push({
        text: chunk.trim(),
        start,
        end,
      })
    }
    
    start = end - overlap
  }
  
  return chunks
}
