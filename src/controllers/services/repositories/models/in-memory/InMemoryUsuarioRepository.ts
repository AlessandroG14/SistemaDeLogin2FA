// import { v4 as uuidv4} from 'uuid';

import { Usuario } from "../Usuario";

class InMemoryUsuarioRepository{

    private usuario: Usuario[] = [];

    constructor (){
        this.usuario = [{
            id: '52bc5388-6d51-405e-b905-7a49c2352084',
            nome: 'Alector javier Pereira',
            email: 'alessandrodesenvolvedorweb@gmail.com',
            senha: '$2b$12$bvqACzQpRGyRpDn0QiRCr.45IbALbLWw.x/cDOGM6J2Z3JHJJYuX2',
        }];
    };

    getByEmail(email: string){
       const usuario = this.usuario.find((usuario) => usuario.email === email);
       if(!usuario){ // se não encontrar o usuario vai retornar null
        return null
       };
       return usuario;
       
       
    };

    salvarToken(email: string, token: string){
        const index = this.usuario.findIndex((usuario) => usuario.email === email);

        this.usuario[index].token = token;

        console.log(this.usuario[index])
    };
};

export default InMemoryUsuarioRepository;