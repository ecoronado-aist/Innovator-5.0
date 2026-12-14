'use strict';

const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
function setMenuOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', open);
}
toggle.addEventListener('click', () => setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', event => {
  if (event.matches) setMenuOpen(false);
});

const form = document.getElementById('inquiry-form');
if (form) {
const pathway = document.getElementById('pathway');
const panel = document.getElementById('draft-panel');
const status = document.getElementById('form-status');
const contact = 'coronadozuniga.enrique@aist.go.jp';
let currentDraft = '';

const requestedPathway = new URLSearchParams(window.location.search).get('pathway');
if (['short', 'residency'].includes(requestedPathway)) pathway.value = requestedPathway;

document.querySelectorAll('[data-pathway]').forEach(link => {
  link.addEventListener('click', () => {
    pathway.value = link.dataset.pathway;
    panel.hidden = true;
    status.textContent = 'Your preferred pathway has been selected. Complete your research interests and learning goals below.';
  });
});

// Editing any field makes a previously prepared draft stale. Generate it again
// before offering either the copy action or the email link.
form.addEventListener('input', event => {
  if (typeof event.target.setCustomValidity === 'function') event.target.setCustomValidity('');
  panel.hidden = true;
  status.textContent = '';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  // Whitespace alone is not a useful research inquiry.
  for (const field of form.querySelectorAll('[required]')) {
    field.setCustomValidity(field.value.trim() ? '' : 'Please complete this field.');
  }
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const labels = {
    short: 'Focused Research Stay (2–3 months)',
    residency: 'Research Residency (over 3 months)',
    exploring: 'Exploring the research stay options'
  };
  const selected = labels[data.get('pathway')];
  const subject = `Innovator 5.0 Hub inquiry — ${selected}`;
  const body = [
    'Dear Dr Coronado,',
    '',
    'I would like to discuss a possible Innovator 5.0 research stay.',
    '',
    `Name: ${data.get('name').trim()}`,
    `Preferred pathway: ${selected}`,
    `Approximate timing: ${data.get('timing').trim() || 'To be discussed'}`,
    '',
    'Social problem or research question:',
    data.get('interest').trim(),
    '',
    'Learning goals and intended achievements:',
    data.get('goals').trim(),
    '',
    'I would appreciate a conversation about research fit, supervision and the arrangements for a possible stay.',
    '',
    'Best regards,',
    data.get('name').trim()
  ].join('\n');
  currentDraft = `Subject: ${subject}\n\n${body}`;
  document.getElementById('draft-subject').textContent = `Subject: ${subject}`;
  document.getElementById('draft-body').textContent = body;
  document.getElementById('email-draft').href = `mailto:${contact}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById('copy-draft').textContent = 'Copy draft';
  panel.hidden = false;
  status.textContent = 'Your draft is ready below. Nothing has been sent.';
  panel.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
});

document.getElementById('copy-draft').addEventListener('click', async () => {
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(currentDraft);
    document.getElementById('copy-draft').textContent = 'Draft copied';
    status.textContent = 'Draft copied. Paste it into your email app and review it before sending.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.setStartBefore(document.getElementById('draft-subject'));
    range.setEndAfter(document.getElementById('draft-body'));
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Automatic copying is unavailable. The draft is selected; use your device’s copy command, or choose Open email draft.';
  }
});
}

// Both journeys remain readable without JavaScript. Enhance them into keyboard-
// accessible tabs only once the interaction is ready.
const journeyTabs = document.querySelector('.journey-tabs');
if (journeyTabs) {
  const tabs = [...journeyTabs.querySelectorAll('[role="tab"]')];
  const selectJourney = selected => {
    tabs.forEach(tab => {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      const target = document.getElementById(tab.getAttribute('aria-controls'));
      target.setAttribute('role', 'tabpanel');
      target.setAttribute('aria-labelledby', tab.id);
      target.tabIndex = 0;
      target.hidden = !active;
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectJourney(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      selectJourney(tabs[next]);
      tabs[next].focus();
    });
  });
  selectJourney(tabs[0]);
  journeyTabs.hidden = false;
}

if (document.getElementById('guide-title')) {
  let printDetails = [];
  window.addEventListener('beforeprint', () => {
    printDetails = [...document.querySelectorAll('details')].map(detail => [detail, detail.open]);
    printDetails.forEach(([detail]) => { detail.open = true; });
  });
  window.addEventListener('afterprint', () => {
    printDetails.forEach(([detail, wasOpen]) => { detail.open = wasOpen; });
    printDetails = [];
  });
}

const budgetForm = document.getElementById('budget-form');
if (budgetForm) {
  const total = document.getElementById('budget-total');
  const explanation = document.getElementById('budget-explanation');
  const fields = [...budgetForm.querySelectorAll('input')];
  const yen = new Intl.NumberFormat('en-JP', { style: 'currency', currency: 'JPY', maximumFractionDigits: 0 });
  const updateBudget = () => {
    if (fields.some(field => !field.validity.valid)) {
      total.textContent = 'Check your estimates';
      explanation.textContent = 'Use a stay of 0.25–36 months and non-negative cost estimates.';
      return;
    }
    const value = name => Number(budgetForm.elements.namedItem(name).value) || 0;
    const enteredCosts = fields.filter(field => field.name !== 'months' && field.value !== '');
    if (!enteredCosts.length) {
      total.textContent = 'Enter your estimates';
      explanation.textContent = 'Programme fee: ¥0. Living, travel and other costs have not yet been budgeted.';
      return;
    }
    const subtotal = value('months') * value('monthly') + value('travel') + value('other');
    if (!Number.isFinite(subtotal)) {
      total.textContent = 'Check your estimates';
      explanation.textContent = 'The entered amounts are too large to calculate.';
      return;
    }
    total.textContent = yen.format(subtotal);
    const missing = fields.filter(field => field.name !== 'months' && field.value === '').map(field => ({ monthly: 'monthly living costs', travel: 'travel', other: 'other one-off costs' })[field.name]);
    explanation.textContent = `Programme fee: ¥0. Based on ${value('months')} months. ${missing.length ? `Not yet budgeted: ${missing.join(', ')}.` : 'All cost categories have an entered estimate.'} This is your planning subtotal, not a programme quote.`;
  };
  budgetForm.addEventListener('input', updateBudget);
  budgetForm.addEventListener('submit', event => event.preventDefault());
  updateBudget();
  document.getElementById('budget-planner').hidden = false;
}

// Empty template fields stay visibly empty: no broken links, media requests or
// pretend play controls. Relative assets also work when opening the HTML file.
function showcaseURL(value) {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value.trim(), document.baseURI);
    return ['https:', 'http:', 'file:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

document.querySelectorAll('[data-publication-url]').forEach(entry => {
  const url = showcaseURL(entry.dataset.publicationUrl);
  if (!url) return;
  const link = entry.querySelector('.publication-link');
  link.href = url;
  link.hidden = false;
  entry.querySelector('.publication-link-pending').hidden = true;
});

document.querySelectorAll('.student-story[data-media-kind]').forEach(story => {
  const source = showcaseURL(story.dataset.mediaSrc);
  if (!source) return;
  const container = story.querySelector('.story-media');
  const placeholder = container.querySelector('.story-placeholder');
  const isVideo = story.dataset.mediaKind === 'video';
  const media = document.createElement(isVideo ? 'video' : 'img');
  media.className = isVideo ? 'story-video' : 'story-photo';
  if (isVideo) {
    media.controls = true;
    media.preload = 'none';
    media.playsInline = true;
    media.setAttribute('aria-label', story.dataset.mediaAlt || 'Student story video');
    const poster = showcaseURL(story.dataset.mediaPoster);
    if (poster) media.poster = poster;
    const captions = showcaseURL(story.dataset.mediaCaptions);
    if (captions) {
      const track = document.createElement('track');
      track.kind = 'captions';
      track.srclang = 'en';
      track.label = 'English';
      track.src = captions;
      track.default = true;
      media.append(track);
    }
    media.addEventListener('play', () => {
      document.querySelectorAll('.story-video').forEach(other => {
        if (other !== media) other.pause();
      });
    });
  } else {
    media.alt = story.dataset.mediaAlt || 'Student story photograph';
    media.loading = 'lazy';
    media.decoding = 'async';
  }
  media.addEventListener('error', () => {
    media.remove();
    placeholder.hidden = false;
    placeholder.querySelector('span').textContent = isVideo ? 'Video unavailable.' : 'Image unavailable.';
  });
  media.src = source;
  placeholder.hidden = true;
  container.append(media);
});

const stories = document.getElementById('story-carousel');
if (stories) {
  const slides = Array.from(stories.querySelectorAll('.student-story'));
  const controls = stories.querySelector('.story-navigation');
  const [previous, next] = controls.querySelectorAll('button');
  const status = controls.querySelector('[role="status"]');
  const narrow = window.matchMedia('(max-width: 767px)');
  let current = 0;

  function showStory(index) {
    const count = Math.min(slides.length, narrow.matches ? 1 : 2);
    const lastStart = slides.length - count;
    current = Math.max(0, Math.min(index, lastStart));
    slides.forEach((slide, i) => { slide.hidden = i < current || i >= current + count; });
    previous.disabled = current === 0;
    next.disabled = current === lastStart;
    controls.hidden = lastStart === 0;
    status.textContent = count === 1
      ? `Story ${current + 1} of ${slides.length}`
      : `Stories ${current + 1}–${current + count} of ${slides.length}`;
  }

  if (slides.length > 1) {
    previous.addEventListener('click', () => showStory(current - 1));
    next.addEventListener('click', () => showStory(current + 1));
    showStory(0);
    narrow.addEventListener('change', () => showStory(current));
  }
}

const carousel = document.querySelector('.experience-carousel');

if (carousel) {
  const slides = [...carousel.querySelectorAll('.experience-slide')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer;

  function updateRotation() {
    clearInterval(timer);
    if (reducedMotion.matches || document.hidden || slides.length < 2) return;
    timer = setInterval(() => {
      slides[current].hidden = true;
      current = (current + 1) % slides.length;
      slides[current].hidden = false;
    }, 10000);
  }

  reducedMotion.addEventListener('change', updateRotation);
  document.addEventListener('visibilitychange', updateRotation);
  updateRotation();
}
