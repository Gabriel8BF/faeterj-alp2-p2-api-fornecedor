# Avaliação P2 - API RESTful de Fornecedores

Trabalho prático avaliativo referente à Prova 2 da disciplina de Algoritmos e Linguagem de Programação II (ALP2). O objetivo é construir uma API RESTful utilizando o framework Express e persistência de dados com SQLite3.

---

## Requisitos Obrigatórios do Projeto

* **Módulos:** Utilização de ES Modules (`import`/`export`) ao invés de CommonJS (`require`).
* **Framework:** Uso obrigatório do Express para a construção e gerenciamento das rotas.
* **Padrão RESTful:** Utilização adequada dos métodos HTTP (`GET`, `POST`, `PUT`/`PATCH`, `DELETE`) e configuração correta dos códigos de status de resposta HTTP.
* **Banco de Dados:** Persistência obrigatória utilizando exclusivamente o **SQLite3**, mantendo os nomes de tabelas, colunas e tipos fornecidos no modelo.
* **Arquitetura em Camadas:** Código estritamente dividido e comunicado de forma adequada entre as seguintes camadas:
  * `route`
  * `controller`
  * `service`
  * `repository`
  * `config`

---

## Modelo do Banco de Dados (Tabela: `fornecedor`)

Conforme a especificação oficial fornecida pelo professor, a estrutura exata da tabela é:

* **`id`**: `INTEGER` (inteiro, primário, único, não nulo, auto incremento)
* **`cnpj`**: `VARCHAR` (texto, não nulo, único)
* **`nome`**: `VARCHAR` (texto, não nulo)
* **`email`**: `VARCHAR` (texto, não nulo, único)

---

## Características da API

Além dos requisitos da atividade, a API implementa:

* Validação de campos obrigatórios (`cnpj`, `nome` e `email`);
* Validação de IDs inválidos;
* Impedimento de cadastro de CNPJ e e-mail duplicados;
* Retorno de códigos HTTP adequados para cada operação;
* Persistência de dados utilizando SQLite3;
* Arquitetura em camadas (Route → Controller → Service → Repository → Config).

---

## Instalação

Instale as dependências:

```bash
npm install
```

---

## Execução

Execute a aplicação:

```bash
node index.js
```

O servidor será iniciado na porta **3000**.

---

## Rotas da API

### Buscar todos os fornecedores

```http
GET /fornecedores
```

---

### Buscar fornecedor por ID

```http
GET /fornecedores/:id
```

---

### Criar fornecedor

```http
POST /fornecedores
```

Exemplo do corpo da requisição:

```json
{
  "cnpj": "12345678901234",
  "nome": "Fornecedor Exemplo",
  "email": "fornecedor@email.com"
}
```

---

### Atualizar fornecedor

```http
PUT /fornecedores/:id
```

---

### Excluir fornecedor

```http
DELETE /fornecedores/:id
```