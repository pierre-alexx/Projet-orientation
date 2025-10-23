import pdf from 'pdf-parse'

export async function parsePDF(buffer: Buffer) {
  try {
    const data = await pdf(buffer)
    return {
      text: data.text,
      pages: data.numpages,
      info: data.info,
    }
  } catch (error) {
    throw new Error('Failed to parse PDF')
  }
}
