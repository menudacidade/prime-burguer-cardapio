/* =====================================================================
   CARDÁPIO — PRIME BURGUER
   Este é o único arquivo que precisa ser editado para mudar o cardápio.
   Dá para editar direto pelo GitHub (botão de lápis) e salvar: o site
   atualiza sozinho em cerca de 1 minuto.

   Produtos — campos:
     id        identificador único (não mude depois de publicado)
     cat       id da categoria
     name      nome
     price     preço em reais (use ponto: 22.5)
     de        preço antigo, para mostrar promoção riscada (opcional)
     img       nome do arquivo em p/ sem a extensão .webp
     desc      descrição curta
     tag       selo, ex.: 'Mais pedido' (opcional)
     popular   true para aparecer em "Mais pedidos" (opcional)
     opts      lista de sabores/variações; o cliente escolhe 1 (opcional)
     optsTitle título da escolha, ex.: 'Sabor' (opcional)
     remove    ingredientes que o cliente pode tirar, sem custo (opcional)
     extras    adicionais pagos: [{name:'Bacon extra', price:4}] (opcional)
     esgotado  true para mostrar como indisponível (opcional)
     addon     true = só aparece como complemento no carrinho (doces)
     unit      texto extra de unidade no complemento (opcional)
   ===================================================================== */
