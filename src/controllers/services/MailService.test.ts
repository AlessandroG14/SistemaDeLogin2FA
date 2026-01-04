import dotenv from 'dotenv';

dotenv.config()

import MailService from "./MailService";


const mailService = new MailService();

describe('E-mail service!', () => {
    it('O service deve existir', () => {
        expect(MailService).toBeDefined();
    });

    describe('Conjunto de testes do metodo execute', () => {
        it('O netodo execute deve estar definido!', () => {
            expect(mailService.execute).toBeDefined();
        });

        it('Caso todos os dados obrigatórios não estiverem deifinidos retornar uma exceção!',
            async () => {
                expect(mailService.execute('alessandro14081993gnail.com', 
                    'Alectormaisconceitor@live.com', '', "<></>")).rejects.toThrow();
        });
    }); 
});