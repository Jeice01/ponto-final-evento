(() => {
  const { checkoutUrl, lotes } = window.CONFIG;
  const $ = (id) => document.getElementById(id);
  const agora = new Date();
  const dia = (d) => d.slice(8) + "/" + d.slice(5, 7);
  const atual = lotes.findIndex((l) => agora <= new Date(l.ate + "T23:59:59-03:00"));
  const encerrado = atual === -1;

  lotes.forEach((l, i) => {
    const li = document.createElement("li");
    const passou = encerrado || i < atual;
    li.className = passou ? "past" : i === atual ? "now" : "";
    const estado = passou ? "encerrado" : i === atual ? `agora, até ${dia(l.ate)}` : `até ${dia(l.ate)}`;
    [l.nome, `R$ ${l.preco}`, estado].forEach((t) => {
      const s = document.createElement("span");
      s.textContent = t;
      li.append(s);
    });
    $("lotes").append(li);
  });

  document.querySelector(".lots").hidden = lotes.length < 2;

  const botao = $("comprar");
  if (encerrado) {
    $("preco").textContent = "Encerrado";
    $("prazo").textContent = "As vendas terminaram.";
    botao.disabled = true;
    botao.textContent = "Vendas encerradas";
  } else {
    const l = lotes[atual];
    const prox = lotes[atual + 1];
    $("preco").textContent = `R$ ${l.preco}`;
    $("preco-hero").textContent = `Ingresso a R$ ${l.preco} até ${dia(l.ate)}.`;
    $("prazo").textContent = `${l.nome}, até ${dia(l.ate)}.` + (prox ? ` Depois, R$ ${prox.preco}.` : "");
  }

  botao.addEventListener("click", () => {
    if (checkoutUrl) { location.href = checkoutUrl; return; }
    // Sem link: só simula o clique.
    const texto = botao.textContent;
    botao.textContent = "Abrindo...";
    botao.disabled = true;
    setTimeout(() => {
      botao.textContent = texto;
      botao.disabled = false;
      $("aviso").showModal();
    }, 900);
  });
  // Clique fora fecha o aviso em navegadores sem suporte a "closedby".
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    $("aviso").addEventListener("click", (e) => { 
      const r = $("aviso").getBoundingClientRect();
      const dentro = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (e.target === $("aviso") && !dentro) $("aviso").close();
     });
  }

  const mostrar = (v) => {
    $("meta").textContent = v.toLowerCase();
    $("nota").textContent = `Certo: “${v}” já está no seu ingresso.`;
  };
  document.querySelectorAll('input[name="projeto"]').forEach((r) => {
    if (r.checked) mostrar(r.value);
    r.addEventListener("change", () => mostrar(r.value));
  });
})();
