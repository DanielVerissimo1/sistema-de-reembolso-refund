<h1 align="center"> 
  <img width="200" alt="logo" src="src/assets/images/logo.svg" />
  <br>
   <p>
       <img src="https://img.shields.io/github/last-commit/DanielVerissimo1/sistema-de-reembolso-refund?style=for-the-badge&logo=git&logoColor=white&color=2cb178" alt="Last Commit">
    <img src="https://img.shields.io/github/languages/top/DanielVerissimo1/sistema-de-reembolso-refund?style=for-the-badge&color=2cb178" alt="Top Language">
    <img src="https://img.shields.io/github/languages/count/DanielVerissimo1/sistema-de-reembolso-refund?style=for-the-badge&color=2cb178" alt="Languages Count">
  </p>
</h1>

**Refund** é uma aplicação web para gestão de reembolsos, desenvolvida com **React + Vite** e **TypeScript**, utilizando TanStack Router, React Query e UI baseada em Tailwind CSS e Radix UI.

---

## 📸 Visualização do Projeto

<p align="center">
  <img alt="preview" src="public/Thumbnail.png" style="border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); max-width: 80%;">
</p>

---

## 🚀 Funcionalidades

| Funcionalidade | Descrição |
|----------------|-----------|
| 📋 **Listar reembolsos** | Visualize todas as solicitações com paginação e busca por nome |
| ➕ **Nova solicitação** | Cadastre título, categoria, valor e comprovante (jpg, png ou pdf, até 2MB) |
| 🔍 **Detalhes do reembolso** | Consulte os dados completos e abra o comprovante anexado |
| 🗑️ **Excluir solicitação** | Remova uma solicitação com fluxo de confirmação via dialog |
| ✅ **Tela de confirmação** | Feedback visual após envio bem-sucedido da solicitação |
| 🔄 **Cache e sincronização** | React Query gerencia cache, revalidação e estado assíncrono |
| 🔔 **Notificações toast** | Feedback de sucesso e erro em todas as ações via Sonner |

---

## 🛠️ Tecnologias Utilizadas

<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/TanStack_Router-FF4154?style=for-the-badge&logo=reactrouter&logoColor=white" alt="TanStack Router">
  <img src="https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white" alt="React Query">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radixui&logoColor=white" alt="Radix UI">
  <img src="https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white" alt="Zod">
  <img src="https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white" alt="Axios">
</div>

---

## 📚 Conceitos aplicados

- React 19 com TypeScript
- Roteamento file-based com TanStack Router e layouts aninhados
- Gerenciamento de estado assíncrono e cache com React Query
- Validação de formulários em múltiplas etapas com Zod
- Upload de arquivos via FormData com validação de tipo e tamanho
- Estilização com Tailwind CSS v4, tailwind-variants e tailwind-merge
- Componentes acessíveis com Radix UI (Select, AlertDialog)
- Gerenciamento de query params com nuqs
- Notificações com Sonner
- Lint e formatação com Biome

---

## ▶️ Como Rodar o Projeto

```bash
# Instalar as dependências
npm install

# Iniciar o servidor de desenvolvimento
npm run dev

# Gerar o build de produção
npm run build

# Pré-visualizar o build
npm run preview
```

> Configure a variável de ambiente `VITE_API_URL` no arquivo `.env` com a URL base da API antes de rodar.

---

## 📁 Arquitetura do projeto

