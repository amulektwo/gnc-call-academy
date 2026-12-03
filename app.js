// Get New Customers — One-Call Close & Maps SEO Academy
(() => {
  "use strict";

  // =========================================================================
  // AUDIO FEEDBACK (OPTIONAL SUBTLE CLICKS & SILENCE CHIME)
  // =========================================================================
  let soundEnabled = false;
  let audioCtx = null;

  function playTone(freq, duration, type = "sine", gainVal = 0.04) {
    if (!soundEnabled) return;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  const soundToggle = document.getElementById("soundToggle");
  const soundLabel = document.getElementById("soundLabel");
  soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    soundLabel.textContent = soundEnabled ? "Sound on" : "Sound off";
    if (soundEnabled) playTone(520, 0.06, "triangle", 0.05);
  });

  // =========================================================================
  // MASTERY TRACKER (11 DRILLS: 4 TIER + 3 ROLEPLAYS + 4 OBJECTIONS)
  // =========================================================================
  const clearedDrills = new Set();
  const masteryReadout = document.getElementById("masteryReadout");

  function markCleared(id) {
    clearedDrills.add(id);
    masteryReadout.textContent = `${clearedDrills.size} / 11 drills cleared`;
  }

  // =========================================================================
  // 5-SECOND SILENCE TRAINER (HERO + ARENA)
  // =========================================================================
  function bindSilenceTrainer(startBtn, displayEl, statusEl, barEl, failBtn) {
    let intervalId = null;
    let remaining = 50; // tenths of a second

    function reset() {
      if (intervalId) clearInterval(intervalId);
      intervalId = null;
      remaining = 50;
      displayEl.textContent = "05.0s";
      if (barEl) barEl.style.transform = "scaleX(1)";
    }

    startBtn.addEventListener("click", () => {
      reset();
      playTone(440, 0.05, "triangle");
      statusEl.textContent = "Hold silence... do not speak first.";
      startBtn.disabled = true;
      intervalId = setInterval(() => {
        remaining -= 1;
        displayEl.textContent = `0${(remaining / 10).toFixed(1)}s`;
        if (barEl) barEl.style.transform = `scaleX(${remaining / 50})`;
        if (remaining <= 0) {
          clearInterval(intervalId);
          intervalId = null;
          startBtn.disabled = false;
          displayEl.textContent = "00.0s";
          statusEl.textContent = "5 seconds held. Let the prospect answer.";
          playTone(660, 0.14, "sine", 0.06);
        }
      }, 100);
    });

    if (failBtn) {
      failBtn.addEventListener("click", () => {
        if (!intervalId) return;
        clearInterval(intervalId);
        intervalId = null;
        startBtn.disabled = false;
        displayEl.textContent = "Broken";
        statusEl.textContent = "You talked first. Restart and hold all 5 seconds.";
        playTone(220, 0.12, "sawtooth", 0.04);
      });
    }
  }

  bindSilenceTrainer(
    document.getElementById("heroSilenceBtn"),
    document.getElementById("heroTimerDisplay"),
    document.getElementById("heroSilenceStatus"),
    null,
    null
  );

  bindSilenceTrainer(
    document.getElementById("arenaSilenceStart"),
    document.getElementById("arenaSilenceClock"),
    document.getElementById("arenaSilenceMsg"),
    document.getElementById("arenaSilenceBar"),
    document.getElementById("arenaSilenceFail")
  );

  // =========================================================================
  // MODULE 1: TIER MATCHER DRILL
  // =========================================================================
  const tierScenarios = [
    {
      prompt: "Plumber in a mid-sized Pennsylvania town, 28 reviews, ranks #19 for water heater replacement. Wants steady organic Map Pack calls without a website rebuild.",
      options: [
        "Starter ($500/mo) — GBP optimization only",
        "Pro Anchor ($750/mo) — GBP + citations + website/AI SEO + monthly reporting",
        "Elite ($1,500/mo) + mandatory 12-month contract"
      ],
      correct: 1,
      why: "Default to Pro ($750/mo) for mid-sized competitive markets: covers full GBP optimization, citations, AI/GEO, and reporting on month-to-month terms."
    },
    {
      prompt: "Solo handyman in a small rural town with low competition and tight cashflow. Just needs core GBP categories, review replies, posts, and geo-tagged photos.",
      options: [
        "Starter ($500/mo) — Core GBP optimization, month-to-month",
        "Elite ($1,500/mo) — City landing pages",
        "LSA only ($1,000/mo ad spend + 30%)"
      ],
      correct: 0,
      why: "Starter ($500/mo) fits smaller, less competitive markets while keeping the Musa Gee core GBP fulfillment intact."
    },
    {
      prompt: "6-truck HVAC company in a major metro wants to dominate 4 surrounding suburbs and asks for conditional top-3-in-6-months terms.",
      options: [
        "Starter ($500/mo) with no city pages",
        "Elite ($1,200–$1,500/mo, up to $2,000/mo in competitive metros) with city landing pages",
        "Improvised $499/mo scholarship discount"
      ],
      correct: 1,
      why: "Elite ($1,200–$1,500/mo, up to $2,000 in competitive metros) adds city landing pages and conditional top-3-in-6-months terms. Never use fake scholarships."
    },
    {
      prompt: "Roofer wants the phone ringing this week because organic Maps takes 3–6 months to climb.",
      options: [
        "Promise #1 organic Maps ranking in 7 days",
        "Pair Pro ($750/mo) with Optional LSA ($1,000/mo minimum Google ad spend + 30% management fee)",
        "Tell them they must buy a $4,000 website first"
      ],
      correct: 1,
      why: "Keep honest 6-month organic ramp expectations and offer LSA ($1,000/mo ad spend + 30% fee) for urgent immediate call volume."
    }
  ];

  let tierIdx = 0;
  const tierCountEl = document.getElementById("tierDrillCount");
  const tierPromptEl = document.getElementById("tierDrillPrompt");
  const tierOptionsEl = document.getElementById("tierDrillOptions");
  const tierFeedbackEl = document.getElementById("tierDrillFeedback");

  function renderTierDrill() {
    const item = tierScenarios[tierIdx];
    tierCountEl.textContent = `Scenario ${tierIdx + 1} of ${tierScenarios.length}`;
    tierPromptEl.textContent = item.prompt;
    tierOptionsEl.innerHTML = "";
    tierFeedbackEl.hidden = true;

    item.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        const allBtns = tierOptionsEl.querySelectorAll(".option-btn");
        allBtns.forEach((b) => (b.disabled = true));
        if (i === item.correct) {
          btn.classList.add("is-correct");
          tierFeedbackEl.className = "drill-feedback pass";
          tierFeedbackEl.textContent = `Correct: ${item.why}`;
          markCleared(`tier-${tierIdx}`);
          playTone(620, 0.1, "sine");
        } else {
          btn.classList.add("is-wrong");
          allBtns[item.correct].classList.add("is-correct");
          tierFeedbackEl.className = "drill-feedback warn";
          tierFeedbackEl.textContent = `Not quite: ${item.why}`;
          playTone(240, 0.1, "sawtooth");
        }
        tierFeedbackEl.hidden = false;

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "btn-secondary btn-sm";
        nextBtn.style.marginTop = "10px";
        nextBtn.textContent = tierIdx < tierScenarios.length - 1 ? "Next Scenario" : "Restart Scenarios";
        nextBtn.addEventListener("click", () => {
          tierIdx = (tierIdx + 1) % tierScenarios.length;
          renderTierDrill();
        });
        tierOptionsEl.appendChild(nextBtn);
      });
      tierOptionsEl.appendChild(btn);
    });
  }
  renderTierDrill();

  // =========================================================================
  // MODULE 2: MENTOR VS. GNC DIFF DECK
  // =========================================================================
  const diffStages = [
    {
      label: "Opener",
      title: "Opener / Foot-in-the-Door",
      original: "\"Hey, I noticed you have 25 reviews—are you guys new here?\" → pitches \"25 reviews completely free\" on a \"two-week trial\" ($97/mo after) with a custom name-embedded image and charity meal donation.",
      adapted: "\"Hey [Name], this is Jason Tierney with Get New Customers. I noticed you've got [X] Google reviews and you're showing up on page [Y] for [trade + city]—got 30 seconds?\" (Or reference their verified HomeAdvisor/Angi profile.)",
      why: "Drops the $97 trial and charity hook so the Musa Gee offer stays stable and 100% truthful from second one."
    },
    {
      label: "Live Lookup",
      title: "Live Pain / Lookup",
      original: "Types audibly on a mechanical keyboard, scrolls page 1–3, and reads local competitors aloud: \"You're not on page one… there's XYZ Plumbing… here you are on page three, 42nd spot.\"",
      adapted: "Adopt directly, using verified data. Search their actual service + city (or nearby town) live on the call. Name only real competitors currently outranking them.",
      why: "Live audible proof removes hype. Hearing real competitors ahead of them creates instant self-persuasion."
    },
    {
      label: "Teaching Bridge",
      title: "Teaching Bridge",
      original: "\"Do you know why you're in the 42nd spot? Has anyone taken the time to explain it to you?\" Explains reviews, review replies, Google Posts, geo-tagged photos, and keywords—never backend software mechanics.",
      adapted: "Keep plain tradesman English and zero tech jargon. Tie it to Musa's 4 pillars: profile optimization/categories, consistent reviews + replies, geo-tagged job photos/posts, and citations.",
      why: "Contractors buy clarity, not software names. Never mention Paige or backend dashboards on a cold call."
    },
    {
      label: "Pricing Frame",
      title: "Pricing & Discount Frame",
      original: "Ad-hoc variable pricing ($499–$1,596/mo) using an improvised \"scholarship\" (\"normally $899, we have a scholarship for plumbers with fewer than 5 employees for $499\").",
      adapted: "Quote GNC's real, stable tier pricing ($500/mo Starter, $700–$900/mo Pro, $1,200–$1,500/mo Elite; month-to-month, no contract) based on market competitiveness and scope.",
      why: "No fake scholarships or improvised prices. Stable pricing keeps fulfillment clean for the first 20 clients."
    },
    {
      label: "Urgency",
      title: "Competitor Urgency",
      original: "\"Not a big deal, I have an appointment with XYZ Plumbing in an hour anyway.\" / \"I only work with one plumber per area.\"",
      adapted: "\"When I searched [keyword] in [City] on [Date], [Competitor A] and [Competitor B] appeared in the top 3 results ahead of your listing.\" Only state area exclusivity if GNC actually honors it in writing.",
      why: "Never bluff a competitor appointment. Anchor urgency in real, observable market reality."
    },
    {
      label: "Objections",
      title: "Objections (\"Wife\" / \"Email Me\")",
      original: "\"Oh, I didn't realize your wife is your business partner—I totally would have had her on this call.\" / \"I don't send emails. No.\"",
      adapted: "Keep the directness, drop the disrespect. Ask calmly if anyone else weighs in and offer a 10-minute call with both today/tomorrow. For \"email me\": \"Usually when a contractor says 'email me,' it gets buried—is it timing, or does fixing your Maps ranking just not feel urgent right now?\"",
      why: "Respects the owner and his spouse while still surfacing the real objection instead of getting brushed off."
    },
    {
      label: "Close & Checkout",
      title: "Close & Checkout",
      original: "\"So do you want to use Visa or Mastercard?\" → total silence (\"first person to talk loses\"). Stays on the phone while they open the payment link and pay.",
      adapted: "\"Month-to-month, no contract—if you want to get started on the $750 Pro plan today, do you want to use Visa or Mastercard?\" Stop talking. Stay on the line to confirm the checkout link and send the GBP access invite.",
      why: "Holding 5 seconds of silence after the assumptive close is the highest-leverage habit on the call."
    }
  ];

  const diffTabsEl = document.getElementById("diffTabs");
  const diffStageTitle = document.getElementById("diffStageTitle");
  const diffOriginal = document.getElementById("diffOriginal");
  const diffAdapted = document.getElementById("diffAdapted");
  const diffWhy = document.getElementById("diffWhy");

  function renderDiffStage(idx) {
    const s = diffStages[idx];
    diffStageTitle.textContent = s.title;
    diffOriginal.textContent = s.original;
    diffAdapted.textContent = s.adapted;
    diffWhy.textContent = s.why;
    diffTabsEl.querySelectorAll(".chip-btn").forEach((b, i) => {
      b.classList.toggle("active", i === idx);
    });
  }

  diffStages.forEach((s, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip-btn${i === 0 ? " active" : ""}`;
    btn.textContent = s.label;
    btn.addEventListener("click", () => {
      playTone(480, 0.04, "triangle");
      renderDiffStage(i);
    });
    diffTabsEl.appendChild(btn);
  });
  renderDiffStage(0);

  // =========================================================================
  // MODULE 3: CALL GUIDE & LIVE LOOKUP SIMULATOR
  // =========================================================================
  const openerScriptEl = document.getElementById("openerScript");
  const openerTexts = {
    standard: "\"Hey [Name], this is Jason Tierney with Get New Customers. I was looking at [Trade]s in [City]—saw you've been around a while with [X] reviews, and I noticed something on your Google Maps listing. Got 30 seconds?\"",
    angi: "\"Hey [Name], Jason Tierney with Get New Customers. I'm not with Angi/HomeAdvisor—I saw your profile there and noticed you're not in the top 3 on Google Maps in [City]. Got 30 seconds to tell you why I called?\""
  };

  document.querySelectorAll("[data-opener]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-opener]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      openerScriptEl.textContent = openerTexts[btn.dataset.opener];
      playTone(500, 0.04, "triangle");
    });
  });

  document.querySelectorAll(".guide-step").forEach((step) => {
    step.addEventListener("click", () => {
      document.querySelectorAll(".guide-step").forEach((s) => s.classList.remove("active"));
      step.classList.add("active");
    });
  });

  const lookupProspects = {
    mike: {
      query: "water heater replacement [City]",
      rows: [
        { rank: "#1", name: "Apex Plumbing", reviews: "142 reviews · 4.9", top3: true },
        { rank: "#2", name: "Key City Plumbing", reviews: "89 reviews · 4.8", top3: true },
        { rank: "#3", name: "Roto-Rooter", reviews: "210 reviews · 4.7", top3: true },
        { rank: "#10", name: "Page 1 Cutoff", reviews: "End of first page", cutoff: true },
        { rank: "#19", name: "Valley Ridge Plumbing (Mike)", reviews: "28 reviews · 4.8", target: true }
      ],
      narration: "\"I'm searching 'water heater replacement' right now. Top three in the Map pack are Apex Plumbing, Key City Plumbing, and Roto-Rooter. Scrolling down… not in the top ten… okay, here you are at #19. That means a homeowner has to scroll past 18 other plumbers before they even see your number.\""
    },
    ray: {
      query: "AC repair [Nearby Town — 5 mi out]",
      rows: [
        { rank: "#1", name: "Comfort Air Mechanical", reviews: "164 reviews · 4.9", top3: true },
        { rank: "#2", name: "BreezeLine HVAC", reviews: "97 reviews · 4.8", top3: true },
        { rank: "#3", name: "All-Season Heating", reviews: "118 reviews · 4.7", top3: true },
        { rank: "#14", name: "Northside Heating & Cooling (Ray)", reviews: "Active Angi · #1 at shop IP only", target: true }
      ],
      narration: "\"Local search results vary by location, device, and search history. When I searched 'AC repair' in [Nearby Town] on [Date], your listing appeared at spot #14 behind Comfort Air and BreezeLine—which helps explain why you're still paying Angi for shared leads.\""
    },
    dan: {
      query: "electrical panel upgrade [City]",
      rows: [
        { rank: "#1", name: "Beacon Electric", reviews: "131 reviews · 4.9", top3: true },
        { rank: "#2", name: "VoltMaster Contractors", reviews: "94 reviews · 4.8", top3: true },
        { rank: "#3", name: "Tri-County Power", reviews: "76 reviews · 4.8", top3: true },
        { rank: "#22", name: "Crestline Electric (Dan)", reviews: "18 reviews · 4 trucks", target: true }
      ],
      narration: "\"When I checked 'electrical panel upgrade' in [City] on [Date], your listing appeared at #22 while Beacon Electric and VoltMaster appeared in the top 3 results.\""
    }
  };

  let activeSimKey = "mike";
  const simQueryText = document.getElementById("simQueryText");
  const simResults = document.getElementById("simResults");
  const simNarrationText = document.getElementById("simNarrationText");

  function renderLookupSim(animate = false) {
    const data = lookupProspects[activeSimKey];
    simQueryText.textContent = data.query;
    simNarrationText.textContent = data.narration;
    simResults.innerHTML = "";

    if (animate) {
      // Simulate audible keyboard ticks
      [0, 90, 180, 270].forEach((ms) => setTimeout(() => playTone(740, 0.025, "square", 0.02), ms));
    }

    data.rows.forEach((row) => {
      const div = document.createElement("div");
      div.className = `map-row${row.top3 ? " is-top3" : ""}${row.target ? " is-target" : ""}`;
      div.innerHTML = `<div><span class="map-rank">${row.rank}</span><strong>${row.name}</strong></div><span>${row.reviews}</span>`;
      simResults.appendChild(div);
    });
  }

  document.querySelectorAll("[data-prospect]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-prospect]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeSimKey = btn.dataset.prospect;
      renderLookupSim(false);
    });
  });

  document.getElementById("simRunBtn").addEventListener("click", () => renderLookupSim(true));
  renderLookupSim(false);

  // =========================================================================
  // MODULE 4: BRANCHING ROLEPLAYS & RAPID-FIRE OBJECTION DRILLS
  // =========================================================================
  const roleplays = [
    {
      id: "rp-0",
      brief: "Mike · Valley Ridge Plumbing (mobile verified) · 12 yrs · 28 reviews (4.8) · #19 for water heater replacement · Top 3: Apex, Key City, Roto-Rooter.",
      steps: [
        {
          prospect: "\"Who are you with? Look, I get ten of these calls a day.\"",
          choices: [
            {
              text: "\"Totally fair—I'm Jason with Get New Customers out of Pennsylvania. I'm not selling shared leads or a website rebuild. Quick question: when someone searches 'water heater replacement' on their phone, do you know where you're showing up?\"",
              pass: true,
              reply: "\"I don't know, probably near the top. I've been here 12 years.\"",
              coach: "Clean pattern-interrupt. You owned your identity, separated from lead sellers, and ended with a question."
            },
            {
              text: "\"We're a Google partner agency offering a $97 two-week trial and we donate a meal for every review.\"",
              pass: false,
              reply: "\"Sounds like a pitch. Not interested.\"",
              coach: "Never use the $97 trial or charity hook—it breaks the locked Musa Gee offer."
            }
          ]
        },
        {
          prospect: "\"Key City? Those guys barely started three years ago. I just figured they pay Google.\"",
          choices: [
            {
              text: "\"Not in the Map pack—that part's organic. Google weighs relevance, distance, and prominence, so we keep four basics sharp every week: accurate categories and service descriptions, genuine reviews with replies, weekly posts with job photos, and consistent directory listings. Do you have anyone doing that for you every week?\"",
              pass: true,
              reply: "\"No, I barely have time to invoice.\"",
              coach: "Zero tech jargon, plain tradesman English, and ended with a diagnostic question."
            },
            {
              text: "\"Our proprietary AI software Paige automates schema markup and algorithmic citation velocity.\"",
              pass: false,
              reply: "\"Yeah, sounds complicated. Send me an email.\"",
              coach: "Never use backend software names or tech jargon on the call."
            }
          ]
        },
        {
          prospect: "\"No, I barely have time to invoice.\"",
          choices: [
            {
              text: "\"We handle the full GBP optimization, citations, posts, review replies, and geo-tagged photos—you just text us job photos and invite customers to share honest feedback. Month-to-month, no contract, $750/mo Pro plan. Want to use Visa or Mastercard?\" (Hold 5s silence)",
              pass: true,
              reply: "\"Month-to-month? No 12-month lock-in? Okay, let's do Visa.\"",
              coach: "Round 1 cleared! Stable $750 Pro anchor + month-to-month + assumptive close + 5s silence."
            },
            {
              text: "\"I'll give you a special plumber scholarship for $499, and I have an appointment with Key City in an hour anyway.\"",
              pass: false,
              reply: "\"If you're talking to Key City, go talk to them.\"",
              coach: "Never invent fake scholarships or bluff competitor appointments."
            }
          ]
        }
      ]
    },
    {
      id: "rp-1",
      brief: "Ray · Northside Heating & Cooling · Active Angi profile · #1 at shop address, #14 five miles out for AC repair [Nearby Town].",
      steps: [
        {
          prospect: "\"Look, I'm busy—just send me an email and I'll take a look.\"",
          choices: [
            {
              text: "\"I can send a one-pager, Ray, no problem. Can I be straight with you for 10 seconds? Usually when a contractor says 'email me,' it sits under 40 supplier invoices. Is it timing, or does Maps already bring you all the AC calls you want?\"",
              pass: true,
              reply: "\"Honestly, when I Google myself, I come up number one. I don't think I need SEO.\"",
              coach: "Direct, respectful pushback that uncovered his real belief."
            },
            {
              text: "\"I don't send emails. No.\"",
              pass: false,
              reply: "\"Alright, well I don't buy from rude cold callers. Bye.\"",
              coach: "Keep the directness, drop the disrespect."
            }
          ]
        },
        {
          prospect: "\"Honestly, when I Google myself, I come up number one. I don't think I need SEO.\"",
          choices: [
            {
              text: "\"Where are you searching from—your shop? Local results shift based on searcher location, device, and search history. When I searched 'AC repair' in [Nearby Town] on [Date], your listing appeared at #14 while you're paying Angi for shared leads. 4:00 PM today or 9:00 AM tomorrow to walk through that dated lookup?\"",
              pass: true,
              reply: "\"Tomorrow at 9:00 works, I'll be at my desk.\"",
              coach: "Round 2 cleared! Explained location/device variance accurately and locked a two-option walkthrough time."
            },
            {
              text: "\"You're wrong, you're actually #14 everywhere.\"",
              pass: false,
              reply: "\"Whatever man, I'm looking at my screen right now.\"",
              coach: "Ask where he's searching from first so he understands why his screen shows #1."
            }
          ]
        }
      ]
    },
    {
      id: "rp-2",
      brief: "Dan · Crestline Electric · 4 trucks · 18 reviews · Wants 200-amp panel upgrades · Ranks #22.",
      steps: [
        {
          prospect: "\"Sounds good, man, let me think about it and run it by my wife tonight.\"",
          choices: [
            {
              text: "\"Totally respect that—does your wife handle the books or co-decide on marketing? If you tell her 'a guy called and wants $750 for Google,' she'll ask if it's another marketing scam. Can we hop on 10 minutes with both of you at 5:30 today or 9:00 tomorrow?\"",
              pass: true,
              reply: "\"No, I actually want to fix it. 5:30 today works—she's in the office then.\"",
              coach: "Round 3 cleared! Respected his spouse, surfaced the real friction, and locked both decision-makers."
            },
            {
              text: "\"Oh, I didn't realize your wife is your business partner—I totally would have had her on this call.\"",
              pass: false,
              reply: "\"Watch the attitude, buddy. I'll pass.\"",
              coach: "Keep the honesty, drop the sarcasm."
            }
          ]
        }
      ]
    }
  ];

  let activeRpIdx = 0;
  let activeRpStep = 0;
  const rpTabsEl = document.getElementById("roleplayTabs");
  const rpBriefEl = document.getElementById("rpBrief");
  const rpTranscriptEl = document.getElementById("rpTranscript");
  const rpChoicesEl = document.getElementById("rpChoices");

  function renderRoleplay(reset = false) {
    const rp = roleplays[activeRpIdx];
    rpBriefEl.textContent = rp.brief;
    if (reset) {
      activeRpStep = 0;
      rpTranscriptEl.innerHTML = "";
    }
    if (activeRpStep >= rp.steps.length) {
      rpChoicesEl.innerHTML = `<div class="msg msg-coach">Roleplay complete. Switch rounds above or click Restart Round.</div>`;
      markCleared(rp.id);
      return;
    }

    const step = rp.steps[activeRpStep];
    if (rpTranscriptEl.children.length === 0 || reset) {
      const pMsg = document.createElement("div");
      pMsg.className = "msg msg-prospect";
      pMsg.innerHTML = `<strong>Prospect:</strong> ${step.prospect}`;
      rpTranscriptEl.appendChild(pMsg);
    }

    rpChoicesEl.innerHTML = "";
    step.choices.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = c.text;
      btn.addEventListener("click", () => {
        const jMsg = document.createElement("div");
        jMsg.className = "msg msg-jason";
        jMsg.innerHTML = `<strong>Jason:</strong> ${c.text}`;
        rpTranscriptEl.appendChild(jMsg);

        const cMsg = document.createElement("div");
        cMsg.className = `msg msg-coach${c.pass ? "" : " is-warn"}`;
        cMsg.innerHTML = `<strong>Coach:</strong> ${c.coach}`;
        rpTranscriptEl.appendChild(cMsg);

        const rMsg = document.createElement("div");
        rMsg.className = "msg msg-prospect";
        rMsg.innerHTML = `<strong>Prospect:</strong> ${c.reply}`;
        rpTranscriptEl.appendChild(rMsg);

        rpTranscriptEl.scrollTop = rpTranscriptEl.scrollHeight;

        if (c.pass) {
          playTone(620, 0.08, "sine");
          activeRpStep += 1;
          if (activeRpStep < rp.steps.length) {
            const nextP = document.createElement("div");
            nextP.className = "msg msg-prospect";
            nextP.innerHTML = `<strong>Prospect:</strong> ${rp.steps[activeRpStep].prospect}`;
            rpTranscriptEl.appendChild(nextP);
          }
          renderRoleplay(false);
        } else {
          playTone(220, 0.1, "sawtooth");
        }
      });
      rpChoicesEl.appendChild(btn);
    });
  }

  rpTabsEl.querySelectorAll("[data-rp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      rpTabsEl.querySelectorAll("[data-rp]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeRpIdx = Number(btn.dataset.rp);
      renderRoleplay(true);
    });
  });

  document.getElementById("resetRoleplayBtn").addEventListener("click", () => renderRoleplay(true));
  renderRoleplay(true);

  // Rapid-Fire Objection Drills
  const objDrills = [
    {
      prompt: "\"I get 10 of these SEO calls a day.\"",
      options: [
        "Acknowledge it, state you're Jason with GNC not selling shared leads, and ask where they rank on Maps.",
        "Launch into a 3-minute pitch about citations and AI GEO."
      ],
      correct: 0,
      why: "Keep control by validating briefly and ending with a diagnostic question."
    },
    {
      prompt: "\"Just send me an email.\"",
      options: [
        "Say 'Sure, what's your email?' and hang up.",
        "Name that emails get buried under supplier invoices and ask if it's timing or urgency."
      ],
      correct: 1,
      why: "Surface the real objection directly without being disrespectful."
    },
    {
      prompt: "\"I rank #1 when I search myself.\"",
      options: [
        "Ask if they're searching from their shop IP, then show their rank 5 miles out.",
        "Tell them they must be looking at ads."
      ],
      correct: 0,
      why: "Google biases results near your shop IP and click history."
    },
    {
      prompt: "You ask: \"Do you want to use Visa or Mastercard?\"",
      options: [
        "Fill the silence after 2 seconds with a discount.",
        "Hold complete silence for 5+ seconds until they speak."
      ],
      correct: 1,
      why: "First person to talk loses. Hold the silence."
    }
  ];

  let objIdx = 0;
  const objCountEl = document.getElementById("objDrillCount");
  const objPromptEl = document.getElementById("objPrompt");
  const objOptionsEl = document.getElementById("objOptions");
  const objFeedbackEl = document.getElementById("objFeedback");

  function renderObjDrill() {
    const d = objDrills[objIdx];
    objCountEl.textContent = `${objIdx + 1} / ${objDrills.length}`;
    objPromptEl.textContent = d.prompt;
    objOptionsEl.innerHTML = "";
    objFeedbackEl.hidden = true;

    d.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        const all = objOptionsEl.querySelectorAll(".option-btn");
        all.forEach((b) => (b.disabled = true));
        if (i === d.correct) {
          btn.classList.add("is-correct");
          objFeedbackEl.className = "drill-feedback pass";
          objFeedbackEl.textContent = `Pass: ${d.why}`;
          markCleared(`obj-${objIdx}`);
          playTone(640, 0.08, "sine");
        } else {
          btn.classList.add("is-wrong");
          all[d.correct].classList.add("is-correct");
          objFeedbackEl.className = "drill-feedback warn";
          objFeedbackEl.textContent = `Fix: ${d.why}`;
          playTone(230, 0.08, "sawtooth");
        }
        objFeedbackEl.hidden = false;

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "btn-secondary btn-sm";
        nextBtn.style.marginTop = "8px";
        nextBtn.textContent = objIdx < objDrills.length - 1 ? "Next Objection" : "Restart Drill";
        nextBtn.addEventListener("click", () => {
          objIdx = (objIdx + 1) % objDrills.length;
          renderObjDrill();
        });
        objOptionsEl.appendChild(nextBtn);
      });
      objOptionsEl.appendChild(btn);
    });
  }
  renderObjDrill();

  // =========================================================================
  // MODULE 5: INTERACTIVE MIND MAP & INFOGRAPHIC LIGHTBOX
  // =========================================================================
  const mindMapNodes = {
    root: {
      title: "Top 3 Map Pack — One-Call Close Engine",
      body: "Everything serves one goal: get local home-service contractors into the top 3 Google Maps pack on honest month-to-month terms, without a website rebuild or long-term lock-in.",
      rule: "Core Rule: Keep the Musa Gee offer fixed for the first 20 clients; only refine call delivery."
    },
    levers: {
      title: "4 Google Maps Ranking Levers (Zero Jargon)",
      body: "1) Profile categories, service descriptions & NAP consistency. 2) Steady new reviews with real replies. 3) Weekly Google Posts & geo-tagged job photos. 4) Local directory citations.",
      rule: "Field Rule: Never mention Paige or backend software mechanics on a cold call."
    },
    opener: {
      title: "Truthful Pattern-Interrupt Opener (20s)",
      body: "Open as Jason Tierney with Get New Customers using a verified fact the team pulled: real review count + Maps page, or their verified HomeAdvisor/Angi profile.",
      rule: "Field Rule: Zero fake trials, zero charity hooks—lead with real verified data."
    },
    lookup: {
      title: "Audible Live Google Maps Lookup (3–4m)",
      body: "Type audibly while on the phone, name the real top-3 competitors taking their calls, and scroll down to their exact spot (#14, #19, #22) so they feel the pain.",
      rule: "Field Rule: Ask where they search from to expose the 'Shop IP vs. 5 Miles Out' trap."
    },
    close: {
      title: "Assumptive Close & 5-Second Silence",
      body: "Quote the stable tier ($750/mo Pro default), state month-to-month with no contract, and ask: 'Do you want to use Visa or Mastercard?' Then stop talking.",
      rule: "Field Rule: First person to talk loses. Stay on the line through checkout + GBP invite."
    },
    split: {
      title: "Agency vs. Client Responsibilities",
      body: "Agency (Paige + human oversight) handles GBP optimization, weekly posts, review replies, directory listings, and monthly reporting. Client provides GBP manager access, genuine jobsite photos, and invites customers to share honest feedback.",
      rule: "Field Rule: Set honest 3–6 month organic expectations; pair LSA ($1,000 + 30%) only for urgent calls."
    },
    loop: {
      title: "Daily Team Practice & Outcome Loop",
      body: "2-min Pre-Call Brief (15–25 prospects) → 10-min morning warm-up (2 rapid roleplays) → live dialing → 10-min EOD review logging stage reached & exact objection.",
      rule: "Field Rule: Grade only 4 behaviors: truthful opener, audible lookup, zero jargon, holding silence."
    }
  };

  const mmTitle = document.getElementById("mmDetailTitle");
  const mmBody = document.getElementById("mmDetailBody");
  const mmRule = document.getElementById("mmDetailRule");

  function selectMindMapNode(key) {
    const data = mindMapNodes[key];
    mmTitle.textContent = data.title;
    mmBody.textContent = data.body;
    mmRule.textContent = data.rule;
    document.querySelectorAll(".mm-node").forEach((n) => {
      n.classList.toggle("active", n.dataset.node === key);
    });
  }

  document.querySelectorAll(".mm-node").forEach((node) => {
    node.addEventListener("click", () => {
      playTone(540, 0.04, "triangle");
      selectMindMapNode(node.dataset.node);
    });
  });
  selectMindMapNode("root");

  // Infographic Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".info-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const title = card.querySelector("strong").textContent;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = title;
      lightbox.hidden = false;
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // =========================================================================
  // MODULE 6: DAILY TEAM PREP & EOD TRACKER (LOCALSTORAGE — SAMPLES SEPARATED)
  // =========================================================================
  const practiceSampleBriefs = [
    { company: "[PRACTICE SAMPLE] Valley Ridge Plumbing — Mike", reviews: "28 (4.8)", rank: "#19 water heater (dated check)", competitors: "Apex, Key City, Roto-Rooter", signal: "None" },
    { company: "[PRACTICE SAMPLE] Northside HVAC — Ray", reviews: "41 (4.7)", rank: "#14 AC repair (Nearby Town)", competitors: "Comfort Air, BreezeLine, All-Season", signal: "Angi / HomeAdvisor" }
  ];

  const practiceSampleLogs = [
    { prospect: "[PRACTICE SAMPLE] Mike — Valley Ridge", stage: "Practice Only", note: "Example row only (never included in CSV export)" },
    { prospect: "[PRACTICE SAMPLE] Ray — Northside HVAC", stage: "Practice Only", note: "Example row only (never included in CSV export)" }
  ];

  const LEGACY_SAMPLE_MARKERS = [
    "Valley Ridge Plumbing — Mike",
    "Northside HVAC — Ray",
    "Crestline Electric — Dan",
    "Mike — Valley Ridge",
    "Ray — Northside HVAC"
  ];

  function isLegacySample(str) {
    const val = String(str || "");
    return val.startsWith("[FICTIONAL SAMPLE]") || LEGACY_SAMPLE_MARKERS.some((m) => val.includes(m));
  }

  function safeParseArray(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function csvCell(val) {
    let s = String(val ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  }

  // Preserve existing saved browser storage without clearing it
  const briefs = safeParseArray("gnc_briefs");
  const logs = safeParseArray("gnc_logs");

  const briefTableBody = document.getElementById("briefTableBody");
  const eodList = document.getElementById("eodList");

  function renderBriefs() {
    briefTableBody.textContent = "";
    const userRows = briefs.filter((b) => !isLegacySample(b.company));
    const legacyRows = briefs.filter((b) => isLegacySample(b.company));

    if (userRows.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 5;
      td.textContent = "No real prospects logged yet in this browser. Add your first prospect above (practice samples below are excluded from your records).";
      tr.appendChild(td);
      briefTableBody.appendChild(tr);
    }

    userRows.forEach((b) => {
      const tr = document.createElement("tr");
      [b.company, b.reviews, b.rank, b.competitors, b.signal].forEach((val, idx) => {
        const td = document.createElement("td");
        if (idx === 0) {
          const strong = document.createElement("strong");
          strong.textContent = String(val || "");
          td.appendChild(strong);
        } else {
          td.textContent = String(val || "");
        }
        tr.appendChild(td);
      });
      briefTableBody.appendChild(tr);
    });

    const sampleDisplay = legacyRows.length > 0 ? legacyRows : practiceSampleBriefs;
    sampleDisplay.forEach((b) => {
      const tr = document.createElement("tr");
      tr.style.opacity = "0.72";
      const label = String(b.company || "").includes("SAMPLE") ? b.company : `[PRACTICE SAMPLE] ${b.company}`;
      [label, b.reviews, b.rank, b.competitors, b.signal].forEach((val) => {
        const td = document.createElement("td");
        td.textContent = String(val || "");
        tr.appendChild(td);
      });
      briefTableBody.appendChild(tr);
    });
  }

  function renderLogs() {
    eodList.textContent = "";
    const userLogs = logs.filter((l) => !isLegacySample(l.prospect));
    const legacyLogs = logs.filter((l) => isLegacySample(l.prospect));

    if (userLogs.length === 0) {
      const empty = document.createElement("div");
      empty.className = "eod-item";
      empty.textContent = "No real calls logged yet in this browser. CSV export includes only your real saved entries.";
      eodList.appendChild(empty);
    }

    userLogs.forEach((l) => {
      const div = document.createElement("div");
      div.className = "eod-item";
      const left = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = String(l.prospect || "");
      const noteDiv = document.createElement("div");
      noteDiv.textContent = String(l.note || "");
      left.appendChild(strong);
      left.appendChild(noteDiv);
      const badge = document.createElement("span");
      badge.className = "mono-badge";
      badge.textContent = String(l.stage || "");
      div.appendChild(left);
      div.appendChild(badge);
      eodList.appendChild(div);
    });

    const sampleDisplay = legacyLogs.length > 0 ? legacyLogs : practiceSampleLogs;
    sampleDisplay.forEach((l) => {
      const div = document.createElement("div");
      div.className = "eod-item";
      div.style.opacity = "0.72";
      const left = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = String(l.prospect || "").includes("SAMPLE") ? l.prospect : `[PRACTICE SAMPLE] ${l.prospect}`;
      const noteDiv = document.createElement("div");
      noteDiv.textContent = `${String(l.note || "")} (excluded from CSV export)`;
      left.appendChild(strong);
      left.appendChild(noteDiv);
      const badge = document.createElement("span");
      badge.className = "mono-badge";
      badge.textContent = "Sample";
      div.appendChild(left);
      div.appendChild(badge);
      eodList.appendChild(div);
    });
  }

  document.getElementById("briefForm").addEventListener("submit", (e) => {
    e.preventDefault();
    briefs.unshift({
      company: document.getElementById("pCompany").value.trim(),
      reviews: document.getElementById("pReviews").value.trim(),
      rank: document.getElementById("pRank").value.trim(),
      competitors: document.getElementById("pCompetitors").value.trim(),
      signal: document.getElementById("pSignal").value
    });
    localStorage.setItem("gnc_briefs", JSON.stringify(briefs));
    e.target.reset();
    renderBriefs();
    playTone(580, 0.06, "triangle");
  });

  document.getElementById("eodForm").addEventListener("submit", (e) => {
    e.preventDefault();
    logs.unshift({
      prospect: document.getElementById("cProspect").value.trim(),
      stage: document.getElementById("cStage").value,
      note: document.getElementById("cObjection").value.trim()
    });
    localStorage.setItem("gnc_logs", JSON.stringify(logs));
    e.target.reset();
    renderLogs();
    playTone(580, 0.06, "triangle");
  });

  const exportLogBtn = document.getElementById("exportLogBtn");
  exportLogBtn.addEventListener("click", () => {
    const realLogs = logs.filter((l) => !isLegacySample(l.prospect));
    if (realLogs.length === 0) {
      exportLogBtn.textContent = "No Real Logs";
      setTimeout(() => (exportLogBtn.textContent = "Copy CSV"), 1800);
      return;
    }
    const rows = [
      "Prospect,Stage,Outcome/Objection",
      ...realLogs.map((l) => [csvCell(l.prospect), csvCell(l.stage), csvCell(l.note)].join(","))
    ];
    navigator.clipboard.writeText(rows.join("\n")).then(() => {
      exportLogBtn.textContent = "Copied CSV";
      setTimeout(() => (exportLogBtn.textContent = "Copy CSV"), 1800);
    });
  });

  renderBriefs();
  renderLogs();
})();
