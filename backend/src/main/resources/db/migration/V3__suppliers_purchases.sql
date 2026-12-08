CREATE TABLE fornecedor (id BIGSERIAL PRIMARY KEY, razao_social VARCHAR(180) NOT NULL, cnpj VARCHAR(14) NOT NULL UNIQUE, telefone VARCHAR(30), email VARCHAR(180), status VARCHAR(20) NOT NULL DEFAULT 'ATIVO', created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now());
CREATE TABLE fornecedor_produto (id BIGSERIAL PRIMARY KEY, fornecedor_id BIGINT NOT NULL REFERENCES fornecedor(id), ingrediente_id BIGINT NOT NULL REFERENCES ingrediente(id), preco NUMERIC(12,4) NOT NULL, unidade_venda VARCHAR(5) NOT NULL, UNIQUE(fornecedor_id,ingrediente_id));
CREATE TABLE pedido_compra (id BIGSERIAL PRIMARY KEY, fornecedor_id BIGINT NOT NULL REFERENCES fornecedor(id), usuario_id BIGINT NOT NULL REFERENCES usuario(id), status VARCHAR(20) NOT NULL DEFAULT 'RASCUNHO', valor_total NUMERIC(12,2) NOT NULL, created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now());
CREATE TABLE pedido_compra_item (id BIGSERIAL PRIMARY KEY, pedido_compra_id BIGINT NOT NULL REFERENCES pedido_compra(id), ingrediente_id BIGINT NOT NULL REFERENCES ingrediente(id), quantidade NUMERIC(12,3) NOT NULL, preco_unitario NUMERIC(12,4) NOT NULL, subtotal NUMERIC(12,2) NOT NULL);
ALTER TABLE estoque_movimentacao ADD COLUMN pedido_compra_id BIGINT REFERENCES pedido_compra(id);
ALTER TABLE estoque_movimentacao ADD COLUMN lote VARCHAR(80);
ALTER TABLE estoque_movimentacao ADD COLUMN validade DATE;
ALTER TABLE estoque_movimentacao ADD COLUMN custo_unitario NUMERIC(12,4);
CREATE TABLE preco_historico (id BIGSERIAL PRIMARY KEY, fornecedor_id BIGINT NOT NULL REFERENCES fornecedor(id), ingrediente_id BIGINT NOT NULL REFERENCES ingrediente(id), preco NUMERIC(12,4) NOT NULL, created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now());
CREATE INDEX idx_pedido_created ON pedido(created_at DESC);
CREATE INDEX idx_movimento_ingrediente ON estoque_movimentacao(ingrediente_id,created_at DESC);

