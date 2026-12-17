(function () {
  'use strict';
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-nav-open')) {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
    document.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  window.Site = {
    storage: {
      get: function (key, fallback) {
        try {
          var raw = window.localStorage.getItem(key);
          return raw === null ? fallback : JSON.parse(raw);
        } catch (error) {
          return fallback;
        }
      },
      set: function (key, value) {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
          return true;
        } catch (error) {
          return false;
        }
      }
    },
    toast: function (message) {
      var node = document.getElementById('site-toast');
      if (!node) return;
      node.textContent = message;
      node.classList.add('is-visible');
      window.clearTimeout(window.__siteToastTimer);
      window.__siteToastTimer = window.setTimeout(function () {
        node.classList.remove('is-visible');
      }, 2800);
    }
  };
})();

(function () {
  'use strict';

  var EXPERIENCES = [
    { id: 'cala-brava', title: 'Cala Brava swim and cliff path', cat: 'Coast', district: 'South coves', duration: 'Half day', tags: ['Beach and swim', 'Hiking and viewpoints'] },
    { id: 'harbour-sail', title: 'Harbour sail at golden hour', cat: 'Coast', district: 'Vela Harbour', duration: '2.5 hours', tags: ['Beach and swim', 'Nightlife'] },
    { id: 'sea-cave-kayak', title: 'Sea cave kayak to Praia Funda', cat: 'Coast', district: 'Praia Funda', duration: 'Half day', tags: ['Beach and swim', 'Hiking and viewpoints'] },
    { id: 'market-morning', title: 'Market morning and producer tasting', cat: 'Food', district: 'Mercado da Vila', duration: '2 hours', tags: ['Food and markets', 'Slow mornings'] },
    { id: 'vineyard-lunch', title: 'Vineyard terraces and farmhouse lunch', cat: 'Food', district: 'Vale do Sol', duration: 'Full day', tags: ['Food and markets', 'Hiking and viewpoints'] },
    { id: 'pastelaria-crawl', title: 'Old town pastelaria crawl', cat: 'Food', district: 'Vela Old Town', duration: '2 hours', tags: ['Food and markets', 'Slow mornings'] },
    { id: 'old-town-supper', title: 'Old town lane supper', cat: 'Food', district: 'Vela Old Town', duration: 'Evening', tags: ['Food and markets', 'Nightlife'] },
    { id: 'festival-lanterns', title: 'Festival night under the lanterns', cat: 'Culture', district: 'Largo do Carmo', duration: 'Evening', tags: ['Nightlife', 'History and culture'] },
    { id: 'lighthouse-fort', title: 'Lighthouse fort walk', cat: 'Culture', district: 'Ponta da Vela', duration: 'Half day', tags: ['History and culture', 'Hiking and viewpoints'] },
    { id: 'tile-workshop', title: 'Azulejo tile painting workshop', cat: 'Culture', district: 'Rua das Flores', duration: '2.5 hours', tags: ['History and culture', 'Slow mornings'] },
    { id: 'ridge-hike', title: 'Sunset ridge hike in Serra da Vela', cat: 'Outdoors', district: 'Serra da Vela', duration: 'Half day', tags: ['Hiking and viewpoints', 'Beach and swim'] },
    { id: 'eucalyptus-cycle', title: 'Eucalyptus trail cycle', cat: 'Outdoors', district: 'North valley', duration: 'Half day', tags: ['Hiking and viewpoints', 'Slow mornings'] },
    { id: 'night-swim', title: 'Night swim and stargazing', cat: 'Outdoors', district: 'Praia Funda', duration: 'Evening', tags: ['Beach and swim', 'Nightlife'] }
  ];

  // Experience filters
  var expGrid = document.getElementById('exp-grid');
  if (expGrid) {
    var expCards = Array.from(expGrid.querySelectorAll('.exp-card'));
    var catChips = Array.from(document.querySelectorAll('[data-cat-filter]'));
    var expCount = document.getElementById('exp-count');
    var expEmpty = document.getElementById('exp-empty');
    function applyCat(value) {
      var shown = 0;
      expCards.forEach(function (card) {
        var match = value === 'All' || card.dataset.cat === value;
        card.hidden = !match;
        if (match) shown += 1;
      });
      catChips.forEach(function (chip) { chip.setAttribute('aria-pressed', String(chip.dataset.catFilter === value)); });
      expCount.textContent = 'Showing ' + shown + ' of ' + expCards.length + ' experiences';
      expEmpty.hidden = shown !== 0;
      expGrid.hidden = shown === 0;
    }
    catChips.forEach(function (chip) {
      chip.addEventListener('click', function () { applyCat(chip.dataset.catFilter); });
    });
    var resetExp = document.querySelector('[data-reset-exp]');
    if (resetExp) resetExp.addEventListener('click', function () { applyCat('All'); });
    applyCat('All');
  }

  // Trip planner
  var plannerForm = document.getElementById('planner-form');
  if (plannerForm) {
    var lengthRadios = Array.from(plannerForm.querySelectorAll('input[name="length"]'));
    var paceRadios = Array.from(plannerForm.querySelectorAll('input[name="pace"]'));
    var interestBoxes = Array.from(plannerForm.querySelectorAll('input[name="interest"]'));
    var seasonSelect = document.getElementById('trip-season');
    var tripName = document.getElementById('trip-name');
    var tripEmail = document.getElementById('trip-email');
    var ticketTitle = document.getElementById('ticket-title');
    var ticketSub = document.getElementById('ticket-sub');
    var ticketInterests = document.getElementById('ticket-interests');
    var ticketBlocks = document.getElementById('ticket-blocks');
    var ticketShape = document.getElementById('ticket-shape');
    var itineraryDays = document.getElementById('itinerary-days');
    var itineraryNote = document.getElementById('itinerary-note');
    var tripStatus = document.getElementById('trip-status');
    var tripResult = document.getElementById('trip-result');
    var paceLabels = { easy: 'Easy pace', balanced: 'Balanced pace', full: 'Full pace' };
    var paceBlocks = { easy: 2, balanced: 3, full: 4 };
    var slotLabels = ['Morning', 'Afternoon', 'Evening', 'Sunset extra'];
    var seasonShort = {
      'Late spring (May to June)': 'Late spring',
      'High summer (July to August)': 'High summer',
      'Early autumn (September to October)': 'Early autumn',
      'Quiet winter (November to March)': 'Quiet winter'
    };

    function selectedLength() {
      var checked = lengthRadios.find(function (radio) { return radio.checked; });
      return Number(checked ? checked.value : 5);
    }
    function selectedPace() {
      var checked = paceRadios.find(function (radio) { return radio.checked; });
      return checked ? checked.value : 'balanced';
    }
    function selectedInterests() {
      return interestBoxes.filter(function (box) { return box.checked; }).map(function (box) { return box.value; });
    }
    function buildPool(interests) {
      var scored = EXPERIENCES.map(function (exp, index) {
        var score = exp.tags.filter(function (tag) { return interests.indexOf(tag) !== -1; }).length;
        return { exp: exp, score: score, index: index };
      });
      scored.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.index - b.index;
      });
      return scored.map(function (item) { return item.exp; });
    }
    function buildItinerary(days, pace, interests) {
      var blocksPerDay = paceBlocks[pace] || 3;
      var pool = buildPool(interests);
      var cursor = 0;
      var plan = [];
      for (var d = 0; d < days; d++) {
        var items = [];
        for (var b = 0; b < blocksPerDay; b++) {
          if (d === 0 && b === 0) {
            items.push({ slot: slotLabels[b], title: 'Arrive in Vela, drop bags, and take a first walk along the harbour wall', meta: 'Vela Harbour / easy start', fixed: true });
          } else if (d === days - 1 && b === blocksPerDay - 1) {
            items.push({ slot: slotLabels[b], title: 'Slow breakfast, final swim, and transfer to the airport', meta: 'Praia Funda / depart at your own pace', fixed: true });
          } else if (cursor < pool.length) {
            var exp = pool[cursor++];
            items.push({ slot: slotLabels[b], title: exp.title, meta: exp.district + ' / ' + exp.duration, fixed: false });
          } else {
            items.push({ slot: slotLabels[b], title: 'Free block: swim, nap, or ask us for a swap', meta: 'Your time / no booking needed', fixed: true });
          }
        }
        plan.push({ day: d + 1, items: items });
      }
      return plan;
    }
    function blockCount(plan) {
      return plan.reduce(function (sum, day) { return sum + day.items.length; }, 0);
    }
    function renderItinerary(plan) {
      itineraryDays.innerHTML = '';
      plan.forEach(function (day) {
        var card = document.createElement('article');
        card.className = 'planner-day';
        var head = document.createElement('div');
        head.className = 'planner-day__head';
        var heading = document.createElement('h3');
        heading.textContent = 'Day ' + day.day;
        var tag = document.createElement('span');
        tag.textContent = day.items.length + ' blocks';
        head.appendChild(heading);
        head.appendChild(tag);
        card.appendChild(head);
        day.items.forEach(function (item) {
          var row = document.createElement('div');
          row.className = 'itinerary-block' + (item.fixed ? ' is-fixed' : '');
          var slot = document.createElement('span');
          slot.className = 'itinerary-slot';
          slot.textContent = item.slot;
          var info = document.createElement('div');
          var title = document.createElement('strong');
          title.textContent = item.title;
          var meta = document.createElement('em');
          meta.textContent = item.meta;
          info.appendChild(title);
          info.appendChild(meta);
          row.appendChild(slot);
          row.appendChild(info);
          card.appendChild(row);
        });
        itineraryDays.appendChild(card);
      });
    }
    function currentPlan() {
      return buildItinerary(selectedLength(), selectedPace(), selectedInterests());
    }
    function updatePlanner() {
      var days = selectedLength();
      var pace = selectedPace();
      var interests = selectedInterests();
      var season = seasonShort[seasonSelect.value] || seasonSelect.value;
      var plan = currentPlan();
      ticketTitle.textContent = days + ' days in Vela';
      ticketSub.textContent = paceLabels[pace] + ' / ' + season;
      ticketInterests.textContent = interests.length ? interests.join(', ') : 'None selected yet';
      ticketBlocks.textContent = blockCount(plan) + ' stops';
      ticketShape.textContent = pace === 'full' ? 'Arrival swim, big days, slow finish' : pace === 'easy' ? 'Arrival swim, long lunches, slow finish' : 'Arrival swim, one free afternoon, slow finish';
      itineraryNote.textContent = pace === 'easy' ? 'Easy pace: two blocks a day with long lunches in between.' : pace === 'full' ? 'Full pace: four blocks a day. Leave room for a nap on day three.' : 'Balanced pace: three blocks a day with room to breathe.';
      renderItinerary(plan);
    }
    function renderResult(result) {
      tripResult.hidden = false;
      tripResult.innerHTML = '<div class="trip-result__inner"><p class="vv-label">Itinerary saved / ' + result.reference + '</p>' +
        '<h2>' + result.days + ' days in Vela, saved for ' + result.name + '.</h2>' +
        '<p>Your <strong>' + result.paceLabel + '</strong> trip for <strong>' + result.season + '</strong> has <strong>' + result.blocks + ' stops</strong> across ' + result.days + ' days.</p>' +
        '<p>Interests: ' + result.interests.join(', ') + '. A copy is stored on this device and we will send it to ' + result.email + '.</p></div>';
    }
    plannerForm.addEventListener('input', updatePlanner);
    plannerForm.addEventListener('change', updatePlanner);
    plannerForm.addEventListener('submit', function (event) {
      event.preventDefault();
      tripStatus.classList.remove('is-error');
      var interests = selectedInterests();
      if (!tripFormValid()) return;
      if (!interests.length) {
        tripStatus.textContent = 'Pick at least one interest so we can shape the days around you.';
        tripStatus.classList.add('is-error');
        interestBoxes[0].focus();
        return;
      }
      var days = selectedLength();
      var pace = selectedPace();
      var plan = currentPlan();
      var digest = 0;
      var combined = tripName.value + tripEmail.value + days + pace + interests.join('');
      for (var i = 0; i < combined.length; i++) digest = (digest + combined.charCodeAt(i) * (i + 3)) % 9000;
      var result = {
        reference: 'VV-2026-' + String(1000 + digest),
        days: days,
        pace: pace,
        paceLabel: paceLabels[pace],
        season: seasonSelect.value,
        interests: interests,
        blocks: blockCount(plan),
        name: tripName.value.trim(),
        email: tripEmail.value.trim()
      };
      Site.storage.set('vela-trip', result);
      renderResult(result);
      tripStatus.textContent = 'Itinerary saved on this device. Nothing is booked or charged.';
      Site.toast('Itinerary saved: ' + result.reference);
      tripResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    function tripFormValid() {
      if (!plannerForm.checkValidity()) {
        tripStatus.textContent = 'Add your name and a valid email so we can save and send the itinerary.';
        tripStatus.classList.add('is-error');
        plannerForm.reportValidity();
        return false;
      }
      return true;
    }
    updatePlanner();
    var saved = Site.storage.get('vela-trip', null);
    if (saved && saved.reference) renderResult(saved);
  }
})();
