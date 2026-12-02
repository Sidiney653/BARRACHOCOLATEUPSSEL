# Atelier de Tabletas — Upsell da Hotmart

Extraia o ZIP antes de enviar ao GitHub. Na branch que a Vercel usa para produção, coloque `index.html`, `gracias.html`, `styles.css` e `hotmart.js` na raiz do projeto, junto da pasta `assets`. Se a Vercel estiver configurada para publicar uma subpasta, use essa subpasta. Faça o commit e confira o deploy na Vercel.

## Conferência

- Abra `https://atelierdetabletas01.vercel.app/` para ver a página. Um acesso direto mostra uma mensagem em espanhol sobre a oferta pós-compra, sem iniciar o widget.
- Abra `https://atelierdetabletas01.vercel.app/gracias.html` para conferir a página final.
- O widget é carregado quando a URL traz dados além dos parâmetros comuns de rastreamento. A Hotmart valida o contexto de compra e controla os botões de aceitar e recusar. Preserve os parâmetros recebidos no redirecionamento do checkout.
- Para testar a compra pelo funil, o curso precisa estar disponível para venda e o funil precisa estar ativo. Teste a partir da mesma oferta do recetário selecionada no funil.
