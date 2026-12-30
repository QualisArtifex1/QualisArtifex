const $ = (id) => document.getElementById(id),
  G = (attrs, s) => '<g ' + attrs + '>' + s + '</g>',
  at = (x, y, s, k = 1) => G('transform="translate(' + x + ' ' + y + ') scale(' + k + ')"', s),
  P = (d, c) => '<path d="' + d + '" fill="' + c + '"/>',
  E = (x, y, r, h, c) =>
    '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + h + '" fill="' + c + '"/>',
  L = (d, c, w) =>
    '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>',
  id = (n, s) => G('id="' + n + '"', s),
  repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const ink = '#352022',
  cream = '#fff2cb',
  gold = '#ffbe38',
  wine = '#951e32',
  green = '#236142',
  shadow = '#632f2055';
function person(n, x, y, k, dress, skin, hair, flip = false) {
  let girl = n === 'girl' || n === 'mother',
    lord = n === 'lord' || n === 'judge',
    beard = n === 'man' || n === 'sea',
    long = girl || lord || n === 'sea';
  let arm = (side) =>
    G(
      'transform="scale(' + side + ' 1)"',
      id(
        n + (side === 1 ? 'R' : 'L'),
        L('M32 -156L47 -117L54 -84', skin, 17) +
          E(54, -82, 10, 13, skin) +
          P('M24 -178Q45 -175 54 -139L28 -132Z', dress)
      )
    );
  let body =
    repeat(2, (i) =>
      at(
        i ? 17 : -19,
        0,
        id(
          n + 'leg' + i,
          L('M0 -97L0 -12', skin, 20) +
            P('M-11 -15L9 -15Q29 -12 23 -2H-12Z', ink) +
            L('M-10 -23L9 -30M-9 -36L9 -25', ink, 4)
        )
      )
    ) +
    (girl ? E(-31, -235, 20, 20, hair) + P('M-37 -222L-47 -166L-7 -186Z', hair) : '') +
    arm(-1) +
    P(
      'M-34 -173L-12 -182H14L36 -168L32 -122L48 ' +
        (long ? -24 : -72) +
        ' Q0 ' +
        (long ? -12 : -59) +
        ' -47 ' +
        (long ? -25 : -71) +
        ' L-32 -128Z',
      dress
    ) +
    P(
      'M-32 -154L-19 -122L-32 ' +
        (long ? -21 : -69) +
        'L-47 ' +
        (long ? -25 : -71) +
        'L-32 -128Z M4 -120L24 ' +
        (long ? -20 : -68) +
        'L6 ' +
        (long ? -19 : -66) +
        'Z',
      '#43142a35'
    ) +
    L('M-32 -127Q0 -120 32 -127', lord ? wine : '#6e3421', 9) +
    E(5, -124, 7, 7, gold) +
    arm(1) +
    (lord
      ? P('M-34 -175Q-20 -180 -14 -181Q5 -138 37 -132L45 -89Q-15 -109 -34 -175', wine) +
        L('M-27 -173Q-8 -127 38 -112', gold, 4)
      : '') +
    L('M0 -197V-178', skin, 24) +
    id(
      n + 'Head',
      E(-3, -220, 37, 39, hair) +
        P('M-22 -227Q-20 -248 25 -237L32 -220L40 -210L32 -208Q32 -179 13 -182L-17 -193Z', skin) +
        E(-16, -211, 9, 10, skin) +
        P('M-24 -211L-30 -236Q-2 -274 35 -242L26 -231L15 -236L-6 -221L-6 -209L-13 -218Z', hair) +
        id(n + 'Eye', E(18, -218, 3.3, 4.6, ink)) +
        L('M13 -226L22 -227', hair, 3) +
        id(n + 'Smile', L('M17 -201Q22 -197 29 -201', ink, 2.3)) +
        (beard ? P('M-9 -211Q8 -190 33 -198Q37 -171 15 -166Q-11 -173 -9 -211', hair) : '') +
        (girl ? E(-17, -202, 4, 6, gold) + L('M-34 -245L-19 -254', gold, 6) : '')
    );
  return at(
    x,
    y,
    E(0, 0, 70, 10, shadow) + id(n, G('class="paper"', G('filter="url(#grain)"', body))),
    (flip ? '-' : '') + k + ' ' + k
  );
}
const X = [255, 505, 908],
  Y = [chapter === 17 ? 567 : 626, 684, 618],
  K = roles.map((r) => (r === 'boy' ? 0.87 : r === 'girl' ? 0.94 : 1.13));
const navy = '#163e58',
  brown = '#74321d',
  red = '#cc3624',
  sky = '#47bdd9',
  gray = '#73677a',
  white = '#fffdf3';
const textAt = (s, y = 10, c = wine, size = 36) =>
  '<text text-anchor="middle" y="' + y + '" font-size="' + size + '" fill="' + c + '">' + s + '</text>';
