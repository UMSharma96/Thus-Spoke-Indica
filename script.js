// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.masthead-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('is-open');
      var expanded = nav.classList.contains('is-open');
      toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  // Archive filter chips
  var chips = document.querySelectorAll('.filter-chip');
  var rows = document.querySelectorAll('.index-row[data-category]');
  var countEl = document.querySelector('.archive-count');

  function applyFilter(category) {
    var visible = 0;
    rows.forEach(function (row) {
      var match = category === 'all' || row.getAttribute('data-category') === category;
      row.hidden = !match;
      if (match) visible++;
    });
    if (countEl) {
      countEl.textContent = visible + (visible === 1 ? ' essay' : ' essays') + (category === 'all' ? ' in the index' : ' in this pillar');
    }
  }

  if (chips.length && rows.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('is-active'); });
        chip.classList.add('is-active');
        applyFilter(chip.getAttribute('data-filter'));
      });
    });
  }
});
