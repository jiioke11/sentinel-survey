const app = document.getElementById("app");

function showLandingOld() {
  app.innerHTML = `
    <!-- Top bar: logo and name -->
    <header class="nav">
    <a class="brand" href="#top" aria-label="Sentinel home">
    ${wordmark()}
    </a>
    </header>

    <div class="wrap" id="top">

      <!-- Hero: what it is, with a live example beside it -->
      <section class="hero">
        <div>
          <p class="badge reveal" style="--d:0s">An idea we want to build</p>
          <h1 class="hero-name reveal" style="--d:0.15s">${wordmark()}</h1>
          <p class="tagline reveal" style="--d:0.3s">Stock news, explained for the stocks you hold.</p>
          <p>Sentinel would watch the market news and tell you, in plain English, what it could mean for the stocks you own. No jargon, and no need to be an expert.</p>
          <a class="text-link" href="#how">See how it would work</a>
        </div>

       <aside class="demo reveal" style="--d:0.45s" aria-label="Example of what Sentinel would do">
          <p class="demo-label">A real headline, from Nairametrics</p>
          <p class="headline">Dangote Cement doubles <span class="jargon">pre-tax profit</span> to N1.53 trillion in 2025, proposes N45 <span class="jargon">dividend</span></p>
          <button class="btn btn-small" id="explain-btn" aria-expanded="false" aria-controls="explain-box">Explain it for my stocks</button>
          <div class="explain" id="explain-box" hidden>
          <p><strong>In plain English:</strong> Dangote Cement earned about double what it did in 2024. The N1.53 trillion is before tax. After tax, it kept N1.01 trillion.</p>
          <p><strong>For the stocks you hold:</strong>if you hold DANGCEM, the company proposes to pay N45 for every share.</p>
          <p><strong>Words in this story:</strong><em>Pre-tax profit</em> is profit before the tax bill. A <em>dividend</em> is cash paid out per share.</p>
            <p class="small">The explanation is an example of how Sentinel would write. It never tells you what to buy, sell or hold.</p>
          </div>
        </aside>
      </section>

      <!-- The problem, in your words -->
      <section class="section problem">
        <h2>Ever read a stock headline and wondered, &ldquo;okay, but what does this mean for what I own?&rdquo;</h2>
        <p>Market news is usually written for people who already speak the language. If it takes you three tries and a search to get through one headline, the problem is the writing, not you.</p>
      </section>

      <!-- How it would work -->
      <section class="section" id="how">
        <h2>How it would work</h2>
        <ol class="steps">
          <li class="step">
            <span class="step-num">1</span>
            <h3>Tell it what you hold</h3>
            <p>Just the names of your stocks, once. Never amounts.</p>
          </li>
          <li class="step">
            <span class="step-num">2</span>
            <h3>It watches the news</h3>
            <p>Sentinel reads Nigerian market news for you, so you don't have to chase it.</p>
          </li>
          <li class="step">
            <span class="step-num">3</span>
            <h3>You get it in plain English</h3>
            <p>What happened, and why it could matter for the stocks you own.</p>
          </li>
        </ol>
      </section>

      <!-- Honest status and the ask -->
      <section class="ask">
        <h2>We haven't built it yet. That's why we're asking.</h2>
        <p>Before we spend months on Sentinel, we want to hear from young Nigerian investors: is this worth building? Your answers decide, and it takes about two minutes.</p>
        <button class="btn" data-start>Help shape it</button>
      </section>

      <footer class="site-footer">
        <p>Sentinel gives information, not investment advice. We don't collect names, emails or phone numbers.</p>
      </footer>
    </div>
  `;

  // Every button marked data-start begins the survey
  const startButtons = document.querySelectorAll("[data-start]");
  for (let i = 0; i < startButtons.length; i++) {
    startButtons[i].addEventListener("click", startSurvey);
  }

  // The example: show or hide the plain-English explanation
  const explainBtn = document.getElementById("explain-btn");
  const explainBox = document.getElementById("explain-box");
  explainBtn.addEventListener("click", function () {
    const isOpen = explainBtn.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      explainBox.hidden = true;
      explainBtn.setAttribute("aria-expanded", "false");
      explainBtn.textContent = "Explain it for my stocks";
    } else {
      explainBox.hidden = false;
      explainBtn.setAttribute("aria-expanded", "true");
      explainBtn.textContent = "Hide explanation";
    }
  });
}

