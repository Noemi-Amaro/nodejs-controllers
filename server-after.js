const express = require('express'); // Importa as bibliotecas do express
const app = express(); // Criando a aplicação do servidor
const PORT = 3000; //Definindo a porta do servidor


// Importa a função "listarProdutos" do controller
const { listarProdutos } = require(".controllers/productsController.js");

// Cria a rota get para /produtos, quando acessarmos a rota, a função listarProdutos será executada
app.get("/produtos", listarProdutos);

// Inicia o servidor na porta definida
app.listen(PORT, () => {
    console.log(`server running into http://localhost:${PORT}/produtos`);
});
