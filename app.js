document.getElementById('year').textContent = new Date().getFullYear();

// one accordion open at a time within each group
document.querySelectorAll('.acc, .faq').forEach(function (group) {
  group.addEventListener('toggle', function (e) {
    var d = e.target;
    if (!d.open) return;
    group.querySelectorAll('details[open]').forEach(function (other) {
      if (other !== d) other.open = false;
    });
  }, true);
});

// demo actions — no form is submitted anywhere
document.querySelectorAll('[data-cta]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    alert("This is a portfolio demo — no claim form is connected, and nothing you type is sent anywhere.");
  });
});