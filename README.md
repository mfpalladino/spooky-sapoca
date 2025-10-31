# 🎃 Spooky Sapoca

**Transforme-se para o Halloween com IA!**

Uma aplicação web que usa inteligência artificial para transformar suas fotos em versões assombradas perfeitas para o Halloween.

## 👻 O que faz?

- 📸 Capture sua foto pela webcam ou faça upload
- 🧟‍♂️ Descreva como quer se transformar (zumbi, vampiro, fantasma...)
- 🎭 Veja sua foto sendo transformada pela IA
- 💾 Baixe sua nova versão assombrada!

## 🦇 Sobre o Projeto

Este projeto foi desenvolvido com **muito terror** durante o **AWS DevStudent Day** com o pessoal da **ETEC Sapopemba**! 

Foi um verdadeiro **AWS Vibe Coding Dojo** onde colocamos a mão na massa e criamos essa aplicação assombrada usando as mais modernas tecnologias da AWS.

## 📸 Galeria

### Equipe ETEC Sapopemba
![Equipe](images/team.jpeg)

### Exemplo de Transformação
![Exemplo](images/sample.png)

## 🔧 Tecnologias

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Python + FastAPI
- **IA**: Amazon Nova Canvas (Bedrock)
- **Deploy**: AWS

## 🚀 Como usar

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Acesse: http://localhost:3000

## 🎯 Configuração AWS

Configure suas credenciais AWS:
```bash
aws configure
```

Ou use variáveis de ambiente:
```bash
export AWS_ACCESS_KEY_ID=sua_chave
export AWS_SECRET_ACCESS_KEY=sua_chave_secreta
export AWS_DEFAULT_REGION=us-east-1
```

## 🎃 Happy Halloween!

Feito com 💀 pela galera da ETEC Sapopemba no AWS DevStudent Day!
