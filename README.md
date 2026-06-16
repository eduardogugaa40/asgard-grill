# 🛡️ Asgard Grill — Dark Kitchen

Sistema completo de pedidos para dark kitchen com tema viking, desenvolvido em **Angular 17 + Firebase**.

---

## Funcionalidades

| Área | O que tem |
|------|-----------|
| **Cliente** | Cardápio com busca e filtros, favoritos, carrinho, checkout com endereço editável, formas de pagamento (Pix, Crédito, Débito, Dinheiro), seleção de cartão salvo, histórico de pedidos |
| **Perfil** | Editar dados, gerenciar cartões (adicionar/remover) |
| **Admin** | Dashboard financeiro, gerenciar cardápio (CRUD + upload de imagem), painel da cozinha (Kanban em tempo real) |
| **Motoboy** | Entregas disponíveis, aceitar/recusar, confirmar entrega, histórico completo, estatísticas do dia |
| **Geral** | Login/Cadastro, 3 perfis de usuário (cliente, admin, motoboy), responsivo para mobile |

---

## Pré-requisitos

- **Node.js 18+** → https://nodejs.org
- **Angular CLI** → `npm install -g @angular/cli`
- **Conta Firebase** → https://console.firebase.google.com

---

## 1. Configurar o Firebase

### 1.1 Criar projeto
1. Acesse https://console.firebase.google.com
2. Clique em **"Adicionar projeto"** → siga os passos

### 1.2 Ativar Authentication
1. Menu lateral: **Build → Authentication → Começar**
2. Em **Sign-in method**, ative **E-mail/senha**

### 1.3 Criar Firestore
1. Menu lateral: **Build → Firestore Database → Criar banco de dados**
2. Selecione **"Iniciar no modo de teste"**
3. Escolha a região (ex: `us-east1`)

> ⚠️ **Firebase Storage não é necessário.** O upload de imagens é feito via conversão base64 direto no Firestore, sem custo adicional.

### 1.4 Copiar credenciais
1. **Configurações do projeto** (ícone ⚙️) → **Seus apps** → clique em `</>` (Web)
2. Registre o app como `asgard-grill`
3. Copie o objeto `firebaseConfig`

---

## 2. Instalar e rodar

```bash
# 1. Entrar na pasta
cd asgard-grill

# 2. Instalar dependências
npm install --legacy-peer-deps

# 3. Inserir suas credenciais Firebase
# Edite: src/environments/environment.ts
# Substitua os valores de apiKey, authDomain, projectId, etc.

# 4. Popular o banco (admin + motoboy + cliente + 13 itens)
npm install firebase   # só na primeira vez
node seed.js

# 5. Rodar
npm start
```

Acesse: **http://localhost:4200**

---

## 3. Credenciais de teste (após rodar o seed)

| Perfil | Email | Senha |
|--------|-------|-------|
| Administrador | admin@asgard.com | admin123 |
| Cliente | cliente@asgard.com | cliente123 |
| Motoboy | motoboy@asgard.com | motoboy123 |

---

## 4. Rotas do sistema

| Rota | Tela | Perfil |
|------|------|--------|
| `/home` | Página inicial | Todos |
| `/menu` | Cardápio completo | Todos |
| `/cart` | Carrinho + pagamento | Todos |
| `/favorites` | Favoritos | Todos |
| `/orders` | Meus pedidos | Logado |
| `/profile` | Perfil + cartões | Logado |
| `/login` | Login | — |
| `/register` | Cadastro | — |
| `/admin/dashboard` | Dashboard financeiro | Admin |
| `/admin/manage-menu` | Gerenciar cardápio | Admin |
| `/admin/kitchen` | Painel da cozinha | Admin |
| `/admin/delivery` | Painel do motoboy | Motoboy |

---

## 5. Regras do Firestore (produção)

No console do Firebase → **Firestore → Regras**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    match /menu/{item} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /orders/{order} {
      allow read, write: if request.auth != null;
    }
  }
}
```

---

## 6. Responsividade Mobile

O projeto é **totalmente responsivo**. Em dispositivos móveis:

- A navbar vira uma **barra de navegação inferior** (padrão de apps)
- Grids colapsam para coluna única
- Modais abrem em **bottom sheet** (deslizam de baixo)
- Abas com scroll horizontal (ex: categorias do cardápio)
- Dashboard com cards empilhados
- Painel da cozinha com colunas em lista vertical

---

## 7. Problemas comuns

| Problema | Solução |
|----------|---------|
| `npm install` com erros | `npm install --legacy-peer-deps` |
| Erro de versão do Node | Use Node 18+: `node --version` |
| Página em branco | Verifique o `environment.ts` com suas credenciais |
| `PERMISSION_DENIED` no seed | Confirme que o Firestore está em modo de teste |
| `node seed.js` trava | Rode `npm install firebase` antes |

---

Feito com ❤️ — Asgard Grill Dark Kitchen 🛡️
