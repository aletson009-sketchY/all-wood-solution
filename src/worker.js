// All Wood Solution LLC website
// Serves every page and handles quote requests. Static files (styles, script, icons) live in /public.

const SITE = 'https://allwoodsolutionllc.com';
const PHONE = '(256) 303-4319';
const PHONE_TEL = '+12563034319';
const EMAIL = 'bobby@allwoodsolution.com';

const TEAM = [
  { initials: 'BS', name: 'Bobby Slaton', role: 'Owner · Pricing & wholesale accounts', phone: '(256) 303-4319', tel: '+12563034319', email: 'bobby@allwoodsolution.com' },
  { initials: 'AJ', name: 'Ashley Jackson', role: 'Office Manager · Quotes & orders', phone: '(256) 951-8265', tel: '+12569518265', email: 'ashley@allwoodsolution.com' },
  { initials: 'CM', name: 'Cole McWhorter', role: 'Production · Inventory & pressing', phone: '(256) 303-2039', tel: '+12563032039', email: 'cole@allwoodsolution.com' },
];

// ---- Products: edit specs here ----
const PRODUCTS = [
  {
    id: 'laminated-particle-board', name: 'Laminated Particle Board', swatch: 'sw-pb',
    blurb: 'Full 4′ × 8′ sheets of 3/4″ laminated particle board. A flat, consistent, ready-to-cut panel for production work.',
    specs: [['Thickness', '3/4″'], ['Sheet size', '4′ × 8′'], ['Grade', 'B grade'], ['Core', 'Particle board'], ['Face', 'Laminated']],
    uses: 'Cabinet boxes, shelving, closet systems, store fixtures and furniture.',
  },
  {
    id: 'birch-plywood', name: 'Birch Plywood', swatch: 'sw-birch',
    blurb: 'Thin, light 5.2 mm birch plywood in 4′ × 8′ sheets. Smooth faces and easy to work with.',
    specs: [['Thickness', '5.2 mm'], ['Sheet size', '4′ × 8′'], ['Species', 'Birch']],
    uses: 'Cabinet backs, drawer bottoms, RV and camper interior panels, wall skins and craft work.',
  },
  {
    id: 'laminated-plywood', name: 'Laminated Plywood', swatch: 'sw-lam', soon: true,
    blurb: 'Decorative and protective laminate faces pressed onto plywood cores in our Decatur warehouse.',
    uses: 'Cabinets, fixtures, furniture and interiors.',
  },
  {
    id: 'uv-coated-plywood', name: 'UV-Coated Plywood', swatch: 'sw-uv', soon: true,
    blurb: 'A hard, clean, pre-finished surface that skips the finishing step in your shop.',
    uses: 'Cabinet boxes, shelving and casework.',
  },
  {
    id: 'waterproof-plywood', name: 'Waterproof BWP / BWR Plywood', swatch: 'sw-wp', soon: true,
    blurb: 'Boiling-water-proof (BWP) and boiling-water-resistant (BWR) grades for builds that see moisture.',
    uses: 'RVs, campers, baths, kitchens and other high-moisture builds.',
  },
];

