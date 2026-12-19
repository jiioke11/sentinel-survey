// The landing page (Ed's design). Loaded before app.js.
function showLanding() {
  document.getElementById("survey-css").disabled = true;    // switch the survey styles off...
  document.getElementById("landing-css").disabled = false;  // ...and the landing styles on
  document.documentElement.classList.add("js");             // lets the scroll-reveal animation start hidden

  app.innerHTML = `
<div id="top">
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs><mask id="gm" maskUnits="userSpaceOnUse" x="-100" y="-100" width="200" height="200"><rect x="-100" y="-100" width="200" height="200" fill="#fff"/><rect x="-6.5" y="-40" width="13" height="80" fill="#000"/><rect x="-13" y="-21" width="26" height="42" fill="#000"/></mask></defs>
<symbol id="mark" viewBox="-70 -40 140 80"><g mask="url(#gm)"><path d="M 30 -30 A 30 30 0 1 0 0 0 A 30 30 0 1 1 -30 30" transform="rotate(-90)" fill="none" stroke="currentColor" stroke-width="20"/></g><rect x="-2.5" y="-40" width="5" height="80" fill="var(--acc)"/><rect x="-9" y="-17" width="18" height="34" fill="var(--acc)"/></symbol>
<symbol id="word" viewBox="0 0 354 60"><g fill="currentColor"><path d="M 30 18 A 12 12 0 1 0 18 30 A 12 12 0 1 1 6 42" fill="none" stroke="currentColor" stroke-width="12"/><path transform="translate(46 0)" d="M 36 6 H 6 V 54 H 36 M 6 30 H 30" fill="none" stroke="currentColor" stroke-width="12"/><path transform="translate(92 0)" d="M0 60V0H14L32 36V0H44V60H30L12 24V60Z"/><path transform="translate(146 0)" d="M0 0H40V12H26V60H14V12H0Z"/><g transform="translate(196 0)" fill="var(--acc)"><rect x="4" y="0" width="4" height="60"/><rect x="0" y="14" width="12" height="32"/></g><path transform="translate(218 0)" d="M0 60V0H14L32 36V0H44V60H30L12 24V60Z"/><path transform="translate(272 0)" d="M 36 6 H 6 V 54 H 36 M 6 30 H 30" fill="none" stroke="currentColor" stroke-width="12"/><path transform="translate(318 0)" d="M0 0H12V48H36V60H0Z"/></g></symbol>
</svg>

<div class="strip"><b>We don&rsquo;t give financial advice.</b> We just explain what the finance means.</div>

<div class="panel"><div class="in">
<nav>
<a class="mk" href="#top" aria-label="Sentinel home"><svg class="m" aria-hidden="true" style="color:#fff"><use href="#mark"/></svg></a>
<a class="wd" href="#top" aria-label="Sentinel"><svg class="w" aria-hidden="true" style="color:#fff"><use href="#word"/></svg></a>
<div class="nr"><a class="btn s" href="#top" data-start>Take the survey</a></div>
</nav>
<main>
<div class="hero">
<h1>Stock news, in <em>plain English.</em></h1>
<p class="sub">Sentinel reads the market news and tells you what it could mean for the stocks you own. No big words.</p>
<div class="cta"><a class="btn g" href="#how">See how it works</a></div>
</div>
<div class="stage">
<div class="note"><i><svg width="24" height="14" aria-hidden="true"><use href="#mark"/></svg></i><div><b>SENTINEL &middot; NOW</b>Dangote Cement, explained</div></div>
<div class="c a"><div class="top"><span class="src">Nairametrics</span><span class="r">A real headline</span></div><p class="hl">Dangote Cement doubles pre-tax profit to N1.53 trillion in 2025, proposes N45 dividend</p><div class="tags"><i>Dangote Cement</i><i>Dividend</i></div></div>
<div class="arrow" aria-hidden="true">&rarr;</div>
<div class="c b"><div class="top"><span class="lg"><svg class="m" aria-hidden="true"><use href="#mark"/></svg><svg class="w" aria-hidden="true"><use href="#word"/></svg>explains it</span></div>
<h3>What happened</h3><p>Dangote Cement made about twice as much profit (before tax) as last year. It also proposes to pay shareholders N45 for every share they own.</p>
<h3>What it could mean</h3><p>A dividend is a payment to people who own shares. If it is approved, owners of Dangote Cement would receive N45 for each share they hold.</p>
<small>Explains the news. Not financial advice.</small></div>
</div>
</main>
</div></div>

<section class="deep"><div class="sec">
<span class="lab">The problem</span>
<h2>Ever read a stock headline and thought, <em>&ldquo;okay, but what does this mean for me?&rdquo;</em></h2>
<p>Most market news is written for people who already know the jargon. If you have to read a headline three times and Google half of it, that&rsquo;s not your fault. The writing is the problem.</p>
</div></section>

<section class="sec" id="how">
<span class="lab">How it works</span>
<h2>Three simple steps. <em>No experience needed.</em></h2>
<div class="grid">
<div class="f"><div class="ui"><p class="t">Your stocks</p><span class="chip on">Dangote Cement</span><span class="chip on">MTN Nigeria</span><span class="chip">Zenith Bank</span><span class="chip">GTCO</span><span class="chip">Seplat</span></div><div class="n">01</div><h3>Tell us which stocks you own</h3><p>Just the names. Never how much you own.</p></div>
<div class="f"><div class="ui"><p class="t">Sentinel is watching</p><div class="row">Dangote Cement <em>1 new</em></div><div class="row q2">MTN Nigeria <span>Nothing new</span></div></div><div class="n">02</div><h3>We read the news for you</h3><p>Sentinel checks Nigerian market news so you don&rsquo;t have to chase it.</p></div>
<div class="f"><div class="ui"><p class="t">What happened</p><p class="x">Dangote Cement made about twice as much profit as last year.</p><p class="t">What it could mean</p><p class="x">A dividend is a payment to people who own shares.</p></div><div class="n">03</div><h3>You get it in plain English</h3><p>What happened, and what it could mean for you.</p></div>
</div>
</section>

<section class="sec" style="padding-top:0">
<span class="lab">Where we are</span>
<h2>We haven&rsquo;t built it yet. <em>So we&rsquo;re asking you first.</em></h2>
<div class="steps"><span class="st">Idea</span><span class="st now">Asking you &middot; now</span><span class="st">Build</span></div>
<p>Before we spend months building Sentinel, we want to know if it&rsquo;s worth it. If you invest in Nigerian stocks, your answers really matter. It takes about 2 minutes.</p>
<p style="margin-top:34px"><a class="btn" href="#top" data-start>Take the 2-minute survey</a></p>
</section>

<footer>
<svg class="big" viewBox="0 0 354 60" role="img" aria-label="Sentinel"><use href="#word"/></svg>
<p>Sentinel gives information, not investment advice. We don&rsquo;t collect names, emails or phone numbers.</p>
</footer>
</div>
  `;

  // Every element marked data-start begins the survey
  const startButtons = document.querySelectorAll("[data-start]");
  for (let i = 0; i < startButtons.length; i++) {
    startButtons[i].addEventListener("click", startSurvey);
  }

  // Ripple effect when a button is pressed
  const btns = document.querySelectorAll(".btn");
  for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener("pointerdown", function (e) {
      const b = e.currentTarget;
      const r = b.getBoundingClientRect();
      const s = document.createElement("span");
      s.className = "rip";
      s.style.left = (e.clientX - r.left) + "px";
      s.style.top = (e.clientY - r.top) + "px";
      b.appendChild(s);
      setTimeout(function () { s.remove(); }, 700);
    });
  }

  // The stock chips in step 1 switch on and off when tapped
  const chips = document.querySelectorAll(".chip");
  for (let i = 0; i < chips.length; i++) {
    chips[i].addEventListener("click", function (e) { e.currentTarget.classList.toggle("on"); });
  }

  // Sections fade up as they scroll into view
  const items = document.querySelectorAll(".sec .lab,.sec h2,.sec>p,.steps,.f,footer p,.big");
  for (let i = 0; i < items.length; i++) {
    items[i].classList.add("rv");
    if (items[i].classList.contains("f")) {
      const pos = Array.prototype.indexOf.call(items[i].parentNode.children, items[i]);
      items[i].style.transitionDelay = (pos * 130) + "ms";
    }
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      for (let i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("in");
          io.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.15 });
    for (let i = 0; i < items.length; i++) { io.observe(items[i]); }
  } else {
    for (let i = 0; i < items.length; i++) { items[i].classList.add("in"); }
  }
}
