const productSchema = {
  type: 'object',
  properties: {
    id: {
      type: 'integer',
      example: 1
    },
    name: {
      type: 'string',
      example: 'Monitor Curvo de 49 Pulgadas'
    },
    price: {
      type: 'number',
      example: 399
    },
    availability: {
      type: 'boolean',
      example: true
    }
  }
}

const productResponse = {
  type: 'object',
  properties: {
    data: {
      $ref: '#/components/schemas/Product'
    }
  }
}

const idParameter = {
  in: 'path',
  name: 'id',
  description: 'Identificador único del producto',
  required: true,
  schema: {
    type: 'integer'
  }
}

const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'REST API Node.js / Express / TypeScript',
    version: '1.0.0',
    description: 'Documentación de la API REST para administrar productos.',
    contact: {
      name: 'Daniel Estrada',
      url: 'https://github.com/Crowlley2001'
    }
  },
  servers: [
    {
      url: 'https://backend-typescript-psi.vercel.app',
      description: 'Servidor de producción'
    },
    {
      url: 'http://localhost:4000',
      description: 'Servidor local'
    }
  ],
  tags: [
    {
      name: 'Products',
      description: 'Operaciones relacionadas con productos'
    }
  ],
  components: {
    schemas: {
      Product: productSchema,
      ProductInput: {
        type: 'object',
        required: ['name', 'price'],
        properties: {
          name: {
            type: 'string',
            example: 'Monitor Curvo de 49 Pulgadas'
          },
          price: {
            type: 'number',
            minimum: 1,
            example: 399
          }
        }
      },
      ProductUpdate: {
        type: 'object',
        required: ['name', 'price', 'availability'],
        properties: {
          name: {
            type: 'string',
            example: 'Monitor Curvo de 49 Pulgadas'
          },
          price: {
            type: 'number',
            minimum: 1,
            example: 399
          },
          availability: {
            type: 'boolean',
            example: true
          }
        }
      },
      Error: {
        type: 'object',
        properties: {
          error: {
            type: 'string',
            example: 'Producto no encontrado'
          }
        }
      }
    }
  },
  paths: {
    '/api/products': {
      get: {
        summary: 'Obtener todos los productos',
        tags: ['Products'],
        responses: {
          '200': {
            description: 'Lista de productos',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    data: {
                      type: 'array',
                      items: {
                        $ref: '#/components/schemas/Product'
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        summary: 'Crear un producto',
        tags: ['Products'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ProductInput'
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Producto creado',
            content: {
              'application/json': {
                schema: productResponse
              }
            }
          },
          '400': {
            description: 'Datos de entrada inválidos'
          }
        }
      }
    },
    '/api/products/{id}': {
      get: {
        summary: 'Obtener un producto por ID',
        tags: ['Products'],
        parameters: [idParameter],
        responses: {
          '200': {
            description: 'Producto encontrado',
            content: {
              'application/json': {
                schema: productResponse
              }
            }
          },
          '404': {
            description: 'Producto no encontrado'
          }
        }
      },
      put: {
        summary: 'Actualizar un producto',
        tags: ['Products'],
        parameters: [idParameter],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ProductUpdate'
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Producto actualizado',
            content: {
              'application/json': {
                schema: productResponse
              }
            }
          },
          '400': {
            description: 'Datos de entrada inválidos'
          },
          '404': {
            description: 'Producto no encontrado'
          }
        }
      },
      patch: {
        summary: 'Cambiar la disponibilidad de un producto',
        tags: ['Products'],
        parameters: [idParameter],
        responses: {
          '200': {
            description: 'Disponibilidad actualizada',
            content: {
              'application/json': {
                schema: productResponse
              }
            }
          },
          '404': {
            description: 'Producto no encontrado'
          }
        }
      },
      delete: {
        summary: 'Eliminar un producto',
        tags: ['Products'],
        parameters: [idParameter],
        responses: {
          '200': {
            description: 'Producto eliminado',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    data: {
                      type: 'string',
                      example: 'Producto eliminado'
                    }
                  }
                }
              }
            }
          },
          '404': {
            description: 'Producto no encontrado'
          }
        }
      }
    }
  }
}

export default swaggerSpec
