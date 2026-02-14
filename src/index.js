
export function countWords(text) {
    const paragraph = extractParagraph(text)
     const count = paragraph.flatMap((paragraphs)=> {
        if (!paragraphs) return []
        return scanDuplicateWords(paragraphs)
    })
    return count
}

function extractParagraph(text){
   return text.toLowerCase().split('\n')
}

function cleanWords(word) {
    return word.replace(/[.,\/#!$%\ˆ&\*;:{}=\-_`~()]/g, '')
}

function scanDuplicateWords(text) {
    const listWords = text.split(' ')
    const result = {}

    listWords.forEach(word => {
        if(word.length >= 3){
        const cleanedWord = cleanWords(word)
        result[cleanedWord] = (result[cleanedWord] ||0) + 1 
        }
    })
    return result
}