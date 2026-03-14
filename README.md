# DINHEIRO AGORA - Plataforma de Investimentos

Plataforma de investimentos com retorno via PIX e programa de afiliados.

## 🚀 Tecnologias

- **Framework**: Next.js 16 com App Router
- **Linguagem**: TypeScript 5
- **Banco de Dados**: SQLite + Prisma ORM
- **UI**: Tailwind CSS + shadcn/ui
- **IA**: z-ai-web-dev-sdk (LLM)
- **Pagamento**: Redirecionamento para pix.xdeals.online

## 📱 Responsividade

O projeto foi otimizado para funcionar em todos os dispositivos:

| Dispositivo | Breakpoint | Otimizações |
|-------------|------------|-------------|
| Mobile | < 640px | Touch-friendly, fontes ajustadas, espaçamentos compactos |
| Tablet | 640px - 1024px | Grid 2 colunas, tamanhos intermediários |
| Desktop | > 1024px | Layout completo, animações, hover effects |

### Otimizações Mobile
- ✅ Touch-manipulation para melhor responsividade ao toque
- ✅ Tamanhos mínimos de toque (44px)
- ✅ Fontes escaláveis
- ✅ Menu mobile dedicado
- ✅ Modais com slide-in from bottom
- ✅ Cards adaptáveis (2 colunas em mobile)
- ✅ Formulários otimizados para teclado mobile

## 🔍 SEO & Indexação

### Metadados Implementados
- Title dinâmico com template
- Description otimizada (155 caracteres)
- Keywords relevantes
- Open Graph completo
- Twitter Cards
- Canonical URL
- Robots directives

### Arquivos de Indexação
| Arquivo | Função |
|---------|--------|
| `/robots.txt` | Controle de crawlers |
| `/sitemap.xml` | Mapa do site |
| `/manifest.json` | PWA manifest |
| `/browserconfig.xml` | Windows tiles |

### PWA Ready
- Manifest.json completo
- Ícones em múltiplos tamanhos
- Screenshots para app stores
- Shortcuts para ações rápidas
- Theme color configurado

## ⚙️ Configuração de Ambiente

### Arquivo `.env`

```env
# ===========================================
# BANCO DE DADOS
# ===========================================
DATABASE_URL=file:./db/custom.db

# ===========================================
# URL DO SITE
# ===========================================
NEXT_PUBLIC_SITE_URL=https://dinheiroagora.xdeals.online

# ===========================================
# OPENROUTER - Chatbot IA (Opcional)
# ===========================================
OPENROUTER_API_KEY=sk-or-sua_api_key
```

## 💰 Planos de Investimento

| Investimento | Retorno | Tipo |
|--------------|---------|------|
| R$ 80 | R$ 800 | Pacote Teste (Promo) |
| R$ 100 | R$ 1.000 | Premium |
| R$ 200 | R$ 2.000 | Premium |
| R$ 250 | R$ 2.500 | Premium |
| R$ 300 | R$ 3.000 | Premium |
| R$ 350 | R$ 3.500 | Premium |
| R$ 400 | R$ 4.000 | Premium |
| R$ 450 | R$ 4.500 | Premium |
| R$ 500 | R$ 5.000 | Premium |

## 👥 Programa de Afiliados

- **Comissão**: 20% vitalícia
- **Link**: `dinheiroagora.xdeals.online?ref={ID}`
- **Exemplo**: Indicado investe R$ 3.000 → Afiliado recebe R$ 600

## 🔗 Fluxo de Pagamento

```
1. Usuário seleciona plano
2. Preenche formulário (nome + chave PIX)
3. Clica em "Confirmar PIX"
4. Abre pix.xdeals.online/{valor} em nova aba
5. Página de sucesso com instruções
```

## 🤖 Chat IA (Consultor Inteligente)

O consultor IA ajuda usuários a:
- Entender os planos de investimento
- Tirar dúvidas sobre o processo
- Gerar estratégias de marketing para afiliados

### Endpoint

```http
POST /api/chat
Content-Type: application/json

{
  "message": "Como lucrar 5000 reais?",
  "systemPrompt": "Prompt customizado (opcional)"
}
```

## 🎨 Views do Sistema

| View | Descrição |
|------|-----------|
| `home` | Página inicial com planos |
| `checkout` | Formulário de pagamento |
| `success` | Confirmação e instruções |

## 🚀 Deploy

### Comandos
```bash
# Instalar dependências
bun install

# Configurar banco de dados
bun run db:push

# Desenvolvimento
bun run dev

# Build para produção
bun run build

# Iniciar em produção
bun run start
```

## 📞 Suporte

- **Site**: https://dinheiroagora.xdeals.online
- **PIX**: https://pix.xdeals.online

## 📋 Ícones Necessários

Para completar a PWA, adicione os seguintes ícones em `/public`:

| Arquivo | Tamanho | Uso |
|---------|---------|-----|
| `favicon.ico` | 48x48 | Browser favicon |
| `favicon-16x16.png` | 16x16 | Browser |
| `favicon-32x32.png` | 32x32 | Browser |
| `apple-touch-icon.png` | 180x180 | iOS home screen |
| `icon-72x72.png` | 72x72 | Android |
| `icon-96x96.png` | 96x96 | Android |
| `icon-128x128.png` | 128x128 | Android |
| `icon-144x144.png` | 144x144 | Windows |
| `icon-152x152.png` | 152x152 | iOS |
| `icon-192x192.png` | 192x192 | Android |
| `icon-384x384.png` | 384x384 | Android |
| `icon-512x512.png` | 512x512 | Android |
| `og-image.png` | 1200x630 | Redes sociais |
| `og-image-square.png` | 600x600 | Redes sociais |

---

**Desenvolvido por XDeals Brasil**