// The candle drawing, shared by both brand pieces. width/height are the fallback size.
const CANDLE_SVG = `<svg class="candle" viewBox="0 0 10 20" width="10" height="20" aria-hidden="true"><path d="M5 0v3M5 17v3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/><rect x="2" y="3" width="6" height="14" rx="1" fill="currentColor"/></svg>`;

// Landing page: SENT + candle (as the I) + NEL
function wordmark() {
  return `<span class="wordmark" role="img" aria-label="Sentinel">SENT${CANDLE_SVG}NEL</span>`;
}

// Form and thank-you pages: candle mark on the left, then the name
function brandBar() {
  return `<span class="brandbar" role="img" aria-label="Sentinel">${CANDLE_SVG}<span>SENTINEL</span></span>`;
}

let answers = {};       // collects every answer, keyed by question id
let history = [];       // the questions already visited, in order; Back retraces this
let currentIndex = 0;   // which question we're on
let lastPercent = 0;    // the progress bar's previous width, so it can slide from there
let responseId = "";   // a random ID for this respondent, used to link their follow-up answers to their main answers

function isShown(q) {                                  // should this question appear, given the answers so far?
    if (answers.age_range === "under_18") {                  // an under-18 respondent...
    return q.id === "age_range" || q.id === "minor_problems"; // ...sees only these two questions
  }
  if (!q.onlyIf) return true;                          // no rule means always shown
  const given = answers[q.onlyIf.id];                  // the answer to the question it depends on
  if (given === undefined) return q.onlyIf.equals === "yes"; // not answered yet: assume the common "yes" path, so the bar has a sensible total
  return given === q.onlyIf.equals;                    // otherwise shown only when the answer matches the rule
}

function findNext(fromIndex) {                         // find the next question to show after this one
  for (let i = fromIndex + 1; i < QUESTIONS.length; i++) { // look at each later question in order
    if (isShown(QUESTIONS[i])) return i;               // the first one allowed to appear wins
  }
  return -1;                                           // -1 means there are none left
}

function progressPercent() {                           // how far along are we, as a number from 0 to 100
  let total = 0;                                       // how many questions will be shown in all
  let position = 0;                                    // how many of them are done, counting the current one
  for (let i = 0; i < QUESTIONS.length; i++) {         // go through every question
    if (isShown(QUESTIONS[i])) {                       // only count the ones that appear
      total = total + 1;                               // one more in the total
      if (i <= currentIndex) position = position + 1;  // and one more done if we've reached it
    }
  }
  return { position: position, total: total, percent: Math.round((position / total) * 100) };         // a fraction turned into a rounded percentage
}

function startSurvey() {                           // runs when someone clicks "Help shape it"
  document.getElementById("landing-css").disabled = true;    // landing styles off
  document.getElementById("survey-css").disabled = false;    // survey styles on
  answers = {};                                        // start clean
  history = [];
  currentIndex = 0;
  lastPercent = 0;
  showQuestion();
  followup = {};
  responseId = crypto.randomUUID();   // the browser invents a unique ID; no name or email involved
}

function drawScreen(innerHtml) {                       // the frame every question sits in: header, bar, card
  let backHtml = "";                                   // the Back button starts as nothing
  if (history.length > 0) {                            // only offer Back after the first question
   backHtml = `<button class="back" id="back-btn"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>Back</button>`;
  }
  const progress = progressPercent();   // the three numbers
  const percent = progress.percent;     // the bar width                   // where the bar should end up
  app.innerHTML = `
    <div class="wrap">
      <header class="survey-top"><div class="brand">${brandBar()}</div></header>
            <p class="progress-label">Question ${progress.position} of ${progress.total}</p>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><div class="progress-fill" style="width:${lastPercent}%"></div></div>
      <section class="screen">
        ${backHtml}
        ${innerHtml}
      </section>
    </div>
  `;                                                   // draw it, with the bar starting at its old width
  const fill = app.querySelector(".progress-fill");    // find the bar's coloured part
  fill.offsetWidth;                                    // reading this makes the browser apply the old width first, so the next line animates
  fill.style.width = percent + "%";                    // set the new width; the CSS transition slides it
  lastPercent = percent;                               // remember it for next time
  if (history.length > 0) {                            // if a Back button exists...
    document.getElementById("back-btn").addEventListener("click", goBack); // ...wire it up
  }
}