// ---- Bulk buyer pages ----
const INDUSTRIES = [
  {
    slug: 'cabinet-shops', name: 'Cabinet shops', short: 'Pre-finished and laminated panels for boxes, backs and shelving.',
    title: 'Laminated Panels & Plywood for Cabinet Shops | Decatur, AL',
    h1: 'Panel supply for <em>cabinet shops</em>',
    lead: 'Laminated particle board for boxes and shelving, thin birch plywood for backs and drawer bottoms, and wholesale pricing when you are running volume.',
    needs: [
      ['Consistent sheets, every order', 'Panels pressed in our own Decatur warehouse, so the board you get next month matches the board you got this month.'],
      ['Skip the finishing step', 'Laminated faces come ready to cut, which saves spray time and labor in your shop.'],
      ['Backs and bottoms covered', '5.2 mm birch plywood in full 4′ × 8′ sheets for cabinet backs and drawer bottoms.'],
      ['Standing orders', 'Set up a recurring supply so you are never waiting on panels mid-job.'],
    ],
    products: ['laminated-particle-board', 'birch-plywood', 'uv-coated-plywood'],
  },
  {
    slug: 'rv-camper-builders', name: 'RV & camper builders', short: 'Light birch and moisture-resistant panels for walls, floors and interiors.',
    title: 'Plywood & Panels for RV and Camper Builders | All Wood Solution',
    h1: 'Panels for <em>RV & camper</em> builders',
    lead: 'Light, thin birch plywood for interior skins and moisture-ready grades for the parts of the build that see water, supplied in production quantities.',
    needs: [
      ['Weight matters', '5.2 mm birch plywood keeps interior walls and skins light without giving up a clean face.'],
      ['Built for moisture', 'BWP and BWR grades for floors, baths and anywhere water gets in.'],
      ['Production volume', 'Wholesale pricing and recurring supply for line production.'],
      ['Contract pressing', 'Need your own laminate pressed onto panels? We can run it on our press.'],
    ],
    products: ['birch-plywood', 'waterproof-plywood', 'laminated-plywood'],
  },
  {
    slug: 'home-builders', name: 'Home builders', short: 'Dependable panel supply for kitchens, baths, closets and built-ins.',
    title: 'Cabinet & Built-In Panel Supply for Home Builders | North Alabama',
    h1: 'Panel supply for <em>home builders</em>',
    lead: 'Keep kitchens, baths, closets and built-ins moving with panel supply from a local North Alabama manufacturer you can call directly.',
    needs: [
      ['Local and reachable', 'Our warehouse is in Decatur, AL, and you talk to the people who run it.'],
      ['Jobsite delivery', 'Delivery options for bulk and recurring orders, so material shows up where your crew needs it.'],
      ['One supplier, several panels', 'Laminated particle board, birch plywood and moisture-ready grades from one place.'],
      ['Builder pricing', 'Wholesale pricing for builders ordering across multiple homes.'],
    ],
    products: ['laminated-particle-board', 'birch-plywood', 'waterproof-plywood'],
  },
  {
    slug: 'manufacturers', name: 'Manufacturers', short: 'Volume panel supply and contract pressing for your product.',
    title: 'Wholesale Panels & Contract Pressing for Manufacturers | All Wood Solution',
    h1: 'Wholesale panels & <em>contract pressing</em> for manufacturers',
    lead: 'Volume panel supply for furniture, fixture and product manufacturers, plus contract pressing of your own materials on our press in Decatur, Alabama.',
    needs: [
      ['Contract pressing', 'Bring us your materials and we will press them. Put our equipment and crew to work on your product.'],
      ['Long-term supply', 'We want to be your steady panel source, with pricing built for ongoing volume.'],
      ['Production team on call', 'Inventory and production questions go straight to Cole, our production lead.'],
      ['Delivery options', 'Freight for bulk and recurring orders.'],
    ],
    products: ['laminated-particle-board', 'laminated-plywood', 'uv-coated-plywood'],
  },
];

// ---------- helpers ----------
const productById = (id) => PRODUCTS.find((p) => p.id === id);

