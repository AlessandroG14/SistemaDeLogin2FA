import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import  jwt from 'jsonwebtoken';

import MailService from './MailService';
import InMemoryUsuarioRepository from "./repositories/models/in-memory/InMemoryUsuarioRepository";


import { gerarCodigo } from './helpers/AuthHelper';

dotenv.config()

const mailService = new MailService
const inMemoryUsuarioRepository = new InMemoryUsuarioRepository(); // depois fazer injeção d depedencia

class AuthService {
    async execute(email: string, senha: string){ // como tem envio de e-mail, as fuções tem que ser assincrona
        const dadosUsuario = inMemoryUsuarioRepository.getByEmail(email);

        if(!dadosUsuario){
            throw new Error('E-mail e/ou senha inválidos');
        };

        const comparaDeSenha = await bcrypt.compare(senha, dadosUsuario.senha);

        if(!comparaDeSenha){
            throw new Error('E-mail e/ou senha inválidos');
        };

        const codigo = gerarCodigo();
        console.log(codigo)

        inMemoryUsuarioRepository.salvarToken(email, codigo);

        if(process.env.ENVIROMENT === 'production'){
            await mailService.execute(
            'alessandro14081993@gmail.com',
             dadosUsuario.email, 'Seu código chegou',
            `<b> Olá, ${dadosUsuario.nome}!</b>
            <br/>
            
            <p>Chegou seu código!</p>
            <br/>
            
            <b>${codigo}</b>

            <br/><br/>

            Atenciosamente, <br/>

            alessandro14081993@gmail.com

            ` );
        };


        return {status: 'sendCode'};

    };

    async finalizarLogin(emailUsuario: string, token: string){

        const dadosUsuario = inMemoryUsuarioRepository.getByEmail(emailUsuario)

        if(!dadosUsuario){
            throw new Error('E-mail inválido');
        };

        const {id, nome, email} = dadosUsuario; // vou usar no meu JWT

        if(dadosUsuario.token && dadosUsuario.token === token){
            const token = jwt.sign({id, nome, email}, process.env.JWT_Key as string);
            inMemoryUsuarioRepository.salvarToken(email, '');
            return {jwt: token };
        };

        throw new Error('Token não encontrado!');
    }
};

export default AuthService;