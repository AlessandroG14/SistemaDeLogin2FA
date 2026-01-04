import axios from 'axios';
import server from "../../server";

import AuthController from "./AuthController";

const authController = new AuthController();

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

describe('Teste 2e2 das rotas de autenticação!', () => { // teste para saber se a class AuthController existe
    it('AuthController deve estar definido', () => {
        expect(AuthController).toBeDefined();
    });

    it('O metodo auth deve estar definido!', () => { // teste para saber se existe a actios auth
        expect(authController.auth).toBeDefined();
    });

    it('Se um e-mail inválido for enviado, deve retornar um erro { error: "E-mail inválido!"} com status 400!', async () =>{ // como vai requisiar o servidor é uma função assincrona
       
       
        const resultado = await axios.post('http://localhost:4000/auth', {
            email: 'alessandro.com',
            senha: '12356789'
        }, {
            validateStatus: (status) => {
                return (status >= 200 && status < 300) || status === 400;
            }
        });

        expect(resultado.status).toBe(400);
        expect(resultado.data.error).toBe('E-mail inválido!')
    }); 

    it('Se um e-mail não for enviado, deve retornar um erro { error: "E-mail  obrigatório!"} com status 400!', async () =>{ // como vai requisiar o servidor é uma função assincrona
       
       
        const resultado = await axios.post('http://localhost:4000/auth', {
            email: '',
            senha: '12356789'
        }, {
            validateStatus: (status) => {
                return (status >= 200 && status < 300) || status === 400;
            }
        });

        expect(resultado.status).toBe(400);
        expect(resultado.data.error).toBe('E-mail é obrigatório!');
    }); 

    it('Se a senha não for enviada, deve retornar um erro { error: "Senha obrigatório!"} com status 400!', async () =>{ // como vai requisiar o servidor é uma função assincrona
       
       
        const resultado = await axios.post('http://localhost:4000/auth', {
            email: 'alessandro@gmail.com',
            senha: ''
        }, {
            validateStatus: (status) => {
                return (status >= 200 && status < 300) || status === 400;
            }
        });

        expect(resultado.status).toBe(400);
        expect(resultado.data.error).toBe('A senha é obrigatória!');
    });

    it('Se a senha for enviada com menos de 8 caracteres deve retornar um erro { error: "A senha deve ter no mínimo 8 caracteres!"} com status 400!', async () =>{ // como vai requisiar o servidor é uma função assincrona
       
       
        const resultado = await axios.post('http://localhost:4000/auth', {
            email: 'alessandro@gmail.com',
            senha: '1234567'
        }, {
            validateStatus: (status) => {
                return (status >= 200 && status < 300) || status === 400;
            }
        });

        expect(resultado.status).toBe(400);
        expect(resultado.data.error).toBe('A senha deve ter no mínimo 8 caracteres!');
    });

    it( 'Caso as crendenciais tenha sido enviados corretamente e estão corretas, deve fazer a validação da senha e e-mail, caso validar, retornar {status: "sendCode"', async () =>{ // como vai requisiar o servidor é uma função assincrona
       
       
        const resultado = await axios.post('http://localhost:4000/auth', {
            email: 'alessandrodesenvolvedorweb@gmail.com',
            senha: '12345678'
        }, {
            validateStatus: (status) => {
                return (status >= 200 && status < 300) || status === 400;
            }
        });

        expect(resultado.status).toBe(200);
        expect(resultado.data.status).toBe('sendCode');
    });

    
    it( 'Caso as crendenciais tenha sido enviados corretamente e não estão corretas, deve fazer a validação da senha e e-mail e retornar {error: "E-mail e/ou senha inválidos!"}', async () =>{ // como vai requisiar o servidor é uma função assincrona
       
       
        const resultado = await axios.post('http://localhost:4000/auth', {
            email: 'alessandrodesenvolvedorweb@gmail.com',
            senha: '12345679'
        }, {
            validateStatus: (status) => {
                return (status >= 200 && status < 300) || status === 400;
            }
        });

        expect(resultado.status).toBe(400);
        expect(resultado.data.error).toBe('E-mail e/ou senha inválidos');
    });

});