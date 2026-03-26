const documentacao = {
    openapi: '3.0.0',
    info: {
        title: 'API Ordem de Serviços',
        description: 'Documentação da API de Ordens de Serviços',
        version: "1.0.0",
    },
    servers: [
        {
            url: 'http://localhost:3000',
            description: 'Servidor Local',
        },
    ],
    tags: [
        {
            name: 'Usuários',
            description: 'Operações relacionadas aos usuários',
        },
        {
            name: 'Departamentos',
            description: 'Operações relacionadas aos departamentos',
        },
        {
            name: 'Ordem de Serviços',
            description: 'Operações relacionadas às ordens de serviços',
        },
    ],
    paths: {
        '/usuarios': {
            get: {
                tags: ['Usuários'],
                summary: 'Lista os usuários',
                responses: {
                    200: {
                        description: 'Dados obtidos com sucesso',
                        content: {
                            'application/json': {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Lista_Usuarios" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Usuários'],
                summary: 'Cadastra um novo usuário',
                description: 'Recebe nome, email e senha para cadastrar um novo usuário',
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastro_Usuarios"
                            }
                        }
                    }
                },
                responses: {
                    201: { description: "Usuário cadastrado com sucesso" },
                    400: { description: "Erro na requisição (Preencha todos os campos)" },
                    500: { description: "Erro interno no servidor" }
                }
            }
        },
        '/usuarios/{id_usuario}': {
            put: {
                tags: ['Usuários'],
                summary: 'Atualiza um usuário',
                description: 'Atualiza os dados de um usuário existente, sendo necessário informar o id do usuário e os dados a serem atualizados',
                parameters: [
                    {
                        name: 'id_usuario',
                        in: 'path',
                        required: true,
                        description: 'ID do usuário a ser atualizado',
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizacao_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Usuário atualizado com sucesso",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Usuário atualizado com sucesso" }
                            }
                        }
                    },
                    400: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Usuário não encontrado" }
                            }
                        }
                    },
                    500: { description: "Erro interno no servidor" }
                }
            },
            patch: {
                tags: ['Usuários'],
                summary: 'Atualiza parcialmente um usuário',
                description: 'Atualiza parcialmente os dados de um usuário existente, sendo necessário informar o id do usuário e os dados a serem atualizados',
                parameters: [
                    {
                        name: 'id_usuario',
                        in: 'path',
                        required: true,
                        description: 'ID do usuário a ser atualizado',
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizacao_Parcial_Usuario"
                            },
                            examples: {
                                apenas_nome: {summary: "Atualizar apenas o nome", value: {nome: "Novo Nome"}},
                                apenas_email: {summary: "Atualizar apenas o email", value: {email: "novo@email"}}
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Usuário atualizado com sucesso",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Usuário atualizado com sucesso" }
                            }
                        }
                    },
                    400: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Usuário não encontrado" }
                            }
                        }
                    },
                    500: { description: "Erro interno no servidor" }
                }
            },
            delete: {
                tags: ['Usuários'],
                summary: 'Deleta um usuário',
                description: 'Deleta um usuário existente, sendo necessário informar o id do usuário',
                parameters: [
                    {
                        name: 'id_usuario',
                        in: 'path',
                        required: true,
                        description: 'ID do usuário a ser deletado',
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Usuário deletado com sucesso",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Usuário deletado com sucesso" }
                            }
                        }
                    },
                    400: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Usuário não encontrado" }
                            }
                        }
                    },
                    500: { description: "Erro interno no servidor" }
                }
            }
        },
        '/departamentos': {
            get: {
                tags: ['Departamentos'],
                summary: 'Lista os departamentos',
                responses: {
                    200: {
                        description: 'Dados obtidos com sucesso',
                        content: {
                            'application/json': {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Lista_Departamentos" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Departamentos'],
                summary: 'Cadastra um departamento',
                description: 'Cadastra um novo departamento',
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastro_Departamento"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Departamento cadastrado com sucesso",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Departamento cadastrado com sucesso" }
                            }
                        }
                    },
                    500: { description: "Erro interno no servidor" }
                }
            }
        },
        '/departamentos/{id_departamentos}': {
            put: {
                tags: ['Departamentos'],
                summary: 'Atualiza um departamento',
                description: 'Atualiza os dados de um departamento existente, sendo necessário informar o id do departamento e os dados a serem atualizados',
                parameters: [
                    {
                        name: 'id_departamentos',
                        in: 'path',
                        required: true,
                        description: 'ID do departamento a ser atualizado',
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizacao_Departamento"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Departamento atualizado com sucesso",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Departamento atualizado com sucesso" }
                            }
                        }
                    },
                    400: {
                        description: "Departamento não encontrado",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Departamento não encontrado" }
                            }
                        }
                    },
                    500: { description: "Erro interno no servidor" }
                }
            },
            patch: {
                tags: ['Departamentos'],
                summary: 'Atualiza parcialmente um departamento',
                description: 'Atualiza parcialmente os dados de um departamento existente, sendo necessário informar o id do departamento e os dados a serem atualizados',
                parameters: [
                    {
                        name: 'id_departamentos',
                        in: 'path',
                        required: true,
                        description: 'ID do departamento a ser atualizado',
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizacao_Parcial_Departamento"
                            },
                            examples: {
                                apenas_nome: {summary: "Atualizar apenas o nome", value: {nome: "Novo Nome TI"}},
                                apenas_descricao: {summary: "Atualizar apenas a descrição", value: {descricao: "Nova Descrição"}}
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Departamento atualizado com sucesso",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Departamento atualizado com sucesso" }
                            }
                        }
                    },
                    400: {
                        description: "Departamento não encontrado",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Departamento não encontrado" }
                            }
                        }
                    },
                    500: { description: "Erro interno no servidor" }
                }
            },
            delete: {
                tags: ['Departamentos'],
                summary: 'Deleta um departamento',
                description: 'Deleta um departamento existente, sendo necessário informar o id do departamento',
                parameters: [
                    {
                        name: 'id_departamentos',
                        in: 'path',
                        required: true,
                        description: 'ID do departamento a ser deletado',
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Departamento deletado com sucesso",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Departamento deletado com sucesso" }
                            }
                        }
                    },
                    400: {
                        description: "Departamento não encontrado ou possui vínculos",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Não é possível deletar. O departamento possui ordens de serviço vinculadas." }
                            }
                        }
                    },
                    500: { description: "Erro interno no servidor" }
                }
            }
        },
        '/ordem_servicos': {
            get: {
                tags: ['Ordem de Serviços'],
                summary: 'Lista as ordens de serviços',
                responses: {
                    200: {
                        description: 'Dados obtidos com sucesso',
                        content: {
                            'application/json': {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Lista_Ordem_Servicos" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Ordem de Serviços'],
                summary: 'Cadastra uma ordem de serviço',
                description: 'Cadastra uma nova ordem de serviço',
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastro_Ordem_Servico"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Ordem de serviço cadastrada com sucesso",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Ordem de serviço cadastrada com sucesso" }
                            }
                        }
                    },
                    500: { description: "Erro interno no servidor" }
                }
            }
        },
        '/ordem_servicos/{id_ordem}': {
            put: {
                tags: ['Ordem de Serviços'],
                summary: 'Atualiza uma ordem de serviço',
                description: 'Atualiza os dados de uma ordem de serviço existente, sendo necessário informar o id da ordem de serviço e os dados a serem atualizados',
                parameters: [
                    {
                        name: 'id_ordem',
                        in: 'path',
                        required: true,
                        description: 'ID da ordem de serviço a ser atualizada',
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizacao_Ordem_Servico"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Ordem de serviço atualizada com sucesso",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Ordem de serviço atualizada com sucesso" }
                            }
                        }
                    },
                    400: {
                        description: "Ordem de serviço não encontrada",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Ordem de serviço não encontrada" }
                            }
                        }
                    },
                    500: { description: "Erro interno no servidor" }
                }
            },
            patch: {
                tags: ['Ordem de Serviços'],
                summary: 'Atualiza parcialmente uma ordem de serviço',
                description: 'Atualiza parcialmente os dados de uma ordem de serviço existente',
                parameters: [
                    {
                        name: 'id_ordem',
                        in: 'path',
                        required: true,
                        description: 'ID da ordem de serviço a ser atualizada',
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizacao_Parcial_Ordem_Servico"
                            },
                            examples: {
                                alterar_status: { summary: "Alterar status", value: { status: "concluida" } },
                                alterar_prioridade: { summary: "Alterar prioridade", value: { prioridade: "alta" } }
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Ordem de serviço atualizada com sucesso",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Ordem de serviço atualizada com sucesso" }
                            }
                        }
                    },
                    400: {
                        description: "Ordem de serviço não encontrada",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Ordem de serviço não encontrada" }
                            }
                        }
                    },
                    500: { description: "Erro interno no servidor" }
                }
            },
            delete: {
                tags: ['Ordem de Serviços'],
                summary: 'Deleta uma ordem de serviço',
                description: 'Deleta uma ordem de serviço existente',
                parameters: [
                    {
                        name: 'id_ordem',
                        in: 'path',
                        required: true,
                        description: 'ID da ordem de serviço a ser deletada',
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Ordem de serviço deletada com sucesso",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Ordem de serviço deletada com sucesso" }
                            }
                        }
                    },
                    400: {
                        description: "Ordem de serviço não encontrada",
                        content: {
                            "application/json": {
                                schema: { type: "string", example: "Ordem de serviço não encontrada" }
                            }
                        }
                    },
                    500: { description: "Erro interno no servidor" }
                }
            }
        }
    },
    components: {
        schemas: {
            Lista_Usuarios: {
                type: "object",
                properties: {
                    id_usuario: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Ana Silva" },
                    email: { type: "string", example: "ana@exemplo.com" },
                    senha: { type: "string", example: "senha123" }
                }
            },
            Cadastro_Usuarios: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "Ana Silva" },
                    email: { type: "string", example: "ana@exemplo.com" },
                    senha: { type: "string", example: "senha123" }
                }
            },
            Atualizacao_Usuario: {
                type: "object",
                required: ["nome", "email", "senha"],
                properties: {
                    nome: { type: "string", example: "Ana Silva" },
                    email: { type: "string", example: "ana@exemplo.com" },
                    senha: { type: "string", example: "senha123" }
                }
            },
            Lista_Departamentos: {
                type: "object",
                properties: {
                    id_departamentos: { type: "integer", example: 1 },
                    nome: { type: "string", example: "TI" },
                    descricao: { type: "string", example: "Tecnologia e Informação" }
                }
            },
            Cadastro_Departamento: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "TI" },
                    descricao: { type: "string", example: "Tecnologia e Informação" }
                }
            },
            Atualizacao_Departamento: {
                type: "object",
                required: ["nome", "descricao"],
                properties: {
                    nome: { type: "string", example: "TI" },
                    descricao: { type: "string", example: "Tecnologia e Informação" }
                }
            },
            Lista_Ordem_Servicos: {
                type: "object",
                properties: {
                    id_ordem: { type: "integer", example: 1 },
                    numero_ordem: { type: "integer", example: 1001 },
                    titulo: { type: "string", example: "Trocar cabo de rede" },
                    descricao: { type: "string", example: "Ponto de rede da sala 203 está sem conexão" },
                    prioridade: { type: "string", example: "media" },
                    status: { type: "string", example: "aberta" },
                    data: { type: "string", example: "2026-02-26" },
                    id_usuario: { type: "integer", example: 1 },
                    id_departamentos: { type: "integer", example: 1 }
                }
            },
            Cadastro_Ordem_Servico: {
                type: "object",
                properties: {
                    numero_ordem: { type: "integer", example: 1001 },
                    titulo: { type: "string", example: "Trocar cabo de rede" },
                    descricao: { type: "string", example: "Ponto de rede da sala 203 está sem conexão" },
                    prioridade: { type: "string", example: "media" },
                    status: { type: "string", example: "aberta" },
                    data: { type: "string", example: "2026-02-26" },
                    id_usuario: { type: "integer", example: 1 },
                    id_departamentos: { type: "integer", example: 1 }
                }
            },
            Atualizacao_Ordem_Servico: {
                type: "object",
                required: ["numero_ordem", "titulo", "descricao", "prioridade", "status", "data", "id_usuario", "id_departamentos"],
                properties: {
                    numero_ordem: { type: "integer", example: 1001 },
                    titulo: { type: "string", example: "Trocar cabo de rede" },
                    descricao: { type: "string", example: "Ponto de rede da sala 203 está sem conexão" },
                    prioridade: { type: "string", example: "media" },
                    status: { type: "string", example: "aberta" },
                    data: { type: "string", example: "2026-02-26" },
                    id_usuario: { type: "integer", example: 1 },
                    id_departamentos: { type: "integer", example: 1 }
                }
            },
            Atualizacao_Parcial_Usuario: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "Ana Silva" },
                    email: { type: "string", example: "ana@exemplo.com" },
                    senha: { type: "string", example: "senha123" }
                }
            },
            Atualizacao_Parcial_Departamento: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "TI" },
                    descricao: { type: "string", example: "Tecnologia e Informação" }
                }
            },
            Atualizacao_Parcial_Ordem_Servico: {
                type: "object",
                properties: {
                    numero_ordem: { type: "integer", example: 1001 },
                    titulo: { type: "string", example: "Trocar cabo de rede" },
                    descricao: { type: "string", example: "Ponto de rede da sala 203 está sem conexão" },
                    prioridade: { type: "string", example: "media" },
                    status: { type: "string", example: "aberta" },
                    data: { type: "string", example: "2026-02-26" },
                    id_usuario: { type: "integer", example: 1 },
                    id_departamentos: { type: "integer", example: 1 }
                }
            }
        }
    }
};

export default documentacao;
