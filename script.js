function order(item) {
  let message = `عايز اطلب ${item}`;
  let phone = "201273699319";
  let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}