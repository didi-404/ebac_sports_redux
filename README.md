# EBAC Sports — Redux Toolkit

Exercício de conversão do gerenciamento de estado do projeto EBAC Sports.

## Alterações realizadas

- Remoção do `useState` usado para produtos, carrinho e favoritos;
- Criação da store com `configureStore`;
- Criação do slice `carrinho`;
- Consulta de produtos com Redux Toolkit Query;
- Uso do `useSelector` por meio do hook tipado `useAppSelector`;
- Uso do `useDispatch` por meio do hook tipado `useAppDispatch`;
- Inclusão do `Provider` do React Redux;
- Inclusão do reducer e middleware gerados pelo RTK Query na store.

## Estrutura Redux

```text
src/
├── services/
│   └── api.ts
├── store/
│   ├── index.ts
│   └── reducers/
│       └── carrinho.ts
├── hooks.ts
└── types/
    └── Produto.ts
```

## Como executar

```bash
npm install
npm start
```

## Como entregar no GitHub

1. Faça um fork de `havokkmorands/ebac_sports`;
2. Clone o fork da sua conta;
3. Copie os arquivos deste projeto para a pasta clonada;
4. Execute:

```bash
git add .
git commit -m "Migra gerenciamento de estado para Redux Toolkit"
git push origin main
```

5. Envie na plataforma o link do fork da sua conta.