function layout({ title, description, path, body, schema = '' }) {
  const nav = [['/products', 'Products'], ['/#industries', 'Who we supply'], ['/about', 'About'], ['/quote', 'Contact']];
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${SITE}${path}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="All Wood Solution LLC">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${SITE}${path}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
${schema}
</head>
<body>
<header>
  <div class="wrap nav">
    <a href="/" class="logo" aria-label="All Wood Solution home">
      <svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#3a2716"/><g fill="none" stroke="#d9a35b" stroke-width="3"><rect x="12" y="16" width="40" height="8" rx="1"/><rect x="12" y="28" width="40" height="8" rx="1"/><rect x="12" y="40" width="40" height="8" rx="1"/></g></svg>
      All Wood Solution
    </a>
    <button class="menu-btn" aria-label="Open menu">☰</button>
    <ul id="menu">
      ${nav.map(([href, label]) => `<li><a href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}
    </ul>
    <a href="/quote" class="btn btn-primary">Request a quote</a>
  </div>
</header>
<main>
${body}
</main>
<footer>
  <div class="wrap">
    <div class="foot">
      <div>
        <strong>All Wood Solution LLC</strong><br>
        Laminated panels &amp; plywood · contract pressing · wholesale supply<br>Warehouse in Decatur, Alabama<br><br>
        <a href="tel:${PHONE_TEL}">${PHONE}</a><br><a href="mailto:${EMAIL}">${EMAIL}</a>
      </div>
      <div><h4>Products</h4><ul>${PRODUCTS.map((p) => `<li><a href="/products#${p.id}">${p.name}</a></li>`).join('')}</ul></div>
      <div><h4>Who we supply</h4><ul>${INDUSTRIES.map((i) => `<li><a href="/${i.slug}">${i.name}</a></li>`).join('')}</ul></div>
      <div><h4>Company</h4><ul><li><a href="/about">About us</a></li><li><a href="/about#services">Contract pressing</a></li><li><a href="/quote">Request a quote</a></li><li><a href="/quote#team">Contact the team</a></li></ul></div>
    </div>
    <div class="legal">© <span id="yr"></span> All Wood Solution LLC. All rights reserved.</div>
  </div>
</footer>
<script src="/site.js" defer></script>
</body>
</html>`;
}

function pageHero({ eyebrow, h1, lead, crumb }) {
  return `<section class="page-hero" style="padding:0"><div class="wrap">
  ${crumb ? `<div class="crumb"><a href="/">Home</a> / ${crumb}</div>` : ''}
  <span class="eyebrow">${eyebrow}</span>
  <h1>${h1}</h1>
  <p class="lead">${lead}</p>
  <div class="actions"><a href="/quote" class="btn btn-primary">Request a quote →</a><a href="tel:${PHONE_TEL}" class="btn btn-ghost">Call ${PHONE}</a></div>
</div></section>`;
}

function productCard(p, { full = false } = {}) {
  const specs = p.specs
    ? `<table class="spec">${p.specs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table>`
    : `<p class="muted" style="font-size:.95rem"><em>Sizes and specs coming soon. Call for current availability.</em></p>`;
  return `<article class="card" id="${p.id}">
  <div class="swatch ${p.swatch}"></div>
  <span class="badge${p.soon ? ' soon' : ''}">${p.soon ? 'Specs coming soon' : 'Available'}</span>
  <h3>${p.name}</h3>
  <p>${p.blurb}</p>
  ${full ? specs + `<p style="font-size:.95rem"><strong>Good for:</strong> ${p.uses}</p>` : ''}
  <a class="more" href="${full ? '/quote?product=' + encodeURIComponent(p.name) : '/products#' + p.id}">${full ? 'Request pricing →' : 'View specs →'}</a>
</article>`;
}

function ctaBand(text = 'Tell us what you are building and we will quote it.') {
  return `<div class="cta-band"><div class="wrap"><div><h2>Ready for wholesale pricing?</h2><p>${text}</p></div><a href="/quote" class="btn btn-primary">Request a quote →</a></div></div>`;
}

const industryTiles = () => INDUSTRIES.map((i) => `<a class="tile" href="/${i.slug}"><h3>${i.name}</h3><p>${i.short}</p><span class="go">Learn more →</span></a>`).join('');

const steps = `<ol class="steps">
  <li><h3>Tell us the job</h3><p>Products, quantities and timeline, by form, phone or email.</p></li>
  <li><h3>Get your quote</h3><p>Bobby and Ashley send pricing and delivery options.</p></li>
  <li><h3>We produce</h3><p>Cole's team pulls inventory or runs your panels on our press.</p></li>
  <li><h3>Pickup or delivery</h3><p>From our Decatur warehouse or delivered to you.</p></li>
</ol>`;

// ---------- pages ----------
function home() {
  const schema = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'All Wood Solution LLC',
    description: 'Manufacturer and wholesale supplier of laminated panels and plywood, offering contract pressing and delivery.',
    url: SITE + '/', telephone: '+1-256-303-4319', email: EMAIL,
    address: { '@type': 'PostalAddress', addressLocality: 'Decatur', addressRegion: 'AL', addressCountry: 'US' },
  })}</script>`;
  const body = `
