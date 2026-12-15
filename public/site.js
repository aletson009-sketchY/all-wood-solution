(function () {
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  var menu = document.getElementById('menu');
  var btn = document.querySelector('.menu-btn');
  if (menu && btn) {
    btn.addEventListener('click', function () { menu.classList.toggle('open'); });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }

  var form = document.getElementById('quoteForm');
  if (!form) return;

  // Pre-select a product when arriving from a product page (?product=...)
  var params = new URLSearchParams(location.search);
  var wanted = params.get('product');
  if (wanted && form.interest) {
    Array.prototype.forEach.call(form.interest.options, function (o) {
      if (o.value === wanted || o.text === wanted) o.selected = true;
    });
  }

  var status = document.getElementById('formStatus');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var submit = form.querySelector('button[type=submit]');
    var data = Object.fromEntries(new FormData(form).entries());
    data.page = location.pathname;
    submit.disabled = true;
    submit.textContent = 'Sending...';
    status.className = 'form-status';
    fetch('/api/quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.body.error || 'Something went wrong.');
        form.reset();
        status.textContent = 'Thanks! Your request was sent to Bobby and Ashley. We will get back to you soon. Need it faster? Call (256) 303-4319.';
        status.className = 'form-status ok full';
      })
      .catch(function (err) {
        status.textContent = err.message + ' Please call (256) 303-4319 or email bobby@allwoodsolution.com.';
        status.className = 'form-status err full';
      })
      .finally(function () {
        submit.disabled = false;
        submit.textContent = 'Send quote request →';
      });
  });
})();
