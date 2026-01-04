import AuthService from "./AuthService";

const authService = new AuthService();

describe('Testes de integração de UsuarioService', () => {

    it('A class UsuarioService deve estar definida!', () => { // aqui estou testando se a minha class usuario service está definida
        expect(AuthService).toBeDefined();
    });
    
    describe('Conjunto de teste da actions, execute()!', () => { // teste para saber se a actions execute existe
        it('O actions execute deve estar definida!', () => {
            expect(authService.execute).toBeDefined();
        });

        it('Caso o e-mail não exista devo retornar uma exceção!', async () => {
            expect(authService.execute('teste@gmail.com', '123')).rejects.toThrow('E-mail e/ou senha inválidos'); // Teste para saber se a exceção throw está funcionando, caso o email não exista
        });

        it('Caso a senha estiver incorreta devo retorna uma exceção', async () => { // aqui estou testando quando acontecer de fazer um envio com senha errada
            expect(authService.execute('alessandrodesenvolvedorweb@gmail.com', 'senha qualquer')).rejects.toThrow('E-mail e/ou senha inválidos');
        });

        it('Caso se ás crendeciais estiverem certa devo retornar um json com {status:"sendCode"}',  async () => { // aqui estou fazendo uma verificação de email é senha correto

            const resultadoAutenticacao = await authService.execute('alessandrodesenvolvedorweb@gmail.com', '12345678');

            expect(resultadoAutenticacao.status).toBe('sendCode');
        });
    });

});