<section class="hero" style="padding:0"><div class="wrap">
  <div>
    <span class="eyebrow">Panel manufacturer · Decatur, Alabama</span>
    <h1>Precision panels, <em>pressed</em> for the people who build.</h1>
    <p class="lead">All Wood Solution LLC supplies laminated particle board, birch plywood and pressed panels to cabinet shops, RV and camper builders, home builders and manufacturers. Wholesale pricing, contract pressing and delivery from our Decatur warehouse.</p>
    <div class="actions"><a href="/quote" class="btn btn-primary">Get wholesale pricing →</a><a href="tel:${PHONE_TEL}" class="btn btn-ghost">Call ${PHONE}</a></div>
  </div>
  <div class="hero-art" aria-hidden="true"><div class="stack">
    <div class="panel p1"></div><div class="panel p2"></div><div class="panel p3"></div>
    <div class="edge"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
    <div class="panel p4"></div><div class="panel p5"></div>
  </div></div>
</div></section>
<div class="strip"><div class="wrap"><ul>
  <li>3/4″ laminated particle board</li><li>5.2 mm birch plywood</li><li>Laminated &amp; UV-coated plywood</li><li>Contract pressing</li><li>Wholesale &amp; bulk orders</li><li>Delivery options</li>
</ul></div></div>
<section><div class="wrap">
  <div class="section-head"><span class="eyebrow">Products</span><h2>Panels made to work as hard as your shop does</h2>
  <p>Full 4′ × 8′ sheets, consistent order after order, whether you need a few sheets or truckloads for a production run.</p></div>
  <div class="grid">${PRODUCTS.slice(0, 3).map((p) => productCard(p)).join('')}</div>
  <p style="margin-top:28px"><a href="/products" class="btn btn-outline">See all products &amp; specs →</a></p>
</div></section>
<section class="alt" id="services"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Services</span><h2>More than a lumber yard</h2><p>Our press runs at our Decatur warehouse, which means we can make what you need, or press what you already have.</p></div>
  <div class="svc">
    <div class="item"><span class="num">01</span><h3>Wholesale supply</h3><p>Wholesale pricing for businesses buying in volume. Set up a standing supply relationship so you are never waiting on panels.</p></div>
    <div class="item"><span class="num">02</span><h3>Contract pressing</h3><p>Bring us your own materials and we will press them for you. Put our equipment and crew to work on your product.</p></div>
    <div class="item"><span class="num">03</span><h3>Delivery</h3><p>Delivery options for bulk and recurring orders, so material shows up where your crew needs it.</p></div>
  </div>
</div></section>
<section id="industries"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Who we supply</span><h2>Built for production buyers</h2><p>We are set up for businesses that order often and in volume, and we want to be your long-term panel supplier.</p></div>
  <div class="ind">${industryTiles()}</div>
</div></section>
<section class="dark"><div class="wrap two-col">
  <div class="section-head" style="margin:0"><span class="eyebrow">Why All Wood Solution</span><h2>A local manufacturer you can actually call</h2>
  <p>When you buy from us, you are dealing with the people who run the press, not a call center. Questions about pricing, stock or a custom run go straight to our team.</p>
  <a href="/about" class="btn btn-primary" style="margin-top:12px">About us →</a></div>
  <ul class="checks">
    <li><span class="tick">✓</span><div><strong>Pressed in-house</strong><span class="d">Our own press in Decatur, AL gives us control over quality and turnaround.</span></div></li>
    <li><span class="tick">✓</span><div><strong>Wholesale pricing</strong><span class="d">Volume pricing for businesses that need steady supply.</span></div></li>
    <li><span class="tick">✓</span><div><strong>Custom &amp; contract work</strong><span class="d">Specific faces and sizes, or we press your materials.</span></div></li>
    <li><span class="tick">✓</span><div><strong>Real people, direct lines</strong><span class="d">Pricing, office and production each have a direct contact.</span></div></li>
  </ul>
