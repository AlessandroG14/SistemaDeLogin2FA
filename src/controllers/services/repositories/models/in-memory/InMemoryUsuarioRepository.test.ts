import InMemoryUsuarioRepository from './InMemoryUsuarioRepository';

const inMemoryUsuarioRepository = new InMemoryUsuarioRepository();

describe('Teste unitarios de usuário repository', () => {
    it('A class tem InMemoryUsuarioRepository tem que está criada!', () => {
        expect(InMemoryUsuarioRepository).toBeDefined(); // Aqui estou verificando se essa class realmente existe
    });

    describe('Grupo de testes unitários do método getByEmail', () => {
         it('O metodo getByEmail, deve estar definido InMemoryUsuarioRepository!', () => { // esse teste é para verificar se o metodo de buscar um usuario por e-mail está definido
                expect(inMemoryUsuarioRepository.getByEmail).toBeDefined();
        });

        it('Caso não encontrar um e-mail, deve retornar null', () => { // aqui vou testar se está retornando algo, um objeto vazio alguma coisa se tiver um e-mail. 
            expect(inMemoryUsuarioRepository.getByEmail('test@gmail.com')).toBe(null)
        });

        it('Caso existir usuário com o e-mail, retonar o objeto de usuário', () => { // teste para saber se está retornando um usuario com email existente
            const retorno = inMemoryUsuarioRepository.getByEmail('alessandrodesenvolvedorweb@gmail.com');
            expect(retorno?.email).toBe('alessandrodesenvolvedorweb@gmail.com') // ? vai garantir que o meu teste não quebre
        });

    });
    

});