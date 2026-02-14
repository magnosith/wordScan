function filterOccurrencies(paragraph) {
   return Object.keys(paragraph).filter(key => paragraph[key] > 1)
}

function finalFile(listWords){
    let finalText = ''
    listWords.forEach((paragraph, indice) => {
        const duplicated = filterOccurrencies(paragraph).join(', ')
        if (duplicated != ''){
            finalText += `Words duplicated in Paragraph ${indice + 1}: ${duplicated} \n`
        }
    })
    return finalText
}

export {finalFile}