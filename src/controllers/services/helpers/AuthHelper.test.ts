import { gerarCodigo } from "./AuthHelper";

describe('Teste do helper de autenticação!', () => {
    it('A função gerar código deve estar definida!', () => {
        expect(gerarCodigo).toBeDefined();
    });
    it('A funçao gerarCodigo deve retornar uma string com 6 caracteres!', () => {
        expect(gerarCodigo().length).toBe(6);
    });
});