Ítalo Mozer de Sousa

# Hotel Íntalado

## Descrição do Projeto

O Hotel Íntalado é um sistema web desenvolvido para auxiliar no gerenciamento de reservas e quartos de um hotel. A aplicação permite cadastrar quartos, realizar reservas, visualizar informações cadastradas e excluir registros quando necessário.

O projeto foi desenvolvido utilizando HTML, CSS e JavaScript no Front-end, consumindo uma API REST para armazenar e recuperar os dados.

## Funcionalidades

### Gerenciamento de Reservas

* Cadastro de reservas.
* Seleção do quarto desejado.
* Registro de hóspede.
* Registro de data de entrada.
* Registro de data de saída.
* Visualização das reservas cadastradas.
* Exclusão de reservas.

### Front-end

* HTML5
* CSS3
* JavaScript

### Back-end

* API REST
* Node.js
* Prisma ORM
* Banco de Dados MySQL

## Estrutura do Projeto

```text
Hotel-Intalado
│
├── index.html
├── style.css
├── script.js
│
└── API
    ├── Prisma
    ├── Rotas
    └── Banco de Dados
```

## Funcionamento

1. O usuário acessa a página principal.
2. Pode cadastrar reservas vinculadas aos quartos disponíveis.
3. As informações são enviadas para a API.
4. A API salva os dados no banco de dados.
5. Os dados cadastrados são exibidos automaticamente nas telas do sistema.
6. O usuário pode visualizar e excluir registros quando necessário.


### Página Principal

Responsável pelo gerenciamento das reservas.

Possui:

* Botão de nova reserva.
* Botão de novo quarto.
* Painel de reservas cadastradas.

## Objetivo

O objetivo do projeto é fornecer uma forma simples e organizada de controlar reservas e quartos de um hotel, facilitando o gerenciamento das informações e melhorando a organização dos registros.

