const express = require("express")
const router = express.Router()

const app = express()
const porta = 3333

const mulheres = [
    {
        nome: "Larissa Braga",
        imagem: "C:\Users\dtiDigital\Desktop\Projeto Backend\Larissa.jpg",
        minibio: "Engenheira de Materiais trabalhando como Analista de dados"
    },
    {
        nome: "Iana Chan",
        imagem: "https://bit.ly/3JCXBqP",
        minibio: "Fundadora da Programaria"
    },
    {
        nome: "Nina da Hora",
        imagem: "https://bit.ly/3FKpFaz",
        minibio: "Hacker antirracista"
    },

]
function mostraMulheres(request, response){ //sempre que a função for um verbo do http, tem que ter os atributos de request e response
    response.json(mulheres)
}

function mostraPorta() {
    console.log("Servidor criado e rodando na porta ", porta)
}

app.use(router.get("/mulheres", mostraMulheres))
app.listen(porta, mostraPorta)