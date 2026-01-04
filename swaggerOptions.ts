import swaggerJSDoc from "swagger-jsdoc";

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API - Teste de Programador Pleno',
            version: '1.0.0'
        }
    },
    apis: ['./src/controllers/*.ts', './swaggerSchemas.ts'] // O swagger vai buscar anotações em todos os arquivos que estiver .ts
}

export const specs = swaggerJSDoc(options);