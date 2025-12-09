function openModal(id) {
  const card = document.querySelector(`.card[data-id="${id}"]`);
  if (!card) return;

  const img = card.querySelector("img").src;
  const title = card.querySelector("h3").innerText;
  const price = "R$ " + parseFloat(card.dataset.price).toFixed(2).replace(".", ",");
  const sizes = card.dataset.sizes;

  document.getElementById("modalImg").src = img;
  document.getElementById("modalImg").alt = title;
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalPrice").innerText = price;
  document.getElementById("modalSizes").innerText = sizes;

  const phone = "553131985359252";
  const msg = `Olá! Poderia me passar mais informações sobre a ${title}? Vi que o preço está ${price} e gostaria de saber mais detalhes. Obrigado!` ;
  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;

  const modalWa = document.getElementById("modalWhatsApp");
  modalWa.href = waUrl;

  document.getElementById("productModal").setAttribute("aria-hidden", "false");
}

function closeModal() {
  document.getElementById("productModal").setAttribute("aria-hidden", "true");
}
