// Antes de criar um projeto que usa as dependências do express, abra o terminal e execute:
// npm init -y + npm install express
// não se esqueça de crira um arquivo".gitignore"para os node_modules, pois os módulos não podem ser versionados.

// Importa as bibliotecas do express
const express = require ("express");

// Criando a aplicação do servidor
const app = express();

//Definindo a porta onde o servidor irá rodar
const PORT = 3000;

//criando uma rota "/produtos" com método GET
app.get("/produtos", (req, res)=>{
    //criando uma lista de produtos em memória
    const produtos = [
        {id: 1 , nome: 'Notebook', preco: 7000},
        {id: 2, nome: 'Mouse',preco: 80}

    ];
    //Retorna a lista em formato JSON
    res.json(produtos);

});

//INICIANDO O SERVIDOR NA PORTA DEFINIDA
app.listen(PORT, ()=>{
    console.log(`server running into http://localhost:${PORT}`);
});
