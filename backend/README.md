# Spooky Sapoca - Backend

Backend FastAPI da aplicação Spooky Sapoca com integração Amazon Bedrock para transformações de Halloween.

## Tecnologias

- FastAPI
- Python 3.11+
- Amazon Bedrock (Stability AI SDXL)
- boto3
- Pydantic

## Configuração

1. Instalar dependências:
```bash
pip install -r requirements.txt
```

2. Configurar AWS:
```bash
# Opção 1: AWS CLI
aws configure

# Opção 2: Variáveis de ambiente
cp .env.example .env
# Editar .env com suas credenciais
```

3. Executar:
```bash
uvicorn main:app --reload
```

API disponível em `http://localhost:8000`

## Endpoints

- `POST /api/transform` - Transformar imagem
- `GET /api/health` - Health check
- `GET /api/models` - Modelos disponíveis
- `GET /` - Root endpoint

## Estrutura

```
app/
├── api/          # Endpoints
├── core/         # Configurações
├── models/       # Modelos Pydantic
└── services/     # Integração Bedrock
```

## Permissões AWS

Necessário permissão `bedrock:InvokeModel` para o modelo Stability AI SDXL.
