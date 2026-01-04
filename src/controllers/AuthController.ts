import { Request, Response } from "express";
import { AuthSchemaValidator, TokenSchemaValidate } from "./schemas/AuthSchema";
import AuthService from "./services/AuthService";

const authService = new AuthService();

class AuthController {

 /**
  * @swagger 
  * /auth:
  *   post:
  *     summary: Faz o autenticação do usuário
  *     consumes: ['application/json']
  *     tags: [Auth]
  *     requestBody:
  *       required: true
  *       content:
  *         application/json:
  *           schema:
  *             type: object
  *             properties:
  *                email:
  *                    type: string
  *                    example: alessandrodesenvolvedorweb@gmail.com
  *                senha:
  *                     type: string
  *                     example: 12345678 
  *     responses:
  *       200:
  *         description: A confirmação de envio do código
  *         content:
  *           application/json:
  *             schema:
  *                 type: object
  *                 properties:
  *                     status:
  *                         type: string
  *                         example: sendCode
  *       500:
  *         description: Some serve error
  *       400:
  *         description: Bad Request (YUP)
  *         content:  
  *             application/json:
  *                 schema:
  *                     type: object
  *                     properties:
  *                         error:
  *                             type: string
  *                             example: E-mail e/ou senha inválido!
 */

    async auth(req: Request, res: Response){
        try {
            await AuthSchemaValidator.validate(req.body);

            const retornoService = await authService.execute(req.body.email, req.body.senha);
            res.json(retornoService);
        } catch (err: any) {
            res.status(400).json({error: err.message});
        };
    };

     /**
  * @swagger 
  * /token:
  *   post:
  *     summary: Faz a validação do token e gera um JWT válido 
  *     consumes: ['application/json']
  *     tags: [Auth]
  *     requestBody:
  *       required: true
  *       content:
  *         application/json:
  *           schema:
  *             type: object
  *             properties:
  *                token:
  *                    type: string
  *                    example: 329198 
  *                email:
  *                     type: string
  *                     example: alessandrodesenvolvedorweb@gmail.com
  *     responses:
  *       200:
  *         description: O JWT gerado do usuário
  *         content:
  *           application/json:
  *             schema: 
  *                 type: object
  *                 properties:
  *                     JWT:
  *                         type: string
  *                         example: codigo JWT
  *       500:
  *         description: Some serve error
  *       400:
  *         description: Bad Request (YUP)
  *         content:
  *           application/json:
  *             schema: 
  *                 type: object
  *                 properties:
  *                     erro:
  *                         type: string
  *                         example: Código inválido!
 */

    async token(req: Request, res: Response){
        try {
            await TokenSchemaValidate.validate(req.body);

            const retornoService = await authService.finalizarLogin(req.body.email, req.body.token);
            res.json(retornoService);
        } catch (err: any) {
            res.status(400).json({error: err.message});
        };
    };

};

export default AuthController