function showQuestion() {                              // draw the current question
  const q = QUESTIONS[currentIndex];

    if (q.type === "scale") { showScale(q); return; }   // 1-to-5 questions get their own screen builder, then stop here
    if (q.type === "multi") { showMulti(q); return; }   // pick-many questions
    if (q.type === "text") { showText(q); return; }     // free-typing questions

  let optionsHtml = "";                                // build the answer buttons as text
  for (let i = 0; i < q.options.length; i++) {
    optionsHtml += `<button class="choice" data-value="${q.options[i].value}">${q.options[i].label}</button>`;
  }
  drawScreen(`<h2>${q.text}</h2><div class="choices">${optionsHtml}</div>`); // put the question inside the frame

  const buttons = app.querySelectorAll(".choice");     // wire up the answer buttons
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", onChoiceClick);
  }
}

function onChoiceClick(event) {                        // an answer was clicked
  const q = QUESTIONS[currentIndex];
  const value = event.currentTarget.dataset.value;     // the code on the clicked button
  answers[q.id] = value;                               // save the answer

  console.log(answers);                                // still handy for checking
  advance();                                           // otherwise, move on
}

function advance() {                                   // go to the next question that applies
  history.push(currentIndex);                          // remember where we were, for Back
  const next = findNext(currentIndex);                 // work out the next one
  if (next === -1) {                                   // none left: we're finished
        sendRow("survey_responses", buildRow());    // save the main answers   
    if (answers.age_range === "under_18") {                // under-18s finish here, with no big question
      showThanks("Thank you so much!!!", "Your answers help us decide whether Sentinel is worth building.");
    } else {
      showBigThanks();                                     // adults go on to the big question pages
    }
    return;
  }
  currentIndex = next;
  showQuestion();
}

function goBack() {                                    // the Back button
  currentIndex = history.pop();                        // take the last visited question off the list and return to it
  showQuestion();
}

function showThanks(title, text) {                     // the final screen
    app.innerHTML = `<div class="wrap"><header class="survey-top"><div class="brand">${brandBar()}</div></header><section class="screen thanks"><h2>${title}</h2><p>${text}</p></section></div>`;
}

let followup = {};                             // will hold would_use and feature_ideas

function drawPlain(innerHtml) {                // a simple frame: logo header and card, with no progress bar or Back
  app.innerHTML = `
    <div class="wrap">
     <header class="survey-top"><div class="brand">${brandBar()}</div></header>
      <section class="screen">${innerHtml}</section>
    </div>
  `;
}

function onBigClick(event) {                   // an answer to the big question
  followup.would_use = event.currentTarget.dataset.value; // save the code
  sendRow("survey_followups", { response_id: responseId, would_use: followup.would_use }); // save the big answer straight away, so it's kept even if they skip the next page
  showFeatures();                              // then ask about features
}

function showFeatures() {                      // the open features question
  drawPlain(`
    <h2>What would you want a tool like that to do?</h2>
    <p class="hint">Think about the difficulties you've run into as an investor. This is optional.</p>
    <textarea class="text-input" id="features-input" maxlength="2000" rows="6" placeholder="Type here, or leave blank to finish"></textarea>
    <button class="btn next-btn" id="finish-btn">Finish</button>
  `);
  document.getElementById("finish-btn").addEventListener("click", onFinish);
}

function onFinish() {                          // Finish was clicked
  const typed = document.getElementById("features-input").value.trim(); // what they wrote, without edge spaces
  if (typed !== "") {
    followup.feature_ideas = typed;            // keep it only if they wrote something
    sendRow("survey_followups", { response_id: responseId, feature_ideas: typed }); // save their feature ideas
  }
  console.log(answers, followup);              // check both sets in the console
  showThanks("Thank you again!!!", "Your answers help us decide whether Sentinel is worth building.");
}

function showBigThanks() {                     // page 1: thanks and the lead-in
  drawPlain(`
    <h2 class="reveal" style="--d:0s">Thank you so much for filling the form.</h2>
    <p class="big-line reveal" style="--d:0.9s">Now, for the <strong>BIG QUESTION</strong>.</p>
    <button class="btn next-btn reveal" style="--d:1.8s" id="next-btn">Next</button>
  `);                                          // --d is a delay: each piece fades in a little later than the last
  document.getElementById("next-btn").addEventListener("click", showImagine); // Next goes to page 2
}

