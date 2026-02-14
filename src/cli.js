//MARK: IMPORTS
import fs from 'fs';
import path from 'path';
import erroHandling from './erros/functionsErro.js';
import { countWords } from './index.js';
import { finalFile } from './helpers.js';
import { Command } from 'commander';
import chalk from 'chalk';


const program = new Command()
program
    .version('0.0.1')
    .option('-t, --text <string>', 'path to be process')
    .option('-d, --destiny <string>', 'path where to save final file')
    .action((options)=>{
        const {text, destiny} = options
        if(!text || !destiny) {
            console.log(chalk.red('Error! Insert correct Origin Path and Destiny Path'))
            program.help()
            return
        }
        const pathText = path.resolve(text)
        const pathDestiny = path.resolve(destiny)
        try{
            processFile(pathText, pathDestiny)
            console.log(chalk.green('Text processed successfully! xD'))
        } catch (erro) {
            console.log('Error processing text :( ')
        }
    })

program.parse()

// First Way to get Path Files to process, using Process.argv
// const pathFile = process.argv;
// const link = pathFile[2];
// const addres = pathFile[3];

function processFile(text, destiny) {
    fs.readFile(text, 'utf-8', (erro, text) => {
        try {
            if (erro) throw erro
            const result = countWords(text)
            createAndSaveFile(result, destiny)
        } catch(erro) {
            erroHandling(erro
        }
    })
}


//MARK: Promises using ASYNC/AWAIT 
async function createAndSaveFile(listWords, dir){
    const newFile = `${dir}/result.txt`
    const textWords = finalFile(listWords)
    try{
       await fs.promises.writeFile(newFile, textWords)
       console.log(chalk.green("File created succesfully!"))
    } catch(erro) {
        throw (erro)
    }
}

// //MARK: Promises Using THEN
// function createAndSaveFile(listWords, dir){
//     const newFile = `${dir}/result.txt`
//     const textWords = JSON.stringify(listWords)
    
//     fs.promises.writeFile(newFile, textWords)
//     .then(()=> {
//         console.log("File created succesfully!")
//     })
//     .catch((erro)=>{
//         throw erro
//     })
//     .finally(() => console.log("Operation Finished"))
// }