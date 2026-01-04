// arquivo de testes, pra rodar os meus testes preciso criar uns comandos, scripts no package.json
// precisa instalar o axios para entrar em contato com uma rota
// depois de configurar faz o teste já esperando o erro para depois corrigir
import axios from 'axios';
import server from './server';

describe('Testando o servidor', () => {

    beforeAll((done) => {

          server.on('listening', () => { // aqui estou sinalizando que o teste só deve começar quando o servidor estiver rodando
            done();
          })  
        });

        afterAll((done) => { // depois de todos os testes eu quero finalisou o servidor
            server.close(() => {
                done();
            })
        });

    it('O servidor deve estar rodando na porta 4000', async () => { // precisa ser uma função assincrona, pois o servidor demora um pouco para responder
    
        const response = await axios.get('http://localhost:4000');
        expect(response.status).toBe(200); // basicamente estou esperando que meu servidor esteja rodando
        
    });

    it('A rota do swagger deve retornar 200', async () => {
        const response = await axios.get('http://localhost:4000/docs'); // aqui estou sinalizando para acessar a minha rota do swagger que está no server /docs
        expect(response.status).toBe(200);
    });
});

// em quanto o servidor ts-node estiver rodando, não posso rodar teste porque vai dar erro.