</div></section>
<section class="alt"><div class="wrap">
  <div class="section-head"><span class="eyebrow">How ordering works</span><h2>From request to delivery</h2></div>
  ${steps}
</div></section>
${ctaBand()}`;
  return layout({ title: 'All Wood Solution LLC | Laminated Panels & Plywood Manufacturer | Decatur, AL', description: 'Laminated particle board, birch plywood, contract pressing and wholesale panel supply from Decatur, Alabama, for cabinet shops, RV builders, home builders and manufacturers.', path: '/', body, schema });
}

function products() {
  const body = pageHero({ eyebrow: 'Products', crumb: 'Products', h1: 'Panels &amp; <em>plywood</em>', lead: 'Full 4′ × 8′ sheets for production shops and builders. Pricing depends on quantity and delivery, so every product links to a quick quote request.' }) + `
<section><div class="wrap">
  <div class="section-head"><span class="eyebrow">In stock</span><h2>Available now</h2></div>
  <div class="grid-2">${PRODUCTS.filter((p) => !p.soon).map((p) => productCard(p, { full: true })).join('')}</div>
</div></section>
<section class="alt"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Pressed in Decatur</span><h2>More from our press</h2><p>Full specs for these lines are on the way. Call or request a quote for current sizes and availability.</p></div>
  <div class="grid">${PRODUCTS.filter((p) => p.soon).map((p) => productCard(p, { full: true })).join('')}</div>
</div></section>
<section><div class="wrap two-col light">
  <div class="section-head" style="margin:0"><span class="eyebrow">Need something specific?</span><h2>Custom runs &amp; contract pressing</h2><p>If you need a particular face, size or core, or want your own materials pressed, tell us what you are building.</p><a href="/quote?product=Contract%20pressing" class="btn btn-outline" style="margin-top:8px">Ask about contract pressing →</a></div>
  <ul class="checks"><li><span class="tick">✓</span><div><strong>Wholesale pricing</strong><span class="d">Volume pricing for ongoing orders.</span></div></li><li><span class="tick">✓</span><div><strong>Delivery options</strong><span class="d">For bulk and recurring orders.</span></div></li><li><span class="tick">✓</span><div><strong>Direct line to production</strong><span class="d">Inventory questions go straight to our production lead.</span></div></li></ul>
</div></section>
${ctaBand()}`;
  return layout({ title: 'Products | Laminated Particle Board & Birch Plywood | All Wood Solution LLC', description: '3/4″ B-grade laminated particle board and 5.2 mm birch plywood in 4′ × 8′ sheets, plus laminated, UV-coated and waterproof plywood. Wholesale pricing from Decatur, AL.', path: '/products', body });
}

function about() {
  const body = pageHero({ eyebrow: 'About us', crumb: 'About', h1: 'A Decatur panel shop with its <em>own press</em>', lead: 'All Wood Solution LLC is a North Alabama panel manufacturer and wholesale supplier. We press panels in our own warehouse in Decatur and sell direct to the businesses that build with them.' }) + `
<section><div class="wrap two-col light">
  <div class="section-head" style="margin:0"><span class="eyebrow">What we do</span><h2>Make it, press it, deliver it</h2>
  <p>We supply laminated particle board, birch plywood and pressed panels to cabinet shops, RV and camper builders, home builders and manufacturers. Because the press is ours, we can run custom work and press customers' own materials, not just resell what is on the truck.</p>
  <p>Our goal is simple: be the steady, local panel supplier our customers can count on for the long haul.</p></div>
  <ul class="checks">
    <li><span class="tick">✓</span><div><strong>Warehouse &amp; press in Decatur, AL</strong><span class="d">Production happens here, close to our customers in North Alabama.</span></div></li>
    <li><span class="tick">✓</span><div><strong>Wholesale first</strong><span class="d">Pricing and service built around businesses that order in volume.</span></div></li>
    <li><span class="tick">✓</span><div><strong>Contract pressing</strong><span class="d">Your materials, our equipment and crew.</span></div></li>
    <li><span class="tick">✓</span><div><strong>Delivery options</strong><span class="d">For bulk and recurring orders.</span></div></li>
  </ul>
