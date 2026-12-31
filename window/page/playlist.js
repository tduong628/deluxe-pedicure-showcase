/* Which picture plays on which screen on which day. No DOM here, so the tests can load it. */
(function (root) {
  'use strict';

  var SEASON_END = '2027-02-28'; // Valentine and Fall/Winter
  var GIFT_END = '2027-01-31';   // gift card pictures, same as the old upright show

  function pic(file, seconds, until) {
    return { file: file, seconds: seconds, until: until || null };
  }

  var valentine = pic('window_07_valentine.jpg', 11, SEASON_END);
  var SCREENS = {
    // Same order and holds as ../window/logic.js (Valentine shows twice).
    landscape: [
      pic('window_01_welcome.jpg', 7), pic('window_02_basic.jpg', 7), pic('window_03_lavender.jpg', 7),
      pic('window_04_greentea.jpg', 7), pic('window_05_ocean.jpg', 7), pic('window_06_honeyorange.jpg', 7),
      valentine,
      pic('window_08_pearl.jpg', 7), pic('window_09_rose.jpg', 7), pic('window_10_herbal.jpg', 7),
      pic('window_11_collagen.jpg', 7), pic('window_12_fall.jpg', 7, SEASON_END),
      valentine,
      pic('window_13_book.jpg', 7)
    ],
    // Same holds and end dates as the scenes in ../gift-card.
    upright: [
      pic('upright_01_title.png', 9, GIFT_END), pic('upright_02_pair.png', 10, SEASON_END),
      pic('upright_03_buy100.png', 10, GIFT_END), pic('upright_04_buy200.png', 11, GIFT_END),
      pic('upright_05_vip.png', 10, GIFT_END), pic('upright_06_today.png', 9, GIFT_END),
      pic('upright_07_close.png', 11, GIFT_END)
    ]
  };

  /* The ?date= override if well formed, otherwise the calendar day in New York. */
  function today(override, now) {
    if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return override;
    var o = {};
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(now).forEach(function (p) { o[p.type] = p.value; });
    return o.year + '-' + o.month + '-' + o.day;
  }

  /* Never empty: a screen with nothing unexpired shows the unexpired landscape pictures. */
  function playlist(screen, day) {
    function live(s) { return !s.until || day <= s.until; }
    var list = (SCREENS[screen] || SCREENS.landscape).filter(live);
    return list.length ? list : SCREENS.landscape.filter(live);
  }

  var api = { today: today, playlist: playlist };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Playlist = api;
})(this);
