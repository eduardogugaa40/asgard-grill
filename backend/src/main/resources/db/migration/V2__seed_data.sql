INSERT INTO usuario(nome,email,senha_hash,perfil,status) VALUES ('Administrador Asgard','admin@email.com','$2b$12$YjS2MHpwR.S.fH2LUx9w9OZLjavsP7fbiF4geXBvqTBCQLiRRqwpi','ADMIN','ATIVO');
INSERT INTO categoria(nome,descricao) VALUES ('Hambúrgueres','Hambúrgueres artesanais'),('Acompanhamentos','Para acompanhar'),('Bebidas','Bebidas geladas'),('Sobremesas','Doces');
INSERT INTO ingrediente(nome,sku,unidade_padrao,estoque_minimo,custo_unitario,saldo) VALUES
('Blend bovino','BLEND','G',1000,0.0450,20000),('Pão brioche','PAO','UN',20,2.8000,200),('Queijo cheddar','CHEDDAR','G',500,0.0650,8000),('Bacon','BACON','G',500,0.0900,5000),('Batata','BATATA','G',1000,0.0120,15000),('Refrigerante lata','REFRI','UN',12,3.2000,120),('Chocolate','CHOC','G',200,0.0800,3000);
INSERT INTO prato(categoria_id,nome,descricao,foto_url,preco_venda,tempo_preparo_min,modo_preparo,rendimento,status) VALUES
(1,'Odin''s Thunder','Blend 200g, cheddar, bacon crocante e molho da casa','https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop',52.90,30,'Grelhar o blend, derreter o queijo e montar no pão.',1,'ATIVO'),
(1,'Valkyrie Smash','Duplo smash, cheddar e bacon nórdico','https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop',64.00,25,'Selar os blends e montar com cheddar e bacon.',1,'ATIVO'),
(1,'Midgard Supreme','Blend artesanal com cheddar especial','https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&h=400&fit=crop',59.90,30,'Grelhar e montar.',1,'ATIVO'),
(2,'Fritas Asgard','Fritas crocantes com tempero da casa','https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop',18.90,15,'Fritar e temperar.',1,'ATIVO'),
(3,'Refrigerante','Lata gelada 350ml','https://images.unsplash.com/photo-1581098365948-6a5a912b7a49?w=600&h=400&fit=crop',7.00,2,'Servir gelado.',1,'ATIVO'),
(4,'Brownie Ragnarok','Brownie de chocolate','https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=400&fit=crop',19.90,12,'Aquecer e servir.',1,'ATIVO');
INSERT INTO ficha_tecnica_item(prato_id,ingrediente_id,quantidade,unidade,fator_correcao) VALUES (1,1,200,'G',1),(1,2,1,'UN',1),(1,3,40,'G',1),(1,4,30,'G',1),(2,1,360,'G',1),(2,2,1,'UN',1),(2,3,80,'G',1),(2,4,50,'G',1),(3,1,220,'G',1),(3,2,1,'UN',1),(3,3,50,'G',1),(4,5,180,'G',1.1),(5,6,1,'UN',1),(6,7,100,'G',1);