</div></section>
<section class="alt" id="services"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Services</span><h2>How we can work with you</h2></div>
  <div class="svc">
    <div class="item"><span class="num">01</span><h3>Wholesale supply</h3><p>Standing supply relationships with volume pricing for production buyers.</p></div>
    <div class="item"><span class="num">02</span><h3>Contract pressing</h3><p>We press your laminates or materials onto panels on our press.</p></div>
    <div class="item"><span class="num">03</span><h3>Delivery</h3><p>Pickup at our Decatur warehouse or delivery for bulk and recurring orders.</p></div>
  </div>
</div></section>
<section id="team"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Our team</span><h2>The people behind the press</h2><p>Every question goes to a real person. Pick whoever fits.</p></div>
  ${teamCards()}
</div></section>
<section class="alt"><div class="wrap">
  <div class="section-head"><span class="eyebrow">How ordering works</span><h2>From request to delivery</h2></div>
  ${steps}
</div></section>
${ctaBand()}`;
  return layout({ title: 'About All Wood Solution LLC | Panel Manufacturer in Decatur, Alabama', description: 'All Wood Solution LLC presses and supplies laminated panels and plywood from its own warehouse in Decatur, AL. Wholesale supply, contract pressing and delivery.', path: '/about', body });
}

function teamCards() {
  return `<div class="team">${TEAM.map((t) => `<div class="person"><div class="avatar">${t.initials}</div><h3>${t.name}</h3><span class="role">${t.role.replace('&', '&amp;')}</span><a href="tel:${t.tel}">${t.phone}</a><a href="mailto:${t.email}">${t.email}</a></div>`).join('')}</div>`;
}

function quote() {
  const options = [...PRODUCTS.map((p) => p.name), 'Contract pressing', 'Wholesale supply account', 'Something else'];
  const body = pageHero({ eyebrow: 'Request a quote', crumb: 'Request a quote', h1: 'Tell us what you <em>need</em>', lead: 'Send your products, quantities and timeline. Bobby and Ashley will get back to you with pricing and delivery options.' }) + `
<section class="alt"><div class="wrap quote-grid">
  <div>
    <span class="eyebrow">Prefer to talk?</span>
    <h2>Call or email us</h2>
    <p class="muted">Pricing and wholesale accounts go to Bobby. Quotes and orders go to Ashley.</p>
    <ul class="contact-list">
      <li>📞 <a href="tel:${PHONE_TEL}">${PHONE}</a></li>
      <li>✉️ <a href="mailto:${EMAIL}">${EMAIL}</a></li>
      <li>📍 Warehouse in Decatur, Alabama</li>
    </ul>
  </div>
  <form id="quoteForm" novalidate>
    <label>Name<input name="name" required autocomplete="name"></label>
    <label>Company<input name="company" autocomplete="organization"></label>
    <label>Phone<input name="phone" type="tel" autocomplete="tel"></label>
    <label>Email<input name="email" type="email" required autocomplete="email"></label>
    <label>I'm interested in<select name="interest">${options.map((o) => `<option>${o}</option>`).join('')}</select></label>
    <label>Order size<select name="size"><option>A few sheets</option><option>Pallet / bundle</option><option>Truckload</option><option>Recurring / ongoing supply</option></select></label>
    <label class="full">Details<textarea name="details" placeholder="Sizes, thickness, faces, quantities, delivery location, timeline…"></textarea></label>
    <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
    <div id="formStatus" class="form-status" role="status"></div>
    <div class="full"><button class="btn btn-primary" type="submit">Send quote request →</button></div>
  </form>
</div></section>
<section id="team"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Contact</span><h2>Talk to the right person</h2></div>
  ${teamCards()}
</div></section>`;
  return layout({ title: 'Request a Quote | All Wood Solution LLC | Decatur, AL', description: 'Request wholesale pricing on laminated particle board, birch plywood and contract pressing from All Wood Solution LLC in Decatur, Alabama.', path: '/quote', body });
}

function industryPage(i) {
  const body = pageHero({ eyebrow: 'Who we supply', crumb: i.name, h1: i.h1, lead: i.lead }) + `
