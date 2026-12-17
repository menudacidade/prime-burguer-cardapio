# Prime Burguer — Cardápio online

Cardápio digital com carrinho e envio do pedido pelo WhatsApp (42) 99819-0475.
Site estático publicado com GitHub Pages: https://menudacidade.github.io/prime-burguer-cardapio/

## Como editar o cardápio (sem mexer no código)

Tudo fica em **`cardapio.js`**:

- **Loja** — nome, WhatsApp, taxa de entrega, tempo de entrega, endereço, formas de pagamento e horários.
  - `horarios` preenchido faz aparecer "Aberto agora / Fechado agora" automaticamente.
  - `taxaEntrega` com um número soma a taxa no total; `null` mostra "a combinar".
- **Categorias** — nome, título e imagem de cada categoria.
- **Produtos** — nome, preço, foto, descrição, selo, "mais pedidos", sabores (`opts`),
  ingredientes que podem ser retirados (`remove`), adicionais pagos (`extras`),
  preço promocional (`de`) e `esgotado: true` para pausar um item.

Pelo GitHub: abra `cardapio.js`, clique no lápis, edite e salve ("Commit changes").
O site atualiza em cerca de 1 a 2 minutos (o navegador pode levar até 10 minutos para buscar a versão nova).

Fotos novas: envie o arquivo `.webp` (fundo transparente) para a pasta `p/` e use o nome dele em `img`.
Para o site ficar leve, coloque também uma cópia pequena (até 320 px) em `p/t/` e uma miniatura (112 px) em `p/c/` com o mesmo nome. Sem elas a foto grande é usada no lugar e tudo continua funcionando, só fica mais pesado.

## Arquivos

- `index.html` — interface completa (layout, carrinho, checkout e envio pelo WhatsApp).
- `cardapio.js` — dados da loja e do cardápio.
- `p/` — fotos dos produtos sem fundo (tamanho grande, usada ao abrir o produto).
- `p/t/` e `p/c/` — versões leves para os cards e as categorias.
- `sw.js` — guarda as fotos no celular para o site abrir na hora nas próximas visitas.
- `img/` — logo (`avatar.jpg`) e capa (`banner.jpg`).

## Como o pedido funciona

O cliente monta o pedido, preenche nome, entrega ou retirada e pagamento, e o site abre o WhatsApp
com a mensagem pronta (com número do pedido). Nenhum pagamento é processado pelo site: a confirmação,
a taxa de entrega e o pagamento são combinados no WhatsApp. O carrinho fica salvo no próprio aparelho do cliente.
