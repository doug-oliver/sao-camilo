# São Camilo · Centro Integrado de Reabilitação

Site institucional da clínica São Camilo, em Guarapuava (PR): quiropraxia, fisioterapia e pilates no mesmo lugar.

**Site no ar:** https://sao-camilo-bay.vercel.app

![Página inicial do site da São Camilo, com a coluna vertebral 3D ao centro](docs/screenshot-desktop.jpg)

<p align="center">
  <img src="docs/screenshot-mobile.jpg" alt="Versão para celular" width="280" />
</p>

## Destaques

- **Coluna vertebral em 3D** (React Three Fiber), que gira com a rolagem da página e pode ser arrastada com o mouse
- **Glassmorphism** sobre uma foto da clínica fixa ao fundo
- **Elementos que surgem ao rolar** a página
- **Tratamentos em abas**, acessíveis pelo teclado
- **Agendamento pelo WhatsApp** a partir do topo e do botão flutuante
- **Desempenho**: modelo 3D comprimido (de 9,8 MB para 0,87 MB) e cena carregada à parte, para o texto aparecer primeiro

## Tecnologias

| Parte | Ferramentas |
|---|---|
| Frontend | React 18, Vite 5, three.js, React Three Fiber, drei |
| Backend | Flask (função serverless na Vercel) |
| Hospedagem | Vercel |

## Estrutura

```
frontend/        site em React
  src/           componentes, estilos e textos (data.js)
  public/        modelo 3D, luz de estúdio, fotos e logo
backend/app.py   API em Flask
api/index.py     entrada do Flask na Vercel
docs/            imagens deste README
vercel.json      build, rotas da API e cache
```

## Rodar localmente

Pré-requisitos: Node.js (LTS) e Python 3.

**Frontend** (http://localhost:5173):

```bash
cd frontend
npm install
npm run dev
```

**Backend** (http://localhost:5000), em outro terminal:

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Linux/Mac
pip install -r requirements.txt
python app.py
```

## Deploy

Cada push na branch `main` publica o site na Vercel automaticamente. Branches diferentes de `main` geram um link de prévia.