<section><div class="wrap">
  <div class="section-head"><span class="eyebrow">Why buyers choose us</span><h2>What we bring to ${i.name.toLowerCase().replace('rv ', 'RV ')}</h2></div>
  <ul class="checks light grid-2">${i.needs.map(([t, d]) => `<li><span class="tick">✓</span><div><strong>${t}</strong><span class="d">${d}</span></div></li>`).join('')}</ul>
</div></section>
<section class="alt"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Recommended</span><h2>Products for ${i.name.toLowerCase().replace('rv ', 'RV ')}</h2></div>
  <div class="grid">${i.products.map((id) => productCard(productById(id))).join('')}</div>
</div></section>
<section><div class="wrap">
  <div class="section-head"><span class="eyebrow">How ordering works</span><h2>From request to delivery</h2></div>
  ${steps}
</div></section>
${ctaBand('Tell us your volume and timeline and we will put together wholesale pricing.')}`;
  return layout({ title: i.title, description: i.lead.replace(/<[^>]+>/g, ''), path: '/' + i.slug, body });
}

const PAGES = { '/': home, '/products': products, '/about': about, '/quote': quote };
for (const i of INDUSTRIES) PAGES['/' + i.slug] = () => industryPage(i);

function sitemap() {
  const urls = Object.keys(PAGES).map((p) => `<url><loc>${SITE}${p === '/' ? '/' : p}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}

// ---------- quote requests ----------
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json' } });

async function saveQuote(request, env) {
  let data;
  try { data = await request.json(); } catch { return json({ error: 'Invalid request.' }, 400); }
  if (data.website) return json({ ok: true }); // spam trap
  const clean = (k) => String(data[k] || '').trim().slice(0, 2000);
  const q = {
    name: clean('name'), company: clean('company'), phone: clean('phone'), email: clean('email'),
    interest: clean('interest'), size: clean('size'), details: clean('details'), page: clean('page'),
    receivedAt: new Date().toISOString(),
  };
  if (!q.name) return json({ error: 'Please add your name.' }, 400);
  const hasEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(q.email);
  const hasPhone = q.phone.replace(/\D/g, '').length >= 10;
  if (!hasEmail && !hasPhone) return json({ error: 'Please add an email or phone number so we can reach you.' }, 400);
  if (!env.QUOTES) return json({ error: 'The quote form is not set up yet.' }, 500);
  await env.QUOTES.put('quote:' + q.receivedAt + ':' + crypto.randomUUID().slice(0, 8), JSON.stringify(q));
  // Email notifications to Bobby & Ashley get added here once the email domain is connected.
  return json({ ok: true });
}

// GET /api/quotes?key=ADMIN_KEY lists saved requests (only works after an ADMIN_KEY secret is set).
async function listQuotes(url, env) {
  if (!env.ADMIN_KEY || url.searchParams.get('key') !== env.ADMIN_KEY) return json({ error: 'Not found' }, 404);
  const list = await env.QUOTES.list({ prefix: 'quote:' });
  const items = await Promise.all(list.keys.slice(-100).reverse().map(async (k) => JSON.parse(await env.QUOTES.get(k.name))));
  return json(items);
}

const htmlResponse = (html, status = 200) => new Response(html, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let path = url.pathname.replace(/\/+$/, '') || '/';
    if (path === '/index.html') return Response.redirect(url.origin + '/', 301);
    if (path.endsWith('.html') && PAGES[path.slice(0, -5)]) return Response.redirect(url.origin + path.slice(0, -5), 301);

    if (path === '/api/quote') {
      if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
      return saveQuote(request, env);
    }
    if (path === '/api/quotes') return listQuotes(url, env);

    if (request.method === 'GET' || request.method === 'HEAD') {
      if (path === '/sitemap.xml') return sitemap();
      if (PAGES[path]) return htmlResponse(PAGES[path]());
    }
    return env.ASSETS.fetch(request);
  },
};
