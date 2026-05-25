// Importando o express
const express = require ('express');
const app = express();
const PORT = 3000;

//Importa os Controllers
const { listarProdutos } = require("./controllers/productsController.js");
const { listarUsuarios } = require("./controllers/usersController.js");

// rota para usuários
app.get("/usuarios", listarUsuarios);

app.listen(PORT, () => {
    console.log(`server running into http://localhost:${PORT}`);

});