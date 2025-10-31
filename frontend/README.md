# Spooky Sapoca - Frontend

Frontend React da aplicação Spooky Sapoca para transformações de Halloween com IA.

## Tecnologias

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Hook Form
- Axios

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

## Build

```bash
npm run build
```

## Estrutura

```
src/
├── components/
│   ├── ui/           # Componentes base
│   ├── layout/       # Layout components
│   ├── camera/       # Captura de câmera
│   └── transform/    # Transformação
├── hooks/            # Custom hooks
├── services/         # API calls
├── types/            # TypeScript types
└── App.tsx           # Componente principal
```

## Funcionalidades

- Captura de foto via webcam ou upload
- Interface para descrição da transformação
- Visualização do resultado
- Download da imagem transformada
- Design temático de Halloween
