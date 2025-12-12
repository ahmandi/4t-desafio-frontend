# Sistema de Cadastro de Planos e Beneficiários

## Descrição

Sistema completo de gerenciamento de planos de saúde e beneficiários desenvolvido em Angular 20. A aplicação implementa operações CRUD com validações robustas, interface responsiva e arquitetura modular seguindo práticas de Clean Code.

## Funcionalidades principais:

- **Gestão de Planos**: Cadastro, edição, listagem e exclusão de planos de saúde com validação de código ANS
- **Gestão de Beneficiários**: Cadastro, edição, listagem e exclusão de beneficiários com validação de CPF
- **Filtros Avançados**: Filtragem de beneficiários por status e plano associado
- **Validações**: CPF, código ANS, Data, campos obrigatórios e máscaras de entrada
- **Interface Responsiva**: Design adaptativo com Angular Material
- **Feedback ao Usuário**: Notificações Toastr para todas as operações
- **Testes Unitários**: Cobertura abrangente de serviços e componentes

## Tecnologias

- **Frontend**: Angular 20, TypeScript, SCSS
- **UI Framework**: Angular Material
- **Formulários**: Reactive Forms
- **Testes**: Jasmine, Karma
- **Mock API**: json-server
- **Ferramentas**: RxJS, ESLint

## Pré-requisitos

- Node.js 18 ou superior
- npm 9 ou superior
- Angular CLI 20

## Instalação

1. Clone o repositório:

```bash
git clone git@github.com:ahmandi/4t-desafio-frontend.git
cd frontend\cadastros
```

2. Instale as dependências:

```bash
npm install
```

---

## Rodando a aplicação

1. Inicie o json-server (mock da API):

```bash
npm run mock-api
```

O mock será servido em: `http://localhost:3000`.

2. Inicie o Angular:

```bash
npm start
```

3. Acesse:

Aplicação: http://localhost:4200
API Mock: http://localhost:3000


## Estrutura da API Mock

O json-server simula uma API REST completa com os seguintes endpoints:

GET /planos - Lista todos os planos

GET /beneficiarios?_expand=plano - Lista beneficiários com dados do plano

Consultar mock-api/db.json para o schema completo

## Rodando os testes

Execute:

```bash
npm test
```

## Execução com Docker

1. Certifique-se de ter Docker instalado
2. Na raiz do projeto:
   ```bash
   docker-compose up -d
   ```
   
   * Esta será a maneira mais fácil de rapidamente fazer o projeto rodar!

## Cobertura de Testes

* Serviços: Testes de chamadas HTTP com HttpClientTestingModule
* Componentes de Formulário: Validações e interações com Reactive Forms
* Componentes de Lista: Operações CRUD e filtros
* Navegação: Testes de roteamento com RouterTestingModule

## Estrutura do Projeto

* `/src/app/beneficiarios` – Módulo, lista e formulário de beneficiários
* `/src/app/planos` – Módulo, lista e formulário de planos
* `/src/app/shared` – Componentes reutilizáveis, como `DeleteDialogComponent` e SharedModule com Angular Material
* `/mock-api/db.json` – Base de dados mock para json-server

## Validações e Máscaras

# Beneficiários

* CPF: 11 dígitos com validação algorítmica e máscara visual
* Data de Nascimento: Máscara DD/MM/AAAA e validação de idade
* Campos Obrigatórios: Nome completo, status, plano

# Planos

* Código ANS: 6 dígitos com prefixo "ANS-" na visualização
* Nome do Plano: Mínimo 3 caracteres
  

## Decisões Técnicas

# Arquitetura

* Lazy Loading: Módulos independentes para melhor performance
* Shared Module: Centralização de imports do Angular Material
* Serviços Reativos: Padrão Observable para todas as chamadas HTTP

# Componentes

* DeleteDialogComponent: Componente standalone reutilizável para confirmações
* Formulários: Reactive Forms com validações customizadas
* Separação de Responsabilidades: Componentes focados em uma única funcionalidade

# Tratamento de Erros

* Interceptors para tratamento global de erros HTTP
* Feedback visual consistente com ToastrService
* Logging de erros no console para debug

## Scripts disponíveis

```bash
npm start              # Inicia servidor de desenvolvimento
npm test               # Executa testes unitários
npm run mock-api       # Inicia json-server
```

## Apresentação e explicação técnica

O uso de testes unitários garante que serviços e formulários se comportem corretamente. Modais de exclusão são standalone, reutilizáveis e isolados. Os dados são servidos por um mock JSON (`json-server`), simulando um backend REST completo.
