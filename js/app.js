// pega referências do DOM
let lista = document.getElementById("lista-produtos");      // container dos itens do carrinho
let campoTotal = document.getElementById("valor-total");   // elemento que mostra o total

// inicializa 'total' lendo o valor que já está na tela (remove todos os não-dígitos)
let total = Number(campoTotal.textContent.replace(/\D/g, '')) || 0; // se falhar, começa em 0

function adicionar() {
  // pega valor do select e da quantidade
  let produtoSelecionado = document.getElementById("produto").value; // ex: "Celular - R$1400"
  let quantidadeStr = document.getElementById("quantidade").value;   // string do input

  // converte quantidade para número; se vazio ou inválido, assume 1
  let quantidade = Number(quantidadeStr);
  if (!quantidade || quantidade <= 0) quantidade = 1;

  // separa nome e preço
  let partes = produtoSelecionado.split(" - ");
  let nomeProduto = partes[0];

  // extrai só os dígitos do preço e converte para número (seguro contra espaços e "R$")
  let precoProduto = Number(partes[1].replace(/\D/g, ''));

  // calcula subtotal e atualiza total
  let subtotal = precoProduto * quantidade;
  total += subtotal;

  // adiciona o item ao HTML do carrinho
  lista.innerHTML += `<section class="carrinho__produtos__produto">
    <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${subtotal}</span>
  </section>`;

  // atualiza o total na tela (format simples)
  campoTotal.textContent = "R$" + total;

  // opcional: limpar campo quantidade
  document.getElementById("quantidade").value = "";
}

function limpar() {
  // limpa o container de produtos
  lista.innerHTML = "";

  // zera total e atualiza a tela
  total = 0;
  campoTotal.textContent = "R$0";
}