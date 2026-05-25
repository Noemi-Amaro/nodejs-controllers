// Função responsável por listar os usuários
function listarUsuarios(req, res){
    // Cria uma lista de usuários em memória
    const usuarios = [
        {id:1, nome: "Bernardo"},
        {id:2, nome: "Catarina"},   
    ];
    //retorna a lista de usuários em JSON
    res.json(usuarios);
}

// Exporta a função
module.exports= {
    listarUsuarios
};