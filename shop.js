function recalculateTotal() {
  let total = 0;
  document.querySelectorAll('#cartBody tr').forEach(r => {
    const price = parseFloat(r.dataset.price);
    const qty = parseInt(r.querySelector('.qty').innerText);
    total += price * qty;
  });

  const badge = document.getElementById('cartBadge');
  if (total > 100) {
    total *= 0.9; // Apply 10% discount
    badge.style.display = 'inline-block';
  } else {
    badge.style.display = 'none';
  }

  document.getElementById('total').innerText = `Total: $${total.toFixed(2)}`;
}

recalculateTotal(); // page load par ek baar chalao