# Guia de Deploy no Vercel

Este guia explica como fazer deploy do InsuranceAware no Vercel.

## ⚠️ Importante: Arquitetura Recomendada

Para um projeto full-stack com PostgreSQL e cron jobs, recomendamos:

**Opção 1 (Recomendada):**
- **Frontend**: Vercel
- **Backend**: Railway, Render, ou Heroku (melhor para PostgreSQL e cron jobs)

**Opção 2:**
- **Frontend + Backend**: Vercel (com adaptações)

## Opção 1: Frontend no Vercel + Backend Separado

### 1. Deploy do Frontend no Vercel

1. **Conecte o repositório no Vercel:**
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "Add New Project"
   - Conecte o repositório: `https://github.com/mateusbonifacio-wq/insuranceaware.git`

2. **Configure o projeto:**
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

3. **Variáveis de Ambiente:**
   ```
   VITE_API_URL=https://seu-backend-url.com
   ```

4. **Deploy!**

### 2. Deploy do Backend (Railway/Render)

#### Railway (Recomendado)

1. Acesse [railway.app](https://railway.app)
2. Crie novo projeto a partir do GitHub
3. Adicione PostgreSQL como serviço
4. Configure variáveis de ambiente:
   ```
   DATABASE_URL=<fornecido pelo Railway>
   JWT_SECRET=<sua-chave-secreta>
   JWT_EXPIRES_IN=7d
   PORT=5000
   FRONTEND_URL=https://seu-frontend.vercel.app
   ```
5. Railway detecta automaticamente Node.js e executa `npm start`

#### Render

1. Acesse [render.com](https://render.com)
2. Crie novo Web Service a partir do GitHub
3. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npm run prisma:generate && npm run prisma:migrate`
   - **Start Command**: `npm start`
4. Adicione PostgreSQL database
5. Configure variáveis de ambiente (mesmas do Railway)

## Opção 2: Tudo no Vercel

### Configuração

1. **Conecte o repositório no Vercel**

2. **Configure o projeto:**
   - **Root Directory**: Deixe vazio (raiz do projeto)
   - **Build Command**: 
     ```bash
     cd frontend && npm install && npm run build && cd ../backend && npm install && npm run prisma:generate
     ```
   - **Output Directory**: `frontend/dist`
   - **Install Command**: `npm install` (na raiz, se tiver package.json)

3. **Variáveis de Ambiente no Vercel:**
   ```
   DATABASE_URL=<sua-url-postgresql>
   JWT_SECRET=<sua-chave-secreta>
   JWT_EXPIRES_IN=7d
   NODE_ENV=production
   FRONTEND_URL=https://seu-projeto.vercel.app
   ```

4. **Nota sobre PostgreSQL:**
   - Use um serviço externo como [Neon](https://neon.tech), [Supabase](https://supabase.com), ou [Railway](https://railway.app)
   - Adicione a URL no `DATABASE_URL`

5. **Nota sobre Cron Jobs:**
   - O Vercel não suporta cron jobs tradicionais
   - Use [Vercel Cron Jobs](https://vercel.com/docs/cron-jobs) ou um serviço externo como [cron-job.org](https://cron-job.org)

### Configurar Vercel Cron Jobs

Crie `vercel.json` na raiz (já criado) e adicione:

```json
{
  "crons": [{
    "path": "/api/cron/notifications",
    "schedule": "0 9 * * *"
  }]
}
```

Crie o endpoint `/api/cron/notifications` no backend.

## Passos Pós-Deploy

### 1. Executar Migrações

Após o primeiro deploy, execute as migrações:

```bash
# Via Railway/Render CLI ou via SSH
cd backend
npm run prisma:migrate
npm run seed  # Opcional
```

### 2. Atualizar CORS

Certifique-se de que `FRONTEND_URL` no backend aponte para a URL do Vercel.

### 3. Testar

- Acesse o frontend no Vercel
- Teste login/registro
- Crie uma política de teste
- Verifique se as notificações funcionam

## Troubleshooting

### Erro: "Cannot find module '@prisma/client'"
- Adicione `npm run prisma:generate` no build command

### Erro: "Database connection failed"
- Verifique `DATABASE_URL` nas variáveis de ambiente
- Certifique-se de que o PostgreSQL está acessível publicamente

### Erro: CORS
- Verifique `FRONTEND_URL` no backend
- Adicione a URL do Vercel no CORS

### Cron Jobs não funcionam
- Use Vercel Cron Jobs ou serviço externo
- Configure webhook para chamar endpoint de notificações

## Links Úteis

- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Render Documentation](https://render.com/docs)
- [Vercel Cron Jobs](https://vercel.com/docs/cron-jobs)

