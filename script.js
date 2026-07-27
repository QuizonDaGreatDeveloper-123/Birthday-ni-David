const card = document.getElementById('card')

card.addEventListener('click', () => {
  card.classList.add("open")
})

const items = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries) {

  entries.forEach(function(entry) {

    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }

  });

});

items.forEach(function(item) {
  observer.observe(item);
});
