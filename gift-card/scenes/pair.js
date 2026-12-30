(function () {
  'use strict';

  var OUT = 'cubic-bezier(.16,1,.3,1)';
  var SETTLE = 'cubic-bezier(.34,1.3,.5,1)';
  var SOFT = 'cubic-bezier(.45,0,.2,1)';
  var IN = 'cubic-bezier(.6,0,.85,.3)';

  function words(text) {
    return text.split(' ').map(function (word) {
      return '<span class="word-mask"><span class="word">' + word + '</span></span>';
    }).join(' ');
  }

  function lines(list) {
    return list.map(function (text) {
      return '<span class="line">' + words(text) + '</span>';
    }).join(' ');
  }

  // Petals drift down the two side margins only, clear of the words.
  var petals = [40, 985, 12, 1020, 70, 955].map(function (x, i) {
    return '<span class="petal" aria-hidden="true" style="left:' + x + 'px" data-i="' + i + '"></span>';
  }).join('');

  var html = '<div class="background velvet"></div>' + petals +
    '<div class="copy">' +
      '<p class="eyebrow" data-copy>Valentine Special</p>' +
      '<h1 class="lead" data-copy>' + lines(['Bring someone', 'you love.']) + '</h1>' +
      '<div class="save" data-copy><p class="both">You both save</p> <p class="ten">10%</p></div>' +
      '<p class="who" data-copy>' + lines(['Your sweetheart, your best friend,', 'your mom.']) + '</p>' +
      '<p class="book" data-copy>Book ahead for two.</p>' +
      '<p class="dates" data-copy>February 1-28, 2027</p>' +
      '<p class="combine" data-copy>' + lines(['Can be combined with VIP,', 'gift cards and bonus cards.']) + '</p>' +
      '<div class="logo"><img src="assets/deluxe_logo_gold_cream.png" alt="Deluxe Nail Spa"></div>' +
    '</div>';

  ZenShow.register({
    id: 'pair',
    seconds: 10,
    until: '2027-02-28',
    html: html,
    enter: function (el, api) {
      function show(selector, frames, delay, duration, easing) {
        api.animate(el.querySelector(selector), frames,
          { delay: delay, duration: duration, easing: easing || OUT, fill: 'backwards' });
      }
      var up = [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'translateY(0)' }];
      function rise(selector, delay) {
        el.querySelectorAll(selector + ' .word').forEach(function (word, i) {
          api.animate(word, [{ transform: 'translateY(115%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
            { delay: delay + i * 90, duration: 900, easing: OUT, fill: 'backwards' });
        });
      }
      api.animate(el.querySelector('.background'), [{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }],
        { duration: 10000, easing: 'linear', fill: 'both' });
      show('.eyebrow', [{ opacity: 0, transform: 'scale(1.15)' }, { opacity: 1, transform: 'scale(1)' }], 600, 900);
      rise('.lead', 800);
      show('.both', up, 1700, 700);
      show('.ten', [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1)' }], 2100, 900, SETTLE);
      rise('.who', 3100);
      show('.book', up, 3900, 700);
      show('.dates', up, 4200, 700);
      show('.combine', up, 4600, 700);
      show('.logo', [{ opacity: 0 }, { opacity: 1 }], 1200, 900);

      // Gold light sweeps across the number twice, then it breathes.
      [3000, 6800].forEach(function (delay) {
        api.animate(el.querySelector('.ten'), [{ backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0' }],
          { delay: delay, duration: 1600, easing: SOFT });
      });
      api.animate(el.querySelector('.save'), [{ transform: 'scale(1)' }, { transform: 'scale(1.035)' }],
        { delay: 3200, duration: 1800, easing: SOFT, direction: 'alternate', iterations: Infinity });

      el.querySelectorAll('.petal').forEach(function (petal) {
        var i = Number(petal.getAttribute('data-i'));
        api.animate(petal, [
          { transform: 'translate(0,-120px) rotate(0deg)' },
          { transform: 'translate(' + (i % 2 ? -50 : 50) + 'px,2040px) rotate(' + (i % 2 ? -420 : 420) + 'deg)' }
        ], { delay: -i * 1700, duration: 9000 + i * 500, iterations: Infinity, easing: 'linear' });
      });

      api.animate(el.querySelector('.copy'), [
        { opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-30px)' }
      ], { delay: 9300, duration: 400, easing: IN, fill: 'forwards' });
    }
  });
})();
