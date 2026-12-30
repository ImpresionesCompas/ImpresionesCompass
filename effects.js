(() => {
  const search = document.querySelector("#catalog-search");
  if (search) {
    const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const cards = [...document.querySelectorAll(".product")];
    const categories = [...document.querySelectorAll(".category")];
    const empty = document.querySelector("#catalog-empty");
    search.addEventListener("input", () => {
      const query = normalize(search.value.trim());
      let count = 0;
      cards.forEach(card => {
        const match = normalize(card.textContent).includes(query);
        card.hidden = !match;
        if (match) count++;
      });
      categories.forEach(category => category.hidden = !category.querySelector(".product:not([hidden])"));
      empty.hidden = count !== 0;
    });
  }
  const form = document.querySelector("#quote-form");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const lines = ["Hola, COMPÁS. Me gustaría solicitar una cotización."];
    for (const [field, label] of [["nombre","Nombre o empresa"],["producto","Producto o servicio"],["medidas","Medidas"],["cantidad","Cantidad"],["fecha","Fecha requerida"],["detalles","Detalles"]]) {
      const value = String(data.get(field) || "").trim();
      if (value) lines.push(label + ": " + value);
    }
    window.location.href = "https://wa.me/528781280497?text=" + encodeURIComponent(lines.join("\n"));
  });
})();