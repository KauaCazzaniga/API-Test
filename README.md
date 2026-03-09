# API-Test

API de Pedidos em Node.js (Express + MongoDB), com mapeamento de payload para o formato do banco e CRUD completo de pedidos.

## Funcionalidades
- Criação de pedidos com deduplicação por `orderId`
- Consulta de pedido por ID
- Listagem de todos os pedidos
- Atualização de pedido
- Remoção de pedido
- Mapeamento automático do payload de entrada para o formato do banco

## Endpoints
- `GET /` -> Status da API
- `POST /order` -> Criar pedido
- `GET /order/list` -> Listar pedidos
- `GET /order/:id` -> Buscar pedido por `orderId`
- `PUT /order/:id` -> Atualizar pedido por `orderId`
- `DELETE /order/:id` -> Remover pedido por `orderId`

## Exemplo de payload (POST /order)
```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 399.9,
  "dataCriacao": "2026-03-09T12:00:00.000Z",
  "items": [
    {
      "idItem": "10",
      "quantidadeItem": 2,
      "valorItem": 199.95
    }
  ]
}
```

## Mapeamento aplicado
- `numeroPedido` -> `orderId` (remove o sufixo após o hífen)
- `valorTotal` -> `value`
- `dataCriacao` -> `creationDate`
- `items[]` -> `{ productId, quantity, price }`

## Configuração
Crie um `.env` na raiz com:
```
MONGODB_URI=sua_string_de_conexao
PORT=3000
```

## Execução
```
npm install
node Server.js
```

## Scripts úteis
- `npm run start` (dev com webpack)
- `npm run build`