function showImagine() {                       // page 2: the idea, revealed line by line, then the question
  let optionsHtml = "";                        // the answer buttons as text
  for (let i = 0; i < WOULD_USE_OPTIONS.length; i++) {
    optionsHtml += `<button class="choice" data-value="${WOULD_USE_OPTIONS[i].value}">${WOULD_USE_OPTIONS[i].label}</button>`;
  }
  drawPlain(`
    <p class="big-title reveal" style="--d:0s">Imagine <strong>Sentinel</strong>.</p>
    <p class="big-line reveal" style="--d:0.8s">A tool that watches market news <strong>for the stocks you own</strong></p>
    <p class="big-line reveal" style="--d:1.6s">and <strong>explains each story in plain English</strong> for you to get a better understanding of what it means for your stocks.</p>
    <h2 class="reveal" style="--d:3.2s">How likely would you be to use it?</h2>
    <div class="choices reveal" style="--d:3.8">${optionsHtml}</div>
    <p class="hint reveal" style="--d:4.2s">This is not a promise. We genuinely want to build it, and your answer helps us decide.</p>
  `);
  const buttons = app.querySelectorAll(".choice");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", onBigClick); // a click saves the answer and goes to the features page
  }
}

function getSrc() {                                         // reads ?src=something from the page address
  const params = new URLSearchParams(window.location.search); // splits the part after "?" into named values
  let src = params.get("src");                              // the value of src, or null if absent
  if (!src) {                                               // nothing there
    src = "direct";                                         // label it "direct"
  }
  return src.slice(0, 40);                                  // cut to 40 characters, the database limit
}

function buildRow() {                                       // turns the answers into one database row
  const row = {                                             // the basics everyone has
    id: responseId,                                         // our random ID
    src: getSrc(),                                          // which link they came from
    age_range: answers.age_range                            // their age band
  };

  if (answers.age_range === "under_18") {                   // under-18s: only their one text answer is kept
    row.investing_problems = answers.minor_problems;        // left out of the row automatically if they skipped it
    return row;                                             // stop here
  }

  row.holds_stocks = answers.holds_stocks === "yes";        // turns "yes"/"no" into true/false
  if (!row.holds_stocks) {                                  // they hold no stocks
    row.not_holding_reason = answers.not_holding_reason;    // keep only their reason
    return row;
  }

  row.investing_duration = answers.investing_duration;      // the yes-branch answers, one per column
  row.news_clarity = answers.news_clarity;
  row.news_understanding = answers.news_understanding;
  row.held_off_6m = answers.held_off_6m === "yes";          // true/false again
  row.sense_making = answers.sense_making;
  row.sense_making_other = answers.sense_making_other;
  row.tools_used = answers.tools_used;
  row.reviews_fundamentals = answers.reviews_fundamentals;
  row.jargon_confidence = answers.jargon_confidence;
  row.confusing_story = answers.confusing_story;
  return row;                                               // only the branch they actually took is included, so stale answers never leak in
}

async function sendRow(table, row) {                        // posts one row to a table; async lets us wait for the network without freezing the page
  try {                                                     // try the risky part; if it throws, jump to catch
    const response = await fetch(SUPABASE_URL + "/rest/v1/" + table, { // await = pause here until the server replies
      method: "POST",                                       // POST means "add something new"
      headers: {
        "apikey": SUPABASE_KEY,                             // the public key identifies our project
        "Content-Type": "application/json",                 // we are sending JSON
        "Prefer": "return=minimal"                          // don't send the row back (the database won't allow reading it)
      },
      body: JSON.stringify(row)                             // the row as text; undefined values are dropped
    });
    if (!response.ok) {                                     // the server said no
      console.log("Save failed", response.status, await response.text()); // show why
      return false;
    }
    return true;                                            // saved
  } catch (error) {                                         // the network failed
    console.log("Network problem", error);
    return false;
  }
}

showLanding();


function showScale(q) {                                // a row of buttons numbered 1 to 5
  let buttonsHtml = "";                                // built as text, starting empty
  for (let n = 1; n <= 5; n++) {                       // n counts 1, 2, 3, 4, 5
    buttonsHtml += `<button class="scale-btn" data-value="${n}">${n}</button>`; // one button per number
  }
  drawScreen(`<h2>${q.text}</h2><div class="scale">${buttonsHtml}</div><div class="scale-labels"><span>${q.lowLabel}</span><span>${q.highLabel}</span></div>`); // question, buttons, then the two end labels
  const buttons = app.querySelectorAll(".scale-btn"); // find the buttons just drawn
  for (let i = 0; i < buttons.length; i++) {          // loop over them
    buttons[i].addEventListener("click", onScaleClick); // each click runs onScaleClick
  }
}

function onScaleClick(event) {                         // a number was clicked
  const q = QUESTIONS[currentIndex];                   // the current question
  answers[q.id] = Number(event.currentTarget.dataset.value); // Number() turns the text "4" into the number 4, which the database expects
  advance();                                           // next question
}

