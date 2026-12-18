# Projeto Tarefas

Projeto de estudo com API em **NestJS** e interface em **Next.js**, ambos em TypeScript.

## Estrutura

- `api/`: API em NestJS (porta 3001)
- `web/`: interface em Next.js (porta 3000)

## Como rodar

Em dois terminais:

```bash
cd api
npm install
npm run start:dev
```

```bash
cd web
npm install
npm run dev
```

Abra `http://localhost:3000` para ver a lista de tarefas.
A API também responde em `http://localhost:3001/tarefas`.

## Como funciona

O Next solicita o conteúdo, por meio de um GET ao endereço local do servidor Nest. O TarefasController recebe o pedido e o repassa ao TarefasService, que devolve a lista (guardada na memória). O Nest converte a lista em texto no formato JSON e o devolve ao Next, que o transforma de novo em uma lista JavaScript e a usa para montar a página.

## Principais conceitos

O module organiza e conecta as peças: o TarefasModule declara que o TarefasService e o TarefasController formam um conjunto. O controller define a rota (GET /tarefas), recebe o pedido e chama o service, que guarda as informações e as devolve ao controller. O Next é um framework de React para montar páginas: neste projeto, ele busca os dados na API e cria a página com a lista recebida, e a aparência vem do page.tsx.

## O que aprendi

Não conhecia React, nem o Next (framework de front-end), nem o Nest (framework de back-end que cria APIs), nem o Node.js, ambiente que executa JavaScript fora do navegador e sobre o qual os dois rodam. Aprendi o que é cada um, para que servem, como trabalham juntos e como instalar e usar no dia a dia. Também pratiquei JavaScript, TypeScript e Git/GitHub.