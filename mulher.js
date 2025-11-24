const express = require("express")
const router = express.Router()

const app = express()
const porta = 3333

function mostraMulher(request, response){ //sempre que a função for um verbo do http, tem que ter os atributos de request e response
    // envia um objeto mulher
    response.json({
        nome: "Larissa Braga",
        imagem: "C:\Users\dtiDigital\Desktop\Projeto Backend\Larissa.jpg",
        minibio: "Engenheira de Materiais trabalhando como Analista de dados"
    }) 
}

function mostraPorta() {
    console.log("Servidor criado e rodando na porta ", porta)
}


app.use(router.get("/mulher", mostraMulher)) //informa qual o endereço usar e o que mostrar quando o endereço for chamado
app.listen(porta, mostraPorta)