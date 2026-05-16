# Backend TypeScript

REST API desarrollada con Node.js, Express, Sequelize y TypeScript para la gestión de productos.

## Frontend

🔗 https://frontend-typescript-five.vercel.app/

## Tecnologías Utilizadas

- Node.js
- Express
- TypeScript
- Sequelize
- MySQL
- Jest
- Swagger
- Valibot

## Características

- CRUD de productos
- API REST
- Validaciones
- Testing con Jest
- Documentación con Swagger
- Arquitectura modular

## Instalación

Clona el repositorio:

```bash
git clone https://github.com/Crowlley2001/Backend-Typescript.git
```

Instala dependencias:

```bash
npm install
```

Ejecuta el proyecto:

```bash
npm run dev
```

## Variables de Entorno

Crea un archivo `.env`:

```env
DATABASE_URL=TU_DATABASE
PORT=4000
```

## Endpoints

### Obtener productos

```http
GET /api/products
```

### Obtener producto por ID

```http
GET /api/products/:id
```

### Crear producto

```http
POST /api/products
```

### Actualizar producto

```http
PUT /api/products/:id
```

### Eliminar producto

```http
DELETE /api/products/:id
```

## Autor

Daniel Estrada