window.CARDAPIO = {
  loja: {
    nome: 'Prime Burguer',
    slogan: 'Hambúrgueres artesanais',
    whatsapp: '5542998190475',          // só números, com 55 + DDD
    whatsappTexto: '(42) 99819-0475',
    logo: 'img/logo-216.webp',
    capa: 'img/banner-1200.webp',
    entrega: true,
    retirada: true,
    taxaEntrega: null,                  // null = "a combinar"; ou um número, ex.: 5
    tempo: null,                        // ex.: '30–50 min'; null = não mostra
    endereco: null,                     // ex.: 'Rua X, 123 — Centro'; null = não mostra
    pagamentos: ['Pix', 'Cartão', 'Dinheiro'],
    /* Horários: null = não mostra "aberto/fechado".
       Exemplo: { dom:['18:00','23:30'], seg:null, ter:['18:00','23:30'], qua:['18:00','23:30'],
                  qui:['18:00','23:30'], sex:['18:00','00:30'], sab:['18:00','00:30'] } */
    horarios: null
  },

  categorias: [
    {id:'hamburgueres', name:'Lanches',    title:'Hambúrgueres',  sub:'Artesanais, feitos na hora', img:'x-salada'},
    {id:'salgados',     name:'Salgados',   title:'Salgados',      sub:'Fritos na hora',             img:'salg-aberto'},
    {id:'espetinhos',   name:'Espetinhos', title:'Espetinhos',    sub:'Direto da brasa',            img:'espetinho'},
    {id:'refri',        name:'Refri',      title:'Refrigerantes', sub:'Bem gelados',                img:'coca-lata', bebida:true},
    {id:'cervejas',     name:'Cervejas',   title:'Cervejas',      sub:'Trincando · venda para +18', img:'brahma',    bebida:true}
  ],

  produtos: [
    {id:'x-burguer',   cat:'hamburgueres', name:'X-Burguer',   price:15, img:'x-burguer-classico', desc:'Pão brioche, hambúrguer artesanal, queijo e maionese da casa.', remove:['Queijo','Maionese']},
    {id:'x-salada',    cat:'hamburgueres', name:'X-Salada',    price:17, img:'x-salada',    popular:true, desc:'Hambúrguer artesanal, queijo, alface, tomate e maionese.', remove:['Queijo','Alface','Tomate','Maionese']},
    {id:'x-bacon',     cat:'hamburgueres', name:'X-Bacon',     price:22, img:'x-bacon',     popular:true, tag:'Mais pedido', desc:'Hambúrguer artesanal, cheddar, bacon crocante e salada.', remove:['Alface','Tomate']},
    {id:'x-calabresa', cat:'hamburgueres', name:'X-Calabresa', price:22, img:'x-calabresa', desc:'Hambúrguer artesanal, calabresa acebolada, queijo e salada.', remove:['Cebola','Queijo','Alface','Tomate']},
    {id:'x-frango',    cat:'hamburgueres', name:'X-Frango',    price:22, img:'x-frango',    desc:'Frango desfiado temperado, queijo, alface, tomate e maionese.', remove:['Queijo','Alface','Tomate','Maionese']},
    {id:'x-alcatra',   cat:'hamburgueres', name:'X-Alcatra',   price:35, img:'x-alcatra',   popular:true, tag:'Premium', desc:'Tiras de alcatra grelhada, queijo, cebola, salada e molho especial.', remove:['Cebola','Queijo','Alface','Tomate','Molho especial']},
    {id:'x-egg',       cat:'hamburgueres', name:'X-Egg',       price:22, img:'x-egg',       desc:'Hambúrguer artesanal, ovo na chapa, queijo, salada e maionese.', remove:['Queijo','Alface','Tomate','Maionese']},
    {id:'x-tudo',      cat:'hamburgueres', name:'X-Tudo',      price:45, img:'x-tudo',      popular:true, tag:'Completão', desc:'Hambúrguer, bacon, calabresa, frango, ovo, presunto, queijo e salada.', remove:['Ovo','Presunto','Calabresa','Alface','Tomate']},

    {id:'salgado',   cat:'salgados',   name:'Salgado frito', price:7, img:'salg-aberto', desc:'Sequinho e crocante, frito na hora.', optsTitle:'Sabor', opts:['Coxinha de frango','Risoles','Kibe','Bolinha de queijo']},
    {id:'espetinho', cat:'espetinhos', name:'Espetinho',     price:6, img:'espetinho',   desc:'Assado na brasa, servido com farofa.', optsTitle:'Sabor', opts:['Carne','Frango','Linguiça','Coração']},

    {id:'coca-lata',    cat:'refri', name:'Coca-Cola lata',   price:6,  img:'coca-lata',    desc:'Lata 350 ml, bem gelada.'},
    {id:'coca-600',     cat:'refri', name:'Coca-Cola 600 ml', price:8,  img:'coca-600',     desc:'Garrafa 600 ml, bem gelada.'},
    {id:'coca-2l',      cat:'refri', name:'Coca-Cola 2 L',    price:14, img:'coca-2l',      tag:'Pra galera', desc:'Garrafa 2 litros para dividir.'},
    {id:'guarana-lata', cat:'refri', name:'Guaraná lata',     price:6,  img:'guarana-lata', desc:'Guaraná Antarctica 350 ml.'},
    {id:'guarana-2l',   cat:'refri', name:'Guaraná 2 L',      price:12, img:'guarana-2l',   desc:'Guaraná Antarctica 2 litros.'},

    {id:'brahma', cat:'cervejas', name:'Brahma lata', price:6, img:'brahma', desc:'Brahma Chopp 350 ml. Venda para +18.'},
    {id:'skol',   cat:'cervejas', name:'Skol lata',   price:5, img:'skol',   desc:'Skol Pilsen 350 ml. Venda para +18.'},

    /* Doces: só como complemento no carrinho (não dá para pedir só doce) */
    {id:'doce-gibi',    cat:'doces', addon:true, name:'Doce de amendoim (Gibi)', price:2, img:'doce-gibi',    desc:'Doce de amendoim'},
    {id:'doce-pacoca',  cat:'doces', addon:true, name:'Paçoquinha',              price:2, img:'doce-pacoca',  desc:'Doce de amendoim'},
    {id:'doce-topbel',  cat:'doces', addon:true, name:'Top Bel',                 price:2, img:'doce-topbel',  unit:'Valor por unidade', desc:'Marshmallow com chocolate'},
    {id:'doce-suspiro', cat:'doces', addon:true, name:'Suspiro',                 price:2, img:'doce-suspiro', desc:'Doce'},
    {id:'doce-variado', cat:'doces', addon:true, name:'Doce variado',            price:2, desc:'Pergunte os sabores'}
  ]
};