function showText(q) {                                 // a typing box
  drawScreen(`<h2>${q.text}</h2>${q.hint ? `<p class="hint">${q.hint}</p>` : ""}<textarea class="text-input" id="text-input" maxlength="${q.maxLength}" rows="5" placeholder="Type here, or leave blank to skip"></textarea><button class="btn next-btn" id="next-btn">Next</button>`); // maxlength stops typing at the database limit
  const box = document.getElementById("text-input");   // the typing box
  if (answers[q.id]) {                                 // coming back to this question?
    box.value = answers[q.id];                         // put their earlier text back
  }
  document.getElementById("next-btn").addEventListener("click", onTextNext); // Next runs onTextNext
}

function onTextNext() {                                // Next was clicked on a text question
  const q = QUESTIONS[currentIndex];
  const typed = document.getElementById("text-input").value.trim(); // trim() removes spaces at both ends
  if (typed === "") {                                  // they typed nothing
    delete answers[q.id];                              // so store nothing
  } else {
    answers[q.id] = typed;                             // otherwise store what they wrote
  }
  advance();
}

function showMulti(q) {                                // pick-many buttons
  let picked = [];                                     // the values currently chosen
  if (answers[q.id]) {                                 // coming back to this question?
    picked = answers[q.id].slice();                    // slice() makes a copy of their earlier picks
  }

  let optionsHtml = "";                                // the option buttons as text
  for (let i = 0; i < q.options.length; i++) {
    optionsHtml += `<button class="choice multi" data-value="${q.options[i].value}" aria-pressed="false">${q.options[i].label}</button>`; // aria-pressed tells screen readers (and our CSS) whether it's on
  }
  let otherHtml = "";                                  // the "something else" box starts as nothing
  if (q.otherField) {                                  // only questions that define one get it
    otherHtml = `<input class="text-line" id="other-input" type="text" maxlength="${q.otherMax}" placeholder="Please tell us" hidden>`; // hidden until "Something else" is picked
  }
  drawScreen(`<h2>${q.text}</h2><p class="hint">${q.hint}</p><div class="choices">${optionsHtml}</div>${otherHtml}<button class="btn next-btn" id="next-btn" disabled>Next</button>`); // Next starts disabled

  const buttons = app.querySelectorAll(".multi");      // the option buttons
  const nextBtn = document.getElementById("next-btn"); // the Next button
  const otherBox = document.getElementById("other-input"); // the other box, or null if this question has none
  if (otherBox && answers[q.otherField]) {             // restore earlier "other" text
    otherBox.value = answers[q.otherField];
  }

  function refresh() {                                 // redraws the on/off look to match "picked"
    for (let i = 0; i < buttons.length; i++) {
      if (picked.indexOf(buttons[i].dataset.value) !== -1) { // indexOf gives -1 when the value isn't in the list
        buttons[i].setAttribute("aria-pressed", "true");  // it's picked
      } else {
        buttons[i].setAttribute("aria-pressed", "false"); // it's not
      }
    }
    if (otherBox) {                                    // show the other box only while "Something else" is picked
      otherBox.hidden = picked.indexOf(q.otherValue) === -1;
    }
    nextBtn.disabled = picked.length === 0;            // Next works only when something is picked
  }

  for (let i = 0; i < buttons.length; i++) {           // wire each option
    buttons[i].addEventListener("click", function (event) {
      const value = event.currentTarget.dataset.value; // which option was clicked
      const at = picked.indexOf(value);                // where it sits in the picked list, or -1
      if (at !== -1) {
        picked.splice(at, 1);                          // already picked: remove it
      } else if (value === q.exclusive) {
        picked = [value];                              // the exclusive option wipes all the others
      } else {
        const exclusiveAt = picked.indexOf(q.exclusive); // is the exclusive option currently on?
        if (exclusiveAt !== -1) {
          picked.splice(exclusiveAt, 1);               // picking a normal option switches it off
        }
        picked.push(value);                            // add the new pick
      }
      refresh();                                       // update the screen
    });
  }

  nextBtn.addEventListener("click", function () {      // Next
    answers[q.id] = picked;                            // save the list of picks
    if (q.otherField) {                                // handle the "something else" text
      if (otherBox && picked.indexOf(q.otherValue) !== -1 && otherBox.value.trim() !== "") {
        answers[q.otherField] = otherBox.value.trim(); // keep what they typed
      } else {
        delete answers[q.otherField];                  // otherwise keep nothing
      }
    }
    advance();
  });

  refresh();                                           // set the starting look
}