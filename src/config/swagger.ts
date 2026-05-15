import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerOptions, SwaggerUiOptions } from "swagger-ui-express";

const options : swaggerJSDoc.Options = {
    swaggerDefinition : {
        openapi : '3.0.2',
        tags : [
            {
                name : 'Products',
                description : 'API oprations related to products'
            }
        ],
        info : {
            title : 'RES API Node.js / Express / TypeScript',
            version : "1.0.0",
            description : "API Docs for Products",
            contact : {
            name : "Daniel Estrada",
            url : "https://github.com/Crowlley2001"
        }
            }
    },
    apis : ['./src/router.ts']
}
const swaggerSpec = swaggerJSDoc(options)
const swaggerUiOptions : SwaggerUiOptions = {
customCss : `
/* Ocultar elementos originales */
.topbar-wrapper img, 
.topbar-wrapper span, 
.swagger-ui .topbar .link svg {
    display: none;
}

/* Forzar que el link no ocupe todo el ancho para que el texto se pegue a la foto */
.swagger-ui .topbar .link {
    width: auto;
    max-width: fit-content;
    text-decoration: none;
}

/* Contenedor alineado a la izquierda */
.topbar-wrapper {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 15px; 
    margin-left: 0;
}

/* La Foto */
.topbar-wrapper::before {
    content: '';
    display: block;
    width: 80px;
    height: 80px;
    background-image: url('/profile.png');
    background-size: cover;
    background-position: center;
    border-radius: 50%;
    flex-shrink: 0;
}

/* El Texto */
.topbar-wrapper::after {
    content: 'Daniel Parker'; 
    color: white;
    font-size: 30px;
    font-weight: bold;
    white-space: nowrap;
}

.swagger-ui .topbar {
    padding: 10px 0;
}
`,
    customSiteTitle : 'Documentacion REST API Express / TypeScript'
}
export default swaggerSpec
export {
    swaggerUiOptions
}
