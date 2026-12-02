// Troque aqui o link de pagamento, os preços e as datas.
window.CONFIG = {
  // Link do checkout (Hotmart, Kiwify, Eduzz...). Vazio = só simula o clique.
  checkoutUrl: "",
  // "ate" é o último dia em que o lote vale, no horário de Brasília.
  // Com um só preço, a tabela de lotes não aparece.
  lotes: [
    { nome: "Preço único", preco: 197, ate: "2027-01-25" }
  ]
};
