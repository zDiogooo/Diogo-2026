create table usuarios (
  id_usuario serial PRIMARY KEY,
  nome varchar(100) not null,
  email varchar(150) not null,
  senha varchar(255) not null
);

create table departamentos (
  id_departamento serial PRIMARY KEY,
  nome varchar(100) not null,
  descricao varchar(255)
);

create table ordem_servicos (
  id_ordem serial PRIMARY KEY,
  numero_ordem int unique,
  titulo varchar(100) not null,
  descricao varchar(255) not null,
  data date not null,
  status varchar(50) not null,
  id_usuario int not null references usuarios(id_usuario),
  id_departamento int not null references departamentos(id_departamento)
);

insert into usuario(nome, email, senha) values('ana silva', 'ana.silva@email.com', 'senha123');
insert into usuario(nome, email, senha) values('luiz ribeiro', 'luizin.ribeiro@email.com', 'senha1234');

insert into departamentos (nome, descricao)
values
('ti', 'tecnologia da informaçao'),
('manutenção', 'setor da manutenção geral');

insert into ordem_servicos(numero_ordem, titulo, descricao, prioridade, status,data, id_usuario, id_departamento)
values 
(1001, 'trocar cabo de rede', 'ponto de rede da sala 203 está sem conexão', 'media' 'aberta',
'2026-02-26', 1,1),
(1002, 'consertar ar-condicionado', 'unidade do laboratório parou de gelar', )