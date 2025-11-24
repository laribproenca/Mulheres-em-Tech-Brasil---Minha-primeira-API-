const mongoose = require('mongoose')
require('dotenv').config()
/* O javascript é uma linguagem que resolve um problema por vez, e quando precisamos de uma série
de instruções que possuem dependência das anteriores precisamos pedir para que a execução anterior 
seja atendida primeiro.
*/
async function conectaBancoDeDados() { 
    /*O await serve para que o node não pare de atender outras pessoas usuárias
    quando nós realizamos uma operação demorada em nosso programa.
    */
    try {
        console.log("A conexão com o banco de dados iniciou")

        /*O await serve para que o node não pare de atender outras pessoas usuárias
        quando nós realizamos uma operação demorada em nosso programa.
        */
        await mongoose.connect(process.env.MONGO_URL)
    
        console.log("Conexão com o banco de dados feita com sucesso!")

    } catch (erro){
        console.log(erro)
    }
}

module.exports = conectaBancoDeDados