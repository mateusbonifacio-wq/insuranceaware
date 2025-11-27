# 🚀 Deploy no Vercel - Guia Rápido

## Passo a Passo

### 1. Preparar o Repositório

Certifique-se de que todos os arquivos estão commitados:

```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### 2. Conectar ao Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em **"Add New Project"**
3. Importe o repositório: `mateusbonifacio-wq/insuranceaware`
4. Configure o projeto:

#### Configurações do Projeto

- **Framework Preset**: Vite (ou Other)
- **Root Directory**: `.` (raiz do projeto)
- **Build Command**: 
  ```bash
  cd frontend && npm install && npm run build
  ```
- **Output Directory**: `frontend/dist`
- **Install Command**: `npm install` (deixe vazio ou remova)

### 3. Configurar Variáveis de Ambiente

No painel do Vercel, vá em **Settings > Environment Variables** e adicione:

```
DATABASE_URL=sua-url-postgresql-aqui
JWT_SECRET=uma-chave-secreta-aleatoria-muito-longa
JWT_EXPIRES_IN=7d
NODE_ENV=production
FRONTEND_URL=https://seu-projeto.vercel.app
CRON_SECRET=outra-chave-secreta-para-cron
```

**⚠️ IMPORTANTE:**
- `DATABASE_URL`: Use um serviço como [Neon](https://neon.tech), [Supabase](https://supabase.com), ou [Railway](https://railway.app)
- `JWT_SECRET`: Gere uma chave aleatória (ex: `openssl rand -base64 32`)
- `CRON_SECRET`: Outra chave aleatória para proteger o endpoint de cron

### 4. Configurar PostgreSQL

#### Opção A: Neon (Gratuito)

1. Acesse [neon.tech](https://neon.tech)
2. Crie uma conta e novo projeto
3. Copie a connection string
4. Cole em `DATABASE_URL` no Vercel

#### Opção B: Supabase (Gratuito)

1. Acesse [supabase.com](https://supabase.com)
2. Crie um projeto
3. Vá em Settings > Database
4. Copie a connection string
5. Cole em `DATABASE_URL` no Vercel

### 5. Executar Migrações

Após o primeiro deploy, você precisa executar as migrações do Prisma.

**Opção 1: Via Vercel CLI**

```bash
npm i -g vercel
vercel login
vercel link
cd backend
npx prisma migrate deploy
```

**Opção 2: Via Script de Deploy**

Adicione um script de deploy no `package.json` do backend ou use o Vercel CLI.

**Opção 3: Via Terminal Local (conectado ao banco)**

```bash
cd backend
npm install
npx prisma migrate deploy
```

### 6. Deploy!

1. Clique em **"Deploy"** no Vercel
2. Aguarde o build completar
3. Acesse a URL fornecida

### 7. Configurar Cron Jobs (Notificações)

O Vercel já está configurado para rodar o cron job diariamente às 9h.

Certifique-se de que a variável `CRON_SECRET` está configurada.

## 📝 Checklist Pós-Deploy

- [ ] Frontend está acessível
- [ ] API está respondendo (`/api/health`)
- [ ] Teste de registro/login funciona
- [ ] Migrações do banco foram executadas
- [ ] Variáveis de ambiente estão configuradas
- [ ] CORS está permitindo requisições do frontend

## 🔧 Troubleshooting

### Erro: "Cannot find module '@prisma/client'"

Adicione no **Build Command** do Vercel:
```bash
cd backend && npm install && npm run prisma:generate && cd ../frontend && npm install && npm run build
```

### Erro: "Database connection failed"

- Verifique se `DATABASE_URL` está correto
- Certifique-se de que o banco permite conexões externas
- Teste a conexão localmente primeiro

### Erro: CORS

- Verifique se `FRONTEND_URL` aponta para a URL do Vercel
- Adicione a URL exata (com https://)

### Frontend não carrega

- Verifique se `Output Directory` está como `frontend/dist`
- Verifique os logs de build no Vercel

## 🎯 URLs Importantes

Após o deploy, você terá:
- **Frontend**: `https://seu-projeto.vercel.app`
- **API**: `https://seu-projeto.vercel.app/api`
- **Health Check**: `https://seu-projeto.vercel.app/api/health`

## 📚 Próximos Passos

1. Configure um domínio customizado (opcional)
2. Configure monitoramento e logs
3. Teste todas as funcionalidades
4. Configure backups do banco de dados

---

**Dúvidas?** Consulte o arquivo `DEPLOY.md` para mais detalhes sobre arquiteturas alternativas.

