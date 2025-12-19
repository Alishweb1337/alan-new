const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    cards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');
  });

  // Для мобильных устройств — по клику
  card.addEventListener('click', () => {
    cards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');
  });
});
const items = document.querySelectorAll('.career-item');

items.forEach(item => {
  item.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});
  const open = document.getElementById("openPopup");
    const close = document.getElementById("closePopup");
    const popup = document.getElementById("popup");

    open.onclick = () => popup.style.display = "flex";
    close.onclick = () => popup.style.display = "none";
    popup.onclick = (e) => {
        if (e.target === popup) popup.style.display = "none";
    }
        const burger = document.getElementById("burger");
        const menu = document.getElementById("menu");

        burger.onclick = () => {
            burger.classList.toggle("active");
            menu.classList.toggle("active");
        };