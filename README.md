# A Nossa Tasca - Website

Website profissional para o restaurante A Nossa Tasca.

## Tecnologias
- React 18
- Vite
- Tailwind CSS 3
- React Router DOM
- Lucide React Icons

## Como correr localmente

1. Instale as dependencias:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## Estrutura do Projeto
- `src/components/`: Componentes reutilizaveis
- `src/pages/`: Paginas do website
- `src/lib/`: Dados e constantes (menu, contactos)
- `src/context/`: Estado global (carrinho)
- `public/images/`: Imagens estaticas (logotipo)

## Configuracao e Assets
- O logotipo oficial deve ser colocado em `public/images/file_00000000725c8211bd2c5420b2c3e29a.png`.
- Os precos do menu devem ser inseridos em `src/lib/menuData.js`.
- Os dados de contacto encontram-se em `src/lib/constants.js`.
- O botao de WhatsApp esta preparado mas desativado em `constants.js` (`whatsappEnabled: false`).

## Deploy
O projeto esta configurado para deploy na Vercel.
Basta importar o repositorio e a Vercel fara o build automaticamente.