```
refund/
│
├── public/
│   ├── favicon.svg
│   └── Thumbnail.png
│
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   │   └── circle-check.svg          # Ícone de confirmação
│   │   └── images/
│   │       └── logo.svg                  # Logo da aplicação
│   │
│   ├── components/                       # Componentes reutilizáveis de UI
│   │   ├── button.tsx                    # Botão com variantes primary/outline (tailwind-variants)
│   │   ├── button-icon.tsx               # Botão apenas com ícone (Phosphor Icons)
│   │   ├── confirm-dialog.tsx            # Dialog de confirmação (Radix UI AlertDialog)
│   │   ├── file-input.tsx                # Input de upload de arquivo com preview de nome
│   │   ├── input.tsx                     # Input de texto com label e mensagem de erro
│   │   ├── nav-link.tsx                  # Link de navegação com estilo ativo (TanStack Router)
│   │   ├── pagination.tsx                # Paginação com navegação anterior/próxima
│   │   ├── select.tsx                    # Select acessível com opções (Radix UI Select)
│   │   └── skeleton.tsx                  # Skeleton de carregamento animado
│   │
│   ├── contexts/
│   │   ├── receipts/                     # Domínio de comprovantes
│   │   │   ├── hooks/
│   │   │   │   └── use-receipt.ts        # Hook para upload de comprovante via POST /receipts
│   │   │   ├── models/
│   │   │   │   └── receipt.ts            # Tipo Receipt (id, filename, path, extname)
│   │   │   └── schemas.ts                # Validação Zod: arquivo até 2MB, tipos jpg/png/pdf
│   │   │
│   │   └── refunds/                      # Domínio de reembolsos
│   │       ├── components/
│   │       │   ├── refunds-list.tsx      # Lista de reembolsos com ícone por categoria e skeleton
│   │       │   └── refunds-search.tsx    # Campo de busca por nome com submit
│   │       ├── hooks/
│   │       │   ├── use-refund.ts         # Hook para buscar, criar e deletar reembolso
│   │       │   ├── use-refunds.ts        # Hook para listar reembolsos com filtros (q, page)
│   │       │   └── use-refund-receipt.ts # Hook para buscar URL do comprovante via GET /receipts/download/:id
│   │       ├── models/
│   │       │   └── refund.ts             # Tipo Refund (id, title, category, value)
│   │       ├── helpers.ts                # Mapa de categorias com ícones e labels (Phosphor Icons)
│   │       └── schemas.ts                # Validação Zod do formulário em etapas (stepOne + receipt)
│   │
│   ├── helpers/
│   │   ├── api.ts                        # Instância Axios com baseURL via VITE_API_URL + fetcher
│   │   └── debounce.ts                   # Utilitário genérico de debounce
│   │
│   ├── pages/
│   │   ├── Layout.tsx                    # Layout raiz com header (logo + nav + botão nova solicitação)
│   │   ├── Home.tsx                      # Página inicial: busca, lista e paginação de reembolsos
│   │   ├── NewRefund.tsx                 # Formulário de nova solicitação com validação em 2 etapas
│   │   ├── RefundDetails.tsx             # Detalhes do reembolso com opção de abrir comprovante e excluir
│   │   ├── Confirmation.tsx              # Tela de sucesso após envio da solicitação
│   │   └── Components.tsx                # Página de showcase dos componentes (rota /components)
│   │
│   ├── types/
│   │   └── api.ts                        # Tipos das respostas da API (RefundIndex, RefundShow, RefundCreate, etc.)
│   │
│   ├── app.tsx                           # Raiz da aplicação: QueryClientProvider + Toaster + RouterProvider
│   ├── index.css                         # Tema global: cores, fontes e animações (Tailwind v4 @theme)
│   ├── main.tsx                          # Entry point
│   ├── router.tsx                        # Definição das rotas com TanStack Router + NuqsAdapter
│   └── vite-env.d.ts
│
├── .env                                  # Variáveis de ambiente (VITE_API_URL)
├── biome.json                            # Configuração de lint e formatação
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🗺️ Rotas da aplicação

| Rota | Página | Descrição |
|------|--------|-----------|
| `/` | Home | Lista de solicitações com busca e paginação |
| `/new-refund` | NewRefund | Formulário de nova solicitação |
| `/refunds/:id` | RefundDetails | Detalhes e ações de uma solicitação |
| `/confirmation` | Confirmation | Tela de sucesso após envio |
| `/components` | Components | Showcase de componentes UI |
