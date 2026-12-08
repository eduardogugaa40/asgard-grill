# Asgard Grill — Comanda Digital

Projeto full stack para a dark kitchen Asgard Grill, baseado no visual do site original. O frontend usa Angular 17, a API usa Spring Boot 3 com Java 17, e os dados ficam em PostgreSQL. O banco é versionado com Flyway; autenticação usa JWT; a documentação da API está em `/swagger-ui/index.html`.

## Executar localmente

1. Crie um banco PostgreSQL `comanda` com usuário e senha `comanda`, ou ajuste `DB_USER`, `DB_PASSWORD` e `DATABASE_URL`.
2. Defina `JWT_SECRET` com uma chave aleatória de pelo menos 32 bytes. No PowerShell: `$env:JWT_SECRET='troque-esta-chave-por-uma-sequencia-aleatoria-longa'`.
3. Em `backend`, execute `./mvnw spring-boot:run` com Java 17.
4. Em `frontend`, execute `npm ci` e `npm start`. Acesse `http://localhost:4200`.

As migrações criam categorias, ingredientes, seis pratos e o administrador de demonstração `admin@email.com` / `senha123`. Em produção, `ADMIN_PASSWORD` troca essa senha ao iniciar o serviço; não publique esse segredo.

## Hospedagem Render

O arquivo `render.yaml` define uma página estática Angular, uma API Docker e um PostgreSQL privado. No Render, crie um Blueprint apontando para esta branch. As variáveis `JWT_SECRET` e `ADMIN_PASSWORD` são geradas automaticamente. URLs publicadas: site https://asgard-comanda-eduardo.onrender.com e API https://asgard-comanda-api-eduardo.onrender.com (Swagger em /swagger-ui.html).

### Links para apresentação

- Site: https://asgard-comanda-eduardo.onrender.com
- Resposta JSON da API (cardápio): https://asgard-comanda-api-eduardo.onrender.com/api/cardapio
- Documentação interativa dos endpoints: https://asgard-comanda-api-eduardo.onrender.com/swagger-ui.html
- Código desta versão: https://github.com/eduardogugaa40/asgard-grill/tree/fullstack-comanda

Para mostrar o backend respondendo, abra o link do cardápio: ele devolve JSON com os pratos cadastrados no PostgreSQL. No Swagger, expanda `cardapio-controller`, selecione `GET /api/cardapio` e clique em **Try it out** e **Execute**. A primeira resposta pode demorar porque o serviço gratuito hiberna após um período sem acesso.

Fluxo público verificado em 08/12/2026: cadastro de cliente, inclusão de prato no carrinho e criação do pedido #1, exibido em **Meus pedidos**. O pagamento nesta versão é simulado. Para acessar a área administrativa, use `admin@email.com` e consulte `ADMIN_PASSWORD` em **Render → API → Environment**. A senha de produção não fica no repositório.

Esta hospedagem foi ligada à branch pública `fullstack-comanda`. Para publicar alterações futuras, use **Manual Deploy → Deploy latest commit** em cada serviço do Render. O PostgreSQL gratuito desta implantação está previsto para expirar em 07/01/2027.

O plano gratuito de PostgreSQL do Render expira após 30 dias e não inclui backups. Para uso contínuo, troque para um plano persistente.

## Funcionalidades implementadas

- Cardápio público, detalhes, carrinho, cadastro, login e pedido.
- Histórico de pedidos do cliente e cancelamento conforme o status.
- Fila administrativa com atualização de status e baixa ou estorno de ingredientes.
- Cadastro de pratos e ficha técnica, categorias, ingredientes, fornecedores e compras.
- Saldo e alertas de estoque; painel com faturamento, vendas e pratos mais vendidos.

O escopo do SRS é maior que esta primeira versão. Antes de apresentar como cobertura integral, confira os requisitos de CRUD e relatórios ainda não expostos na interface administrativa.
