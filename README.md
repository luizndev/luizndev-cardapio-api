# LuiznDev Cardápio API

API do sistema de pedidos do Churrasquinho do Portuga.

## Responsabilidades

- Mesas e QR Codes.
- Produtos e categorias.
- Carrinho e pedidos.
- Histórico por identificador anônimo do dispositivo.
- Administração protegida por autenticação.
- Persistência em PostgreSQL.
- Publicação de eventos no Redis.
- Entrega de novos pedidos por Server-Sent Events (SSE).
- Canal de impressão para computadores Windows e Linux conectados a impressoras térmicas USB.

## Fluxo de novos pedidos

1. A API valida e salva o pedido no PostgreSQL.
2. Após a transação, publica o evento `order.created` no Redis.
3. O módulo SSE distribui o pedido para clientes administrativos autorizados.
4. O computador do caixa recebe o evento e encaminha o cupom para a impressora térmica.

O PostgreSQL é a fonte oficial dos dados. O Redis é usado para distribuição dos eventos, e não substitui a persistência.

## Stack

- NestJS
- TypeScript
- PostgreSQL
- Prisma
- Redis
- Jest
- Docker
- Swagger

## Arquitetura

O projeto seguirá Clean Architecture, SOLID, inversão de dependência e separação entre domínio, aplicação, infraestrutura e apresentação.
