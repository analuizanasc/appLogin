/* Exercício:

Preciso de uma função capaz de receber duas entradas: Login e Senha. Ela deverá navegar em um lista pre-existente, com 3 usuários 
e então retornar o texto “Logado com sucesso.” caso exista um usuário com login e senha iguais aos informados.
 Caso não exista um usuário com login e senha informados, uma mensagem dizendo “Usuário não encontrado.” deverá ser exibida.  */

// Criar funcao capaz de receber login e senha
// Criar lista com 3 usuários
// Buscar por cada elemento para ver se tem login e senha iguais
// retornar "Logado com Sucesso"se tiver correspondencias
// retornar “Usuário não encontrado.” se nao tiver correspondencia

const usuarios = [
    {
        login: 'aninha',
        senha: 'teste123'
    },
    {
        login: 'carlos',
        senha: '123'
    },
    {
        login: 'joana',
        senha: 'teste13!'
    }
];

/* export function login(login, senha) {

    let textoLogin = 'Usuário não encontrado.';

    usuarios.forEach(function (usuario) {
        if (login == usuario.login && senha == usuario.senha) {
            textoLogin = 'Logado com Sucesso';
        };
    });
    return textoLogin;

} */

export function login(login, senha) {

    let textoLogin = 'Usuário não encontrado.';

    for ( let usuario of usuarios){
        if (login == usuario.login && senha == usuario.senha) {
            textoLogin = 'Logado com Sucesso';
        };
    };
    return textoLogin;

}