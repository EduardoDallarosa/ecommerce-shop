# E-Commerce Store - Frontend SPA

**Status**: 🚧 Phase 1 in Development  
**Stack**: React 19 + Vite 6 + TypeScript 5 + Tailwind CSS 3.4 + TanStack Query 5

---

## 🎯 Projeto Acadêmico - 6º Período

Sistema de e-commerce completo desenvolvido como projeto final. Esta é a aplicação **frontend (SPA)** que consome a [API backend](link-to-backend-repo).

### 📊 Progresso da Implementação

**Phase 1: Catálogo e Carrinho (Offline)** - 🔄 Em andamento

- ✅ **Infraestrutura** (14/14 tarefas - 100%)
  - Configuração Axios + TanStack Query
  - Tipos TypeScript (API + Cart)
  - Serviços de API (Category, Product)
  - CartContext com localStorage sync
  - Hooks: useCategories, useProducts, useProduct, useCart

- ⏳ **User Story 1: Catálogo** (2/13 tarefas - 15%)
  - Pendente: Componentes UI, Páginas

- ⏳ **User Story 2: Detalhes** (1/5 tarefas - 20%)
  - Pendente: ProductDetails page

- ⏳ **User Story 3: Carrinho** (0/9 tarefas - 0%)
  - Pendente: CartDrawer, Layout, Header

**Total**: 17/56 tarefas completas (30%)

---

## 🏗️ Arquitetura

### Feature-Based Organization
```
src/
├── cases/              # Módulos de negócio
│   ├── catalog/       # US1: Navegação e listagem
│   └── checkout/      # US3: Carrinho
├── components/        # Componentes compartilhados
│   ├── layout/        # Header, Footer, Layout
│   └── ui/            # Design system
├── services/          # Camada de serviços
│   ├── api/          # Integração com backend
│   └── storage/      # localStorage
├── lib/              # Configurações e utilitários
└── types/            # Tipos globais
```

### Decisões Técnicas

- **TanStack Query**: Cache de 5min (staleTime), GC 10min
- **CartContext**: React Context + localStorage sync imediato
- **API Services**: Axios com interceptors de erro
- **Tailwind v3.4**: Stable (downgrade de v4 alpha por risco acadêmico)

📖 Detalhes completos em [`INFRASTRUCTURE.md`](./INFRASTRUCTURE.md)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ e npm 10+
- Backend API rodando em `http://localhost:3000`

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
npm run dev
# App disponível em http://localhost:5173
```

### Build
```bash
npm run build
npm run preview
```

---

## 🔧 Configuração

### Environment Variables
Criar arquivo `.env` (use `.env.example` como template):
```env
VITE_API_BASE_URL=http://localhost:3000
```

---

## 📋 Project Governance

This project follows strict architectural principles defined in the [Project Constitution](.specify/memory/constitution.md). All development must comply with:

- **Mandatory Technology Stack**: React 19, Vite 6, TypeScript 5 (strict), Tailwind 3.4, TanStack Query 5, Axios 1.7
- **Feature-Based Architecture**: Code organized in `src/cases/` by business capability
- **API-First Development**: All data from backend API, no mocked data
- **Incremental Delivery**: Four-phase roadmap (Catalog → Auth → Customer Area → Extras)
- **TypeScript Strictness**: Full typing, component best practices

See the constitution for complete governance rules and development standards.

---

## 📚 Documentação

- **[INFRASTRUCTURE.md](./INFRASTRUCTURE.md)**: Documentação técnica da infraestrutura implementada
- **[Constitution](.specify/memory/constitution.md)**: Princípios e governança do projeto
- **[Specification](./specs/1-catalog-cart-phase1/spec.md)**: Requisitos e User Stories
- **[Plan](./specs/1-catalog-cart-phase1/plan.md)**: Plano de implementação
- **[Tasks](./specs/1-catalog-cart-phase1/tasks.md)**: Checklist detalhado (56 tarefas)
- **[Data Model](./specs/1-catalog-cart-phase1/data-model.md)**: Entidades e relacionamentos
- **[API Contracts](./specs/1-catalog-cart-phase1/contracts/)**: Especificações OpenAPI

---

## 🧪 Testing

### Manual Testing (Browser Console)
```javascript
// Testar localStorage do carrinho
localStorage.getItem('@ecommerce-store:cart');

// Verificar providers (após app carregar)
// CartContext e QueryClient devem estar disponíveis
```

### Build Validation
```bash
npm run build
# ✓ 81 modules transformed
# ✓ built in ~2s
```

---

## 🎓 Contexto Acadêmico

**Disciplina**: Projeto Integrador VI  
**Objetivo**: Sistema completo de e-commerce (Frontend + Backend + CMS)  
**Metodologia**: SpecKit (Specification → Plan → Tasks → Implementation)

**Stack Decision Rationale**:
- React 19: Latest stable, concurrent features
- Vite 6: Fast dev server, optimized builds
- TanStack Query 5: Superior caching vs. React Router loaders
- Tailwind 3.4: Downgrade from v4 alpha (risk mitigation)

---

## Official Vite Plugins

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

---

## 📝 License

Academic project - All rights reserved