const bar = (x, y, w, h, c) => P('M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'Z', c);
const spin = (d, s) => G('transform="rotate(' + d + ')"', s);
const object = {
  mirror:
    E(0, 0, 74, 94, gold) +
    E(0, 0, 66, 86, '#bef3ff') +
    G('transform="translate(0,214) scale(-1 1)"', '<use href="#boyHead"/>'),
  mouth: E(0, 0, 7, 8, ink),
  mountain: P('M-143 83L0 -102L143 83Z', gray) + P('M-64 -20L0 -102L60 -25L23 -36L2 -7L-26 -32Z', white),
  rock:
    P('M-63 28L-55 -14L-20 -51L42 -32L65 20L32 39H-27Z', gray) +
    P('M-55 -14L-20 -51L42 -32L-8 -9Z', '#b9afbd') +
    P('M-8 -9L42 -32L65 20L27 33Z', '#423e57'),
  coin:
    E(0, 0, 31, 31, '#b26012') +
    E(0, -4, 28, 28, gold) +
    E(0, -4, 20, 20, '#de8b17') +
    textAt('I', 6, cream, 30),
  apple:
    E(-10, 0, 23, 30, wine) +
    E(10, 0, 23, 30, red) +
    L('M0 -18L-5 -44', brown, 5) +
    P('M0 -34Q20 -63 41 -41Q28 -22 0 -34', green),
  heart: P('M0 51C-118 -33 -24 -82 0 -36C30 -87 116 -29 0 51', red),
  roll:
    bar(-63, -43, 126, 86, '#ffdfa4') +
    repeat(2, (j) => L('M' + (j ? 62 : -62) + ' -49v98', brown, 12)) +
    repeat(4, (j) => at(-43, -25 + j * 16, L('M0 0h' + (j === 3 ? 52 : 86), brown, 4))),
  cup: P('M-34 -34H34L23 31H-23Z', '#b44c24') + E(0, -34, 34, 9, sky) + L('M-26 8h52', gold, 7),
  ball:
    E(0, 0, 39, 39, red) +
    P('M-38 -8Q0 31 33 -21Q47 -1 32 21Q-8 44 -38 6Z', cream) +
    E(-12, -20, 9, 7, '#ff9879'),
  flame:
    P('M0 40Q-63 24 -36 -45L-21 -17Q-6 -47 -8 -96Q27 -64 21 -24L40 -46Q57 35 0 40', red) +
    P('M0 39Q-27 22 3 -39Q10 -10 23 4Q25 34 0 39', gold),
  star: P('M0 -43L10 -10L41 0L10 10L0 43L-10 10L-41 0L-10 -10Z', gold),
  shield:
    E(0, 0, 57, 77, gold) +
    E(0, 0, 51, 70, wine) +
    P('M0 -59L12 -9L43 0L12 12L0 59L-12 12L-43 0L-12 -9Z', gold) +
    E(0, 0, 16, 16, brown),
  sword:
    L('M0 32V78', brown, 13) +
    P('M-12 34V-60L0 -93L12 -60V34Z', white) +
    P('M0 -93L12 -60V34H0Z', '#8194ad') +
    L('M-30 35H30', gold, 10),
  flag:
    L('M0 -149V132', brown, 9) +
    bar(-50, -121, 100, 114, wine) +
    L('M-58 -122H58', gold, 9) +
    E(0, -145, 12, 12, gold) +
    textAt('SPQR', -61, cream, 27),
  tree: L('M0 10V110', brown, 20) + P('M-90 55L-38 -20H-62L0 -130L64 -20H38L90 55Z', green),
  flower:
    L('M0 94V0', green, 8) + repeat(8, (j) => spin(j * 45, E(0, -30, 15, 25, red))) + E(0, 0, 19, 19, gold),
  boat:
    P('M-113 -35Q0 0 113 -35L73 21H-68Z', brown) +
    L('M0 -129V-14', ink, 7) +
    P('M-80 -116H77Q102 -77 74 -43Q0 -65 -76 -43Q-47 -80 -80 -116', cream) +
    bar(-9, -106, 18, 47, wine),
  house:
    bar(-79, -42, 158, 104, '#fbe0aa') +
    P('M-109 -38L0 -115L109 -38Z', red) +
    bar(-19, -7, 38, 69, brown) +
    repeat(2, (j) => bar(j ? 39 : -64, -17, 25, 34, navy)),
  tent:
    P('M-118 72L0 -104L118 72Z', wine) + P('M-75 72L0 -104L75 72Z', cream) + P('M-40 72L0 -50L40 72Z', brown),
  horn:
    P('M-14 -79Q-124 -42 -63 32Q12 90 56 -14L80 -3L75 -68L6 -49L28 -33Q13 26 -41 3Q-83 -36 -14 -79', gold) +
    L('M-25 -83L-6 -74', brown, 9),
  bed:
    bar(-127, -29, 254, 49, wine) +
    repeat(2, (j) => bar(j ? 113 : -127, -65, 15, 130, brown)) +
    E(-69, -35, 43, 18, cream) +
    L('M-112 6H111', gold, 6),
  gate:
    bar(-100, -105, 200, 215, '#cd8351') +
    P('M-56 110V-17A56 56 0 0 1 56 -17V110Z', ink) +
    repeat(5, (j) => bar(j * 42 - 100, -132, 32, 35, '#d99b64')),
  scroll: bar(-40, -16, 80, 32, cream) + bar(-6, -18, 12, 36, wine) + E(0, 12, 10, 10, red),
  drop: P('M0 -67Q-73 45 0 45Q73 45 0 -67', red),
  sun: E(0, 0, 53, 53, gold) + repeat(12, (j) => spin(j * 30, L('M0 -65V-87', gold, 8))),
  moon: E(0, 0, 62, 62, cream) + E(-22, -22, 13, 13, '#e3c9a4') + E(25, 20, 17, 17, '#edd6ab'),
  bowls: bar(-70, -12, 140, 12, bronzeColor()) + P('M-69 0Q0 115 69 0Z', brown),
  arrow: P('M-10 -90H10V-35H33L0 0L-33 -35H-10Z', wine),
  cross: L('M-40 -40L40 40M40 -40L-40 40', red, 14),
  laurel: repeat(2, (j) =>
    G(
      'transform="scale(' + (j ? 1 : -1) + ' 1)"',
      L('M0 52Q-78 16 -36 -46', green, 6) +
        repeat(6, (k) =>
          at(-35 - 16 * Math.sin(k * 0.64), -45 + 16 * k, spin(-47, E(0, 0, 8, 19, '#68a438')))
        )
    )
  ),
  helm:
    P('M-48 20Q-51 -55 0 -49Q52 -46 49 19Z', gold) +
    P('M-47 -21Q-4 -83 47 -23L65 -37Q0 -116 -62 -41Z', wine) +
    L('M-54 17H51', '#9e551b', 10),
  fish: P('M-42 0Q0 -60 61 0Q0 56 -42 0L-75 28V-28Z', sky) + E(32, -5, 5, 5, ink),
  wolf:
    P(
      'M-75 13L-103 -47L-56 -13H26L43 -75L58 -47L77 -63L73 -24L106 -12L94 3L58 7L43 59H25L21 20H-30L-59 59H-75L-56 12Z',
      gray
    ) + E(65, -24, 5, 5, gold),
  horse:
    P(
      'M-92 0L-118 62L-125 18L-93 -26H14L56 -105L83 -121L81 -95L122 -48L102 -30L63 -52L49 11L71 80H52L25 18H-34L-63 79H-82L-70 14Z',
      '#934222'
    ) +
    E(80, -76, 5, 5, ink) +
    bar(-60, -27, 69, 34, wine),
  scales:
    L('M0 -80V70M-80 70H80M-98 -51H98', brown, 10) +
    repeat(2, (j) =>
      at(j ? 80 : -80, 0, L('M-36 20L0 -51L36 20', gold, 4) + P('M-38 20H38Q0 86 -38 20', gold))
    ),
  wave:
    P('M-132 22Q-64 34 -19 -15Q37 -70 95 -20Q30 -37 44 5Q68 41 132 18V47H-132Z', '#1286a9') +
    L('M-132 22Q-64 34 -19 -15Q37 -70 95 -20', white, 8),
  hand: P(
    'M-31 53V28L-67 -16Q-66 -32 -48 -22L-29 -8V-60Q-23 -73 -13 -60V-23V-73Q-4 -87 5 -73V-26V-65Q16 -76 23 -63V-21V-45Q34 -54 41 -44L35 17L23 53Z',
    '#efac73'
  ),
  book: bar(-72, -51, 144, 105, brown) + bar(-63, -42, 126, 86, '#9f622e') + L('M-34 16L40 -34', cream, 6),
  torch: L('M0 0V115', brown, 14),
  leaf: P('M-60 43Q-65 -62 64 -54Q57 50 -60 43', green) + L('M-67 51L40 -37', gold, 4)
};
function bronzeColor() {
  return gold;
}
object.torch += object.flame;
object.medal = object.coin + object.laurel;
object.helmet = object.helm;
object.lamp = object.flame + at(0, 37, object.bowls, 0.7);
object.box =
  bar(-56, -47, 112, 96, brown) +
  bar(-51, -41, 102, 82, '#c97a32') +
  L('M-46 39L46 -39M-46 -39L46 39', brown, 8);
object.gift = object.box + bar(-7, -50, 14, 102, wine) + bar(-56, -6, 112, 12, wine);
object.cloud = E(0, 0, 110, 40, gray) + E(-29, -25, 52, 45, gray) + E(43, -24, 45, 37, gray);
object.bolt = P('M26 -101L-51 4H-6L-42 100L60 -26H9Z', gold);
object.crowd = repeat(9, (j) =>
  at(
    (j % 5) * 78 - 145,
    Math.floor(j / 5) * 65,
    person('extra' + j, 0, 0, 0.53, [green, wine, navy, cream][j % 4], '#cd864e', ink, j % 2)
  )
);
function mount() {
  const parts = repeat(4, (j) =>
    at(
      j < 2 ? -86 + j * 23 : 59 + (j - 2) * 22,
      533,
      id(
        'hoof' + j,
        P('M-16 -11H17L11 58L6 116H-13L-8 54Z', j % 2 ? '#a74d24' : '#653522') +
          P('M-13 103H7L22 122H-18Z', ink)
      )
    )
  );
  return at(
    255,
    0,
    E(0, 657, 164, 15, shadow) +
      G(
        'class="paper"',
        P('M-84 495Q-144 468 -149 555T-185 616Q-126 649 -120 567Q-118 520 -73 524', ink) +
          parts +
          P(
            'M-108 519Q-105 471 -52 483L58 485Q85 352 130 374L101 518Q83 580 -11 554Q-104 584 -108 519',
            '#a54c24'
          ) +
          P('M51 485Q78 349 134 373L120 399L78 480Z', ink) +
          P('M78 477L112 380L125 350L135 381L157 360L153 395L194 449L180 472L123 443L98 501Z', '#b05a2f') +
          E(147, 411, 6, 6, ink) +
          L('M132 385L112 441L175 466L188 445', brown, 6) +
          L('M177 459Q103 533 59 470', brown, 5) +
          bar(-76, 484, 105, 48, wine) +
          L('M-70 522H21', gold, 5) +
          L('M-26 488L20 514L-3 591', '#ba6c42', 26) +
          P('M-17 574H8L30 598H-21Z', ink)
      )
  );
}
if (chapter === 10 || chapter === 20) {
  const loop =
    'M10 0H66C96 0 107 21 102 49C92 112 40 147 -30 140C-110 132 -160 69 -152 -11C-145 -89 -87 -131 -12 -133L28 -134';
  const bronzeTube =
    L(loop, '#421f16', 24) +
    L(loop, '#ac5922', 19) +
    L(loop, '#eb992d', 13) +
    at(-1, -3, L(loop, '#ffdf75', 5));
  const brace =
    L('M-146 45H103', '#3a211b', 16) +
    L('M-146 44H103', '#97481d', 11) +
    L('M-144 41H100', '#e5903f', 3) +
    L('M30 44H81', '#5c2918', 13) +
    repeat(6, (k) => at(34 + k * 8, 45, L('M-2 -6L2 5', '#d58242', 3)));
  const ferrule = (x, y, angle) =>
    at(
      x,
      y,
      spin(
        angle,
        bar(-7, -15, 14, 30, '#522417') + bar(-4, -13, 8, 26, '#e49322') + bar(-4, -11, 8, 6, '#fff2a0')
      )
    );
  const bell = at(
    3,
    -133,
    spin(
      -9,
      P('M0 -12C41 -12 77 -19 123 -61L123 61C77 20 41 12 0 12Z', '#502615') +
        P('M0 -9C41 -9 85 -20 121 -54L121 54C85 20 41 9 0 9Z', '#cf7022') +
        P('M0 -8Q73 -7 120 -51L120 10Q76 1 0 4Z', '#ffbd40') +
        P('M5 -6Q83 -16 112 -40L113 -27Q68 -9 5 -2Z', '#fff5ac') +
        P('M32 8Q89 14 121 31L121 48Q88 19 32 8', '#8f3916') +
        ferrule(22, 0, 0) +
        E(123, 0, 25, 64, '#542517') +
        E(124, 0, 22, 60, '#ffcf51') +
        E(126, 0, 17, 53, '#af5221') +
        E(129, -3, 13, 47, '#4b2119') +
        P('M123 -43Q143 -22 132 29Q140 -7 123 -43', brown)
    )
  );
  object.horn = G(
    'class="paper"',
    brace +
      bronzeTube +
      ferrule(101, 46, 9) +
      ferrule(-146, 45, -15) +
      ferrule(-105, 110, 37) +
      ferrule(-112, -99, -43) +
      bell +
      L('M1 0H22', brown, 14) +
      L('M3 -1H24', '#fff2a0', 6) +
      L('M3 -8V8', brown, 6)
  );
}
function scene() {
  return (
    (chapter === 10
      ? bar(604, 630, 235, 17, brown) + bar(621, 646, 16, 52, brown) + bar(805, 646, 16, 52, brown)
      : '') +
    (chapter === 20
      ? bar(623, 615, 163, 14, brown) + bar(629, 628, 14, 87, brown) + bar(766, 628, 14, 87, brown)
      : '') +
    (chapter === 14 || chapter === 16
      ? G(
          'class="paper"',
          bar(606, chapter === 14 ? 548 : 652, 221, 18, brown) +
            repeat(2, (j) =>
              bar(622 + j * 173, chapter === 14 ? 564 : 666, 16, chapter === 14 ? 102 : 52, brown)
            )
        )
      : '') +
    roles
      .map((n, j) =>
        id(
          'a' + j,
          person(
            n,
            X[j],
            Y[j],
            K[j],
            [
              ['#157577', '#d14927', '#692b62'],
              ['#9b253a', '#196fa0', '#367355'],
              ['#614d8a', '#b54224', '#1d746c']
            ][chapter % 3][j],
            ['#ba6c42', '#eda66e', '#ca7847'][j],
            [ink, '#6a331d', '#412328'][j],
            j === 2
          ) +
            (chapter === 17 && j === 0 ? mount() : '') +
            (n === 'guard'
              ? at(X[j], Y[j] - 270, object.helm, 0.86) + at(X[j] - 40, Y[j] - 105, object.shield, 0.8)
              : '')
        )
      )
      .join('') +
    (chapter === 19
      ? bar(774, 552, 271, 118, brown) + bar(762, 542, 295, 19, gold) + at(905, 607, object.laurel, 0.81)
      : '') +
    initial
      .split(';')
      .filter(Boolean)
      .map((line, j) => {
        let [n, x, y, k] = line.split(' ');
        return id('p' + j, at(x, y, object[n], k || 1));
      })
      .join('')
  );
}
$('stage').innerHTML = id('behind', '') + id('art', scene());
const names = ['boy', 'girl', 'lord'],
  fx = $('fx');
let selected = -1;
function play(i) {
  selected = i;
  document.getAnimations().forEach((a) => a.cancel());
  document.querySelectorAll('.lit').forEach((el) => el.classList.remove('lit'));
  document.querySelectorAll('nav button').forEach((el, j) => {
    el.setAttribute('aria-pressed', i === j);
    if (i === j) el.classList.add('done');
  });
  $('again').disabled = false;
  $('entry').innerHTML = '<span lang=la>' + words[i][0] + '</span><small>' + words[i][1] + '</small>';
  $('story').innerHTML =
    '<span lang=la>' +
    notes[i][0].replace(/\[(.*?)\]/g, '<strong>$1</strong>') +
    '</span>' +
    (notes[i][1] ? '<small>' + notes[i][1] + '</small>' : '');
  fx.innerHTML = '';
  $('art').innerHTML = scene();
  $('behind').innerHTML = '';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function motion(n, frames, duration = 1000, delay = 0, count = 1, origin = '0px 0px') {
    let el = $(n);
    el.style.transformOrigin = origin;
    let a = el.animate(frames, { duration, delay, iterations: count, easing: 'ease-in-out', fill: 'both' });
    if (reduced) {
      a.pause();
      a.currentTime = delay + duration * 0.5;
    }
  }
  function show(s) {
    fx.innerHTML = s;
    motion('fx', { opacity: [0, 1, 1, 1, 1, 1, 1, 0] }, 5500);
  }
  function light(n) {
    $(n).classList.add('lit');
  }
  function wave(n, d = 0) {
    light(n);
    motion(
      n + 'R',
      { transform: ['rotate(0)', 'rotate(-125deg)', 'rotate(-95deg)', 'rotate(-132deg)', 'rotate(0)'] },
      1700,
      d,
      2,
      '32px -157px'
    );
  }
  function rise(n, d = 0) {
    motion(n, { transform: ['translateY(50px)', 'translateY(0)'], opacity: [0, 1] }, 650, d);
  }
  function label(x, y, t, n) {
    return at(
      x,
      y,
      id(
        n,
        P('M-63 -40H63V17H9L0 31L-9 17H-63Z', wine) +
          '<text fill="white" font-size="42" text-anchor="middle" y="1">' +
          t +
          '</text>'
      )
    );
  }
  function tilt(n, angles, t, d = 0, k = 1, o = '32px -157px') {
    motion(n, { transform: angles.map((v) => 'rotate(' + v + 'deg)') }, t, d, k, o);
  }
  function move(n, x, y, t, d = 0) {
    motion(n, { transform: ['translate(0,0)', 'translate(' + x + 'px,' + y + 'px)'] }, t, d);
  }
  let m = words[i][0].match(/, ([a-z]+)is [mfn]\./);
  if (m) $('entry').insertAdjacentHTML('beforeend', '<small>Stem · ' + m[1] + '-</small>');
  const bubble = (s) => {
    let w = Math.max(60, s.length * 11 + 14);
    return P('M-' + w + ' -47H' + w + 'V31H12L0 49L-10 31H-' + w + 'Z', cream) + textAt(s);
  };
  let serial = 0;
  function put(art, x, y, k = 1, back = false) {
    let n = 'v' + serial++;
    (back ? $('behind') : fx).insertAdjacentHTML('beforeend', id(n, at(x, y, art, k)));
    return n;
  }
  function pop(n, d, t = 650) {
    motion(n, { transform: ['translateY(30px)', 'translateY(0)'], opacity: [0, 1] }, t, d);
  }
  function pulse(n, d) {
    light(n);
    motion(n, { opacity: [1, 0.45, 1] }, 810, d, 3);
  }
  function walk(j, dx, dy, t, d) {
    move('a' + j, dx, dy, t, d);
    for (let k = 0; k < 2; k++) {
      let v = k ? 26 : -26;
      tilt(roles[j] + 'leg' + k, [0, v, -v, 0], t / 4, d, 4, '0px -89px');
    }
  }
  for (let cmd of notes[i][2].split(';')) {
    let [op, a, b, c, e, f, g, h] = cmd.trim().split(' '),
      j = +a,
      r = roles[j],
      u = 'a' + j,
      d = +b || 0;
    switch (op) {
      case 'testimony': {
        const scroll =
          bar(327, 47, 805, 416, '#ffedbc') +
          P('M327 384Q728 353 1132 384V463H327Z', '#ddae6b') +
          repeat(2, (j) =>
            at(
              j ? 1132 : 327,
              0,
              L('M0 25V486', brown, 24) +
                L('M-3 32V480', gold, 6) +
                E(0, 29, 19, 12, bronzeColor()) +
                E(0, 482, 19, 12, bronzeColor())
            )
          ) +
          P('M329 330L270 385L329 371Z', '#ffedbc');
        const fighter = person('assailant', 445, 406, 1.1, wine, '#bd7845', ink);
        const victim = person('victim', 780, 406, 1.1, navy, '#d68b53', '#633425', true);
        fx.innerHTML = id(
          'account',
          scroll +
            E(802, 407, 71, 10, shadow) +
            id('fallShadow', E(914, 412, 155, 16, shadow)) +
            id('stride', fighter) +
            id('fall', victim.replace(/<ellipse[^>]+>/, ''))
        );
        $('assailantR').insertAdjacentHTML(
          'beforeend',
          at(54, -82, id('blade', at(0, -41, object.sword, 0.78) + E(0, 0, 10, 11, '#bd7845')))
        );
        for (const who of ['victim', 'assailant'])
          $(who + 'Smile').innerHTML = L('M17 -199L28 -199', ink, 2.4);
        $('victimHead').insertAdjacentHTML(
          'beforeend',
          id('closedEye', L('M13 -217Q18 -214 24 -218', ink, 3))
        );
        function beat(name, frames, ms, delay = 0, origin = '0px 0px', easing = 'ease-in-out') {
          const el = $(name);
          el.style.transformOrigin = origin;
          const animation = el.animate(frames, { duration: ms, delay, fill: 'both', easing });
          if (reduced) {
            animation.pause();
            animation.currentTime = delay + ms;
          }
        }
        beat('account', { opacity: [0, 1] }, 480);
        beat('guardHead', { transform: ['rotate(0)', 'rotate(-14deg)', 'rotate(0)'] }, 1900);
        beat(
          'stride',
          {
            transform: [
              'translateX(0)',
              'translateX(49px)',
              'translateX(76px)',
              'translateX(111px)',
              'translateX(59px)'
            ],
            offset: [0, 0.43, 0.66, 0.78, 1]
          },
          2450,
          540,
          '0px 0px',
          'linear'
        );
        for (let k = 0; k < 2; k++) {
          let v = k ? 23 : -23;
          tilt('assailantleg' + k, [0, v, -v, 0], 630, 590, 2, '0px -87px');
        }
        beat(
          'assailantR',
          {
            transform: [0, -31, -18, -74, -74, -22].map((v) => 'rotate(' + v + 'deg)'),
            offset: [0, 0.31, 0.58, 0.77, 0.82, 1]
          },
          2340,
          590,
          '32px -156px',
          'linear'
        );
        beat(
          'blade',
          {
            transform: [136, 132, 125, 164, 164, 134].map((v) => 'rotate(' + v + 'deg)'),
            offset: [0, 0.31, 0.58, 0.77, 0.82, 1]
          },
          2340,
          590,
          '0px 0px',
          'linear'
        );
        beat(
          'victimR',
          { transform: ['rotate(0)', 'rotate(-45deg)', 'rotate(0)'] },
          1080,
          1600,
          '32px -156px'
        );
        beat(
          'fall',
          {
            transform: [
              'translate(0,0) rotate(0)',
              'translate(12px,-4px) rotate(12deg)',
              'translate(18px,-14px) rotate(46deg)',
              'translate(12px,-27px) rotate(90deg)'
            ],
            offset: [0, 0.29, 0.68, 1]
          },
          1070,
          2370,
          '780px 406px',
          'ease-in'
        );
        beat('victimEye', { opacity: [1, 0] }, 145, 2530);
        beat('closedEye', { opacity: [0, 1] }, 145, 2530);
        beat('fallShadow', { opacity: [0, 1] }, 480, 2960);
        beat(
          'victimL',
          { transform: ['rotate(0)', 'rotate(-22deg)', 'rotate(0)'] },
          820,
          2490,
          '32px -156px'
        );
        break;
      }

      case 'blow': {
        $(chapter === 20 ? 'p3' : 'p0').style.display = 'none';
        $('boyR').style.display = 'none';
        const skin = '#eda66e',
          sleeve = chapter === 20 ? '#b54224' : '#196fa0';
        const grasp = E(0, 0, 11, 12, skin) + L('M-5 -6l8 1M-6 -1l9 1M-5 4l8 1', '#c67941', 1.6);
        const instrument = id('brass', at(-59, -45, object.horn) + grasp);
        const lower = id('lower', L('M0 0L35 -20', skin, 15) + at(35, -20, instrument));
        const upper = id(
          'upper',
          L('M0 0L21 27', skin, 16) + P('M-12 -10Q-1 -23 18 -7L24 13L2 25Z', sleeve) + at(21, 27, lower)
        );
        fx.innerHTML =
          at(533, 548, upper) +
          repeat(3, (k) =>
            id(
              'echo' + k,
              at(
                654,
                358,
                spin(
                  81,
                  L(
                    'M-' +
                      (29 + k * 14) +
                      ' -' +
                      (31 + k * 25) +
                      'q' +
                      (29 + k * 14) +
                      ' -22 ' +
                      (58 + k * 28) +
                      ' 0',
                    wine,
                    7
                  )
                )
              )
            )
          );
        for (let k = 0; k < 3; k++)
          $('echo' + k).style.filter = 'drop-shadow(0 0 3px #fff4c4) drop-shadow(0 0 2px white)';
        if (chapter === 20) {
          $('a1').setAttribute('transform', 'translate(-49 0)');
          fx.innerHTML = at(-49, 0, fx.innerHTML);
        }
        $('brass').style.filter = 'drop-shadow(0 2px 1px #41271044)';
        const times = [0, 0.13, 0.33, 0.44, 0.62, 0.78, 0.93, 1];
        function joint(n, angles) {
          const a = $(n).animate(
            angles.map((v, k) => ({
              transform: 'rotate(' + v + 'deg)',
              offset: times[k],
              easing: 'ease-in-out'
            })),
            { duration: 5600, fill: 'both' }
          );
          $(n).style.transformOrigin = '0px 0px';
          if (reduced) {
            a.pause();
            a.currentTime = 2750;
          }
        }
        joint('upper', [10, 10, 0, 0, 0, 0, 10, 10]);
        joint('lower', [38, 38, 0, 0, 0, 0, 38, 38]);
        joint('brass', [-34, -34, 0, 0, 0, 0, -34, -34]);
        for (let k = 0; k < 3; k++) motion('echo' + k, { opacity: [0, 1, 1, 0] }, 759, 1930 + k * 145, 3);
        motion('boySmile', { opacity: [1, 0, 0, 1], offset: [0, 0.29, 0.8, 1] }, 5600);
        break;
      }

      case 'ride':
        for (let k = 0; k < 4; k++) {
          let z = k % 2 ? 26 : -26;
          tilt('hoof' + k, [0, z, -z, 0], 575, 0, 4, '0px 0px');
        }
        move('a0', +a, 0, 2300);
        tilt('manHead', [0, 8, 0], 470, 0, 5, '0px -185px');
        break;
      case 'lean':
        tilt('man', [0, 42, 0], 2100, 0, 1, '0px -54px');
        break;
      case 'song':
        for (let j = 0; j < 4; j++)
          motion(
            put(textAt(j % 2 ? '♫' : '♪', 0, wine, 65), 858, 351),
            { transform: ['translate(0,0)', 'translate(-233px,-173px)'], opacity: [0, 1, 1, 0] },
            2100,
            j * 540
          );
        break;
      case 'crossing':
        motion('a1', { opacity: [1, 0, 0] }, 480);
        move(put(person('far', 323, 224, 0.27, red, '#e29765', ink), 0, 0), 534, 0, 3600, 400);
        break;
      case 'statue':
        pop(
          put(
            bar(-66, 0, 132, 21, gray) + person('stone', 0, 0, 0.87, cream, '#cbb695', '#8e8079'),
            698,
            531
          ),
          420
        );
        break;
      case 'foot':
        tilt('boyleg1', [0, 60, 60, 0], 2500, 0, 1, '0px -74px');
        break;
      case 'pour':
        tilt('girlR', [0, -69, 0], 2900);
        $('p1').style.transformBox = 'fill-box';
        tilt('p1', [0, -89, -89, 0], 3100, 0, 1, 'center');
        motion(put(L('M722 587L684 582', sky, 9), 0, 0), { opacity: [0, 1, 1, 0] }, 1740, 730);
        pop(put(E(0, 0, 44, 7, wine), 671, 580), 1850);
        break;
      case 'breakrope':
        for (let k = 0; k < 2; k++) {
          let n = put(L('M0 0h96', '#964323', 11), 550 + 96 * k, 595);
          move(n, k ? 82 : -42, k ? 117 : -32, 630, 1050);
        }
        break;
      case 'sound':
        for (let k = 0; k < 3; k++)
          motion(
            put(L('M0 0q43 37 0 74', wine, 7), 1093 + k * 25, 550),
            { opacity: [0, 1, 0] },
            930,
            k * 224,
            4
          );
        break;

      case 'say':
        pop(
          put(b.replaceAll('_', ' ') ? bubble(b.replaceAll('_', ' ')) : '', X[j], Y[j] - K[j] * 260 - 92),
          +c || 0
        );
        break;
      case 'point':
        pop(put(object.arrow, +a, +b), +c || 0);
        break;
      case 'label':
        pop(put(bubble(a.replaceAll('_', ' ')), +b, +c), +e || 0);
        break;
      case 'mark':
        pulse(u, d);
        break;
      case 'wave':
        wave(r, d);
        break;
      case 'nod':
        tilt(r + 'Head', [0, 17, 0], 900, d, 3, '0px -184px');
        break;
      case 'look':
        tilt(r + 'Head', [0, -24, -24, 0], 3400, d, 1, '0px -185px');
        break;
      case 'turn':
        motion(r + 'Head', { transform: ['scaleX(1)', 'scaleX(-1)', 'scaleX(-1)', 'scaleX(1)'] }, 3600, d);
        break;
      case 'reach':
        tilt(r + 'R', [0, -66, -66, 0], 3300, d);
        break;
      case 'walk':
        walk(j, +b, +c || 0, +e || 2800, +f || 0);
        break;
      case 'shift':
        move(u, +b, +c, +e || 1200, +f || 0);
        break;
      case 'hide':
        motion(u, { opacity: [1, 0] }, 950, d);
        break;
      case 'enter':
        motion(
          u,
          { transform: ['translateX(' + b + 'px)', 'translateX(0)'], opacity: [0, 1] },
          1800,
          +c || 0
        );
        break;
      case 'jump':
        motion(u, { transform: ['translateY(0)', 'translateY(-70px)', 'translateY(0)'] }, 800, d, +c || 2);
        break;
      case 'shake':
        motion(u, { transform: ['translateX(-7px)', 'translateX(7px)', 'translateX(-7px)'] }, 200, d, 16);
        break;
      case 'sad':
        motion(r + 'Smile', { transform: ['scaleY(-1)', 'scaleY(-1)'] }, 100, d, 1, '22px -200px');
        tilt(r + 'Head', [0, 12, 12], 1500, d, 1, '0px -185px');
        motion(
          put(
            P('M0 -14Q-19 15 0 13Q19 15 0 -14', sky),
            X[j] + (j === 2 ? -1 : 1) * K[j] * 13,
            Y[j] - K[j] * 202
          ),
          { transform: ['translateY(0)', 'translateY(60px)'], opacity: [0, 1, 0] },
          1350,
          d + 600,
          3
        );
        break;
      case 'glow':
        pulse('p' + a, d);
        break;
      case 'take':
        move('p' + a, +b, +c, +e || 1800, +f || 0);
        break;
      case 'fade':
        motion('p' + a, { opacity: [1, 0] }, 900, d);
        break;
      case 'show':
        pop(put(object[a], b, c, e || 1), +f || 0);
        break;
      case 'fly':
        move(put(object[a], b, c, h || 1), +e, +f, +g || 2400, 0);
        break;
      case 'spin': {
        let n = put(object[a], b, c, e || 1);
        motion(n, { transform: ['translateY(0)', 'translateY(-33px)', 'translateY(0)'] }, 1100, 0, 3);
        break;
      }
      case 'night':
        motion(put(bar(0, 0, 1200, 800, '#131548ac'), 0, 0, 1, true), { opacity: [0, 1, 1, 0] }, 5300);
        break;
      case 'rain':
        for (let l = 0; l < 44; l++)
          motion(
            put(L('M0 0l-8 32', '#a4e5ff', 5), (l * 103) % 1250, -43),
            { transform: ['translate(0,0)', 'translate(-65px,850px)'] },
            1100,
            (l * 61) % 1050,
            4
          );
        break;
      case 'many':
        for (let z = 0; z < +b; z++) pop(put(object[a], +c + z * +e, +f, +g), z * 270);
        break;
      case 'line':
        motion(
          put(
            '<path d="M' +
              a +
              ' ' +
              b +
              'L' +
              c +
              ' ' +
              e +
              '" stroke="#91263a" stroke-width="9" pathLength="1" stroke-dasharray="1"/>',
            0,
            0
          ),
          { strokeDashoffset: ['1', '0'] },
          1900
        );
        break;
      case 'ring':
        motion(
          put(
            '<circle r="' +
              c +
              '" fill="none" stroke="#ffcf50" stroke-width="9" pathLength="1" stroke-dasharray="1"/>',
            a,
            b
          ),
          { strokeDashoffset: ['1', '0'] },
          1350,
          +e || 0
        );
        break;
      case 'visitor':
        pop(put(person('visitor', 701, 535, 0.72, green, '#cc7945', ink, true), 0, 0, 1, true), 300);
        break;
      case 'crowd':
        pop(put(object.crowd, 637, 466, 1, true), 0);
        break;
      case 'all':
        for (let k = 0; k < 3; k++) wave(roles[k], k * 350);
        break;
      case 'dim':
        motion(put(bar(0, 0, 1200, 800, '#1a1139cc'), 0, 0, 1, true), { opacity: [1, 0] }, 2600);
        break;
      case 'turnprop': {
        let n = $('p' + a);
        n.style.transformBox = 'fill-box';
        tilt('p' + a, [0, +b], +c || 1800, 0, 1, 'center');
        break;
      }
      default:
        throw Error(cmd);
    }
  }
}
words.forEach(([word], i) => {
  let b = document.createElement('button');
  b.lang = 'la';
  b.innerHTML = (
    chapter === 11 && i === 15 ? 'semel …' : word.split(',')[0].replace(/ f\. \(.*| \(acc\..*/, '')
  ).replace(/(\+ .*)/, '<span>$1</span>');
  b.onclick = () => play(i);
  b.setAttribute('aria-pressed', 'false');
  document.querySelector('nav').append(b);
});
$('again').onclick = () => play(selected);
