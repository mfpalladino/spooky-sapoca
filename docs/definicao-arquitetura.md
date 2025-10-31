# Spooky Sapoca - Definição de Arquitetura

## Visão Geral
Aplicação web com frontend em React e backend em Python, usando Amazon Bedrock para transformações de imagem com IA.

## Frontend

### Stack Tecnológico
- **React 18** com TypeScript
- **Vite** para build e desenvolvimento
- **Tailwind CSS** para estilização
- **React Hook Form** para formulários
- **Axios** para requisições HTTP

### Estrutura de Componentes
```
src/
├── components/
│   ├── ui/           # Componentes base (Button, Input, Card)
│   ├── layout/       # Header, Footer, Container
│   ├── camera/       # CameraCapture, ImagePreview
│   └── transform/    # TransformForm, ResultDisplay
├── hooks/            # Custom hooks reutilizáveis
├── services/         # API calls e utilitários
├── types/            # TypeScript definitions
└── pages/            # Componentes de página
```

### Padrões de Componentes
- **Atomic Design**: atoms, molecules, organisms
- **Props tipadas** com TypeScript
- **Custom hooks** para lógica compartilhada
- **Context API** para estado global
- **Error boundaries** para tratamento de erros

## Backend

### Stack Tecnológico
- **FastAPI** para API REST
- **Python 3.11+**
- **boto3** para integração AWS
- **Amazon Bedrock** para IA generativa
- **Uvicorn** para servidor ASGI

### Estrutura do Projeto
```
backend/
├── app/
│   ├── api/          # Endpoints da API
│   ├── core/         # Configurações AWS e utilitários
│   ├── models/       # Modelos Pydantic
│   ├── services/     # Integração Bedrock
│   └── utils/        # Funções auxiliares
├── requirements.txt
└── main.py
```

### Amazon Bedrock Integration
- **Modelo**: Stability AI SDXL ou Amazon Titan Image Generator
- **Operação**: Image-to-image transformation
- **Prompt engineering** para efeitos horripilantes
- **Base64 encoding** para transferência de imagens

### Endpoints Principais
- `POST /api/transform` - Processar transformação via Bedrock
- `GET /api/health` - Health check
- `GET /api/models` - Listar modelos disponíveis

## Desenvolvimento Local

### Configuração AWS
```bash
# Configurar credenciais AWS
aws configure
# ou usar variáveis de ambiente
export AWS_ACCESS_KEY_ID=your_key
export AWS_SECRET_ACCESS_KEY=your_secret
export AWS_DEFAULT_REGION=us-east-1
```

### Frontend
```bash
npm install
npm run dev
```

### Backend
```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

## Fluxo de Transformação

### Processo Bedrock
1. Frontend envia imagem + prompt de transformação
2. Backend converte imagem para base64
3. Chama Bedrock com prompt otimizado:
   - "Transform this person into a zombie with..."
   - "Add horror effects like scars and blood to..."
4. Bedrock retorna imagem transformada
5. Backend envia resultado para frontend

### Tratamento de Erros
- **Rate limiting** do Bedrock
- **Timeout** em requisições longas
- **Fallback** para modelos alternativos
- **Retry logic** com backoff exponencial

## Estrutura de Arquivos
```
spooky-sapoca/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
├── backend/
│   ├── app/
│   │   └── services/
│   │       └── bedrock_service.py
│   ├── requirements.txt
│   └── main.py
├── docs/
└── README.md
```

## Configurações AWS
- **Região**: us-east-1 (maior disponibilidade de modelos)
- **Modelos sugeridos**: 
  - `stability.stable-diffusion-xl-v1`
  - `amazon.titan-image-generator-v1`
- **Permissões IAM**: `bedrock:InvokeModel`
