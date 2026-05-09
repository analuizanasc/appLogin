import { login } from '../src/appLogin.js';
import assert from 'node:assert';


describe('Testes do app Login', () => {
    it("deve exibir o texto 'Logado com Sucesso', após inserir senha e login correspondentes e válidos", () => {
        //arange
        const textoExibidoNoSucessoDoLogin = 'Logado com Sucesso';
        const loginInformado = 'aninha';
        const senhaInformada = 'teste123';

        //act
        const resultadoFuncao = login(loginInformado, senhaInformada);

        //assert
        assert.equal(resultadoFuncao, textoExibidoNoSucessoDoLogin)
    });
    it("deve exibir o texto 'Usuário não encontrado', após inserir senha e login não correspondente", () => {
        //arange
        const textoExibidoNoErro = 'Usuário não encontrado.';
        const loginInformado = 'aninha';
        const senhaInformada = 'teste12';

        //act
        const resultadoFuncao = login(loginInformado, senhaInformada);

        //assert
        assert.equal(resultadoFuncao, textoExibidoNoErro)
    });
});