// Função responsável por listar todos os produtos
function listarProdutos(req, res){
    //lista de produtos
     const produtos = [
        {id: 1 , nome: 'Notebook', preco: 7000},
        {id: 2, nome: 'Mouse',preco: 80}

    ];
    
    //Exibe a lista de produtos em JSON
    req.json(produtos);

}

// Exporta a função para que ela possa ser utilizada em outros arquivos
module.exports = {
    listarProdutos
};