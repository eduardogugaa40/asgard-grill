# 🛡️ Asgard Grill — Guia de Instalação

## Pré-requisitos

- Node.js **18+** → https://nodejs.org
- Angular CLI → `npm install -g @angular/cli`
- Conta no Firebase → https://console.firebase.google.com

---

## 1. Configurar o Firebase

### 1.1 Criar projeto

1. Acesse https://console.firebase.google.com
2. Clique em **"Adicionar projeto"**
3. Nome: `asgard-grill` → Clique em **Continuar** até criar

### 1.2 Ativar Authentication

1. No menu lateral: **Build → Authentication**
2. Clique em **"Começar"**
3. Em **Sign-in method**, ative **E-mail/senha**

### 1.3 Criar Firestore

1. No menu lateral: **Build → Firestore Database**
2. Clique em **"Criar banco de dados"**
3. Selecione **"Iniciar no modo de teste"** (para desenvolvimento)
4. Escolha a região (ex: `us-east1`)

### 1.4 Criar Storage

1. No menu lateral: **Build → Storage**
2. Clique em **"Começar"**
3. Selecione **"Iniciar no modo de teste"**

### 1.5 Copiar credenciais

1. No menu lateral: **Configurações do projeto** (ícone ⚙️)
2. Em **"Seus apps"**, clique em `</>` (Web)
3. Registre o app com o nome `asgard-grill`
4. Copie o objeto `firebaseConfig`

---

## 2. Configurar o projeto local

### 2.1 Extrair o ZIP

Descompacte o arquivo `asgard-grill.zip` em uma pasta de sua preferência.

```bash
# Navegue até a pasta
cd asgard-grill
```

### 2.2 Inserir as credenciais do Firebase

Abra o arquivo:
```
src/environments/environment.ts
```

Substitua o conteúdo pelas suas credenciais:
```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: "SUA_API_KEY",
    authDomain: "SEU_PROJECT_ID.firebaseapp.com",
    projectId: "SEU_PROJECT_ID",
    storageBucket: "SEU_PROJECT_ID.appspot.com",
    messagingSenderId: "SEU_SENDER_ID",
    appId: "SEU_APP_ID"
  }
};
```

> ⚠️ **Também** atualize o arquivo `seed.js` com as mesmas credenciais!

---

## 3. Instalar dependências e rodar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm start
```

Acesse: **http://localhost:4200**

---

## 4. Popular o banco de dados (seed)

Para criar o usuário admin e adicionar todos os itens do cardápio:

```bash
# Instalar firebase para o seed
npm install firebase

# Rodar o seed
node seed.js
```

Isso cria:
- **Admin:** admin@asgard.com / admin123
- **13 itens** no cardápio com temática viking

---

## 5. Regras do Firestore (opcional para produção)

No console do Firebase → **Firestore → Regras**, adicione:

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

## 6. Estrutura das telas

| Rota | Tela | Acesso |
|------|------|--------|
| `/home` | Página inicial com itens populares | Todos |
| `/menu` | Cardápio completo com filtros | Todos |
| `/cart` | Carrinho de compras | Todos |
| `/favorites` | Itens favoritos | Todos |
| `/orders` | Meus pedidos | Logado |
| `/profile` | Perfil do usuário | Logado |
| `/login` | Login | - |
| `/register` | Cadastro | - |
| `/admin/dashboard` | Dashboard financeiro | Admin |
| `/admin/manage-menu` | Gerenciar cardápio | Admin |
| `/admin/kitchen` | Painel da cozinha | Admin |
| `/admin/delivery` | Painel do motoboy | Admin/Motoboy |

---

## 7. Credenciais padrão (após rodar o seed)

| Tipo | Email | Senha |
|------|-------|-------|
| Administrador | admin@asgard.com | admin123 |

---

## Problemas comuns

**Erro de CORS / permissão no Firebase:**
→ Verifique se o Firestore e o Storage estão em modo de teste

**`npm install` com erros:**
→ Use `npm install --legacy-peer-deps`

**Erro de versão do Node:**
→ Certifique que está usando Node 18+: `node --version`

**Página em branco:**
→ Verifique o console do navegador (F12) para erros de configuração do Firebase

---

Feito com ❤️ — Asgard Grill Dark Kitchen 🛡️
