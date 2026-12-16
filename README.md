# EM// Employee Management

Aplicação web para consulta de funcionários, desenvolvida para o desafio técnico de estágio web.
Consome a API pública [DummyJSON](https://dummyjson.com/users).

**Acesse:** https://employee-management-angular-three.vercel.app/

![Dashboard](docs/screenshots/dashboard.webp)

## Como rodar

Pré-requisitos: Node.js 22.22+ ou 24.15+.

```bash
npm install
npm start
```

Acesse http://localhost:4200 e entre com qualquer e-mail válido e senha.

## Tecnologias e por quê

Priorizei ferramentas que já usei em outros projetos (Angular, TypeScript, Tailwind, Zod e Lucide), o que me permitiu focar na qualidade da entrega dentro do prazo.

| Tecnologia | Por quê |
|---|---|
| **Angular 22 + TypeScript** | Framework citado no desafio e com o qual já tenho experiência; componentes standalone, Signals e tipagem forte de ponta a ponta. |
| **Signals** | Estado reativo nativo do Angular, sem precisar de biblioteca de estado (NgRx) para um app deste tamanho. |
| **Tailwind CSS** | Estilização rápida e consistente direto no template, com as cores da marca definidas como tokens. |
| **Zod** | Já usava para validar dados; aqui valida a resposta da API em tempo de execução e gera os tipos do TypeScript a partir do mesmo schema. |
| **Chart.js (ng2-charts)** | Uma das bibliotecas sugeridas no desafio, consolidada e com integração para Angular. |
| **Lucide** | Ícones leves e consistentes, importados um a um. |

Não usei biblioteca de componentes nem de tabela: busca, filtros, ordenação e estatísticas foram implementados à mão.

## Estrutura

```
src/app/
├── components/   # reutilizáveis: cards, header, modal, loading, erro
├── pages/        # login, dashboard, users
├── services/     # api.service (acesso à API), users.store (estado), auth.service
├── models/       # schema Zod e tipo User
├── guards/       # protege rotas sem login
└── utils/        # funções puras: busca, filtros, ordenação, estatísticas, máscara
```

O fluxo segue camadas: **página → store → api.service → API**. As regras de negócio ficam em
`utils/`, separadas dos componentes.

## Perguntas que você pode ter

**Por que buscar todos os usuários de uma vez?**
A API retorna 30 por padrão; com `?limit=0` vêm todos (~200) numa única requisição, guardada em cache.
Com esse volume, busca, filtros e ordenação no navegador são instantâneos e não exigem novas chamadas.

**Como funciona o login?**
Como pede o desafio, não há autenticação real: o formulário valida os campos e grava uma flag na
sessão. Um guard impede acessar o dashboard sem passar pelo login.

**Por que os detalhes abrem em modal e não em outra página?**
Para não perder a busca, os filtros e a ordenação ao voltar para a lista.

**O que acontece se a API cair?**
Aparece uma mensagem amigável com o botão "Tentar novamente". O mesmo vale se a API responder
num formato inesperado, já que o Zod barra o dado inválido.

**Por que alguns dados estão em inglês?**
Cargos, empresas e cores vêm da API e são exibidos como recebidos; apenas a interface foi traduzida.
Como a API não informa o nome do banco, os dados bancários mostram a bandeira do cartão.
As fotos são avatares gerados pela própria API.

**Por que o gráfico de empresas mostra só 10?**
São 135 empresas, a maioria com 1 ou 2 funcionários. As 10 maiores deixam o gráfico legível.

## Telas

| Login | Dashboard |
|---|---|
| ![Login](docs/screenshots/login.webp) | ![Dashboard](docs/screenshots/dashboard.webp) |

| Funcionários | Busca e filtros |
|---|---|
| ![Funcionários](docs/screenshots/users.webp) | ![Busca e filtros](docs/screenshots/users-filters.webp) |

| Detalhes | Erro da API |
|---|---|
| ![Detalhes](docs/screenshots/detail.webp) | ![Erro da API](docs/screenshots/error.webp) |

### Celular

| Dashboard | Funcionários | Detalhes | Erro |
|---|---|---|---|
| ![Dashboard no celular](docs/screenshots/mobile-dashboard.png) | ![Funcionários no celular](docs/screenshots/mobile-users.png) | ![Detalhes no celular](docs/screenshots/mobile-detail.png) | ![Erro no celular](docs/screenshots/mobile-error.png) |

## Organização do Git

Uma branch por funcionalidade, integrada via pull request na `dev` e publicada na `main`,
com commits no padrão Conventional Commits.
