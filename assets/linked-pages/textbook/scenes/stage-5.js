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
  let girl = n === 'girl',
    lord = n === 'lord',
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
const fur = '#e97a23',
  stripe = '#99401b',
  rope = '#f7bc59';
const catFace =
  P('M-33 -12L-31 -45L-9 -25H11L32 -45L32 -7Z', fur) +
  P('M-27 -32L-15 -23L-26 -16M26 -32L14 -23L25 -16', '#fbac89') +
  E(0, 0, 34, 29, fur) +
  P('M-14 -26L-9 -13L-6 -28L0 -12L6 -28L10 -13L15 -26Z', stripe) +
  E(0, 12, 22, 14, cream) +
  repeat(2, (j) =>
    at(
      j ? 14 : -14,
      -2,
      id('eye' + j, E(0, 0, 6, 7, '#d7e87a') + E(0, 0, 3, 6, ink) + E(1, -2, 1.5, 1.5, 'white'))
    )
  ) +
  P('M-6 7H6L0 13Z', ink) +
  L('M-12 12L-43 8M-13 16L-41 21M12 12L43 8M13 16L41 21', cream, 1.8);
const cat = at(
  430,
  664,
  id(
    'cat',
    G(
      'class="paper"',
      G(
        'filter="url(#grain)"',
        id(
          'tail',
          L('M-29 -33Q-73 -41 -69 -83T-90 -106', fur, 14) + L('M-73 -101Q-80 -112 -90 -106', cream, 14)
        ) +
          repeat(4, (j) =>
            at(
              [-32, -17, 13, 29][j],
              -34,
              id('paw' + j, L('M0 0V27', j % 2 ? fur : stripe, 13) + E(2, 30, 10, 5, cream))
            )
          ) +
          E(-3, -43, 44, 29, fur) +
          P('M-29 -66L-22 -48L-17 -70L-5 -49L-3 -72L7 -54L10 -69Z', stripe) +
          E(26, -43, 14, 25, cream) +
          at(29, -80, id('catHead', catFace))
      )
    )
  )
);
const gem =
  P('M-47 -12L-47 -93L-5 -147L43 -99L43 -11L0 0Z', '#4d319d') +
  P('M-47 -93L-5 -147L43 -99L1 -78Z', '#e69af9') +
  P('M-47 -93L1 -78L0 0L-47 -12Z', '#9551ce') +
  P('M-5 -147L1 -78L43 -99Z', '#be6fe7') +
  L('M-46 -14V-93L-5 -146L42 -99L1 -78L-46 -93M1 -78L-5 -146M1 -78V-3', '#f8caff', 2);
const star = P('M0 -32L6 -6L27 0L6 6L0 32L-6 6L-27 0L-6 -6Z', cream);
const table = G(
  'class="paper"',
  repeat(2, (j) =>
    at(
      j ? 793 : 566,
      492,
      P('M-18 0H18L11 157H-11Z', '#6b321f') + L('M-8 27V145', '#a5502c', 6) + L('M-14 146H14', gold, 5)
    )
  ) +
    P('M513 480H846V505H513Z', '#8a4229') +
    L('M519 480H840', '#fac471', 9) +
    L('M535 506H825', '#472535', 6)
);
const glow =
  '<defs><radialGradient id="halo"><stop stop-color="#fff58a" stop-opacity=".88"/><stop offset="1" stop-color="#ffad31" stop-opacity="0"/></radialGradient></defs>';
const lamp = at(
  296,
  541,
  id(
    'lamp',
    E(28, -64, 90, 90, 'url(#halo)') +
      L('M-25 -24Q-19 -100 0 -105Q19 -100 25 -24', '#623029', 6) +
      P('M-33 -34Q-28 20 35 -16L49 -48L14 -31Z', '#d58427') +
      L('M-29 -32H22L45 -46', gold, 6) +
      id(
        'fire',
        P('M40 -43Q18 -63 39 -94Q39 -78 52 -70Q61 -54 40 -43', '#ff8b12') +
          P('M41 -44Q28 -54 42 -73Q55 -53 41 -44', cream)
      )
  )
);
const roll = G(
  'class="paper"',
  P('M-34 -14H34V14H-34Z', cream) +
    E(34, 0, 5, 14, '#cd9252') +
    L('M0 -14V14', wine, 8) +
    E(0, 5, 8, 8, '#bf3824')
);
const envoy = id('envoy', person('lord', 976, 619, 1.22, cream, '#c27644', '#472c29', true));
$('stage').innerHTML =
  glow +
  id('behind', '') +
  envoy +
  person('boy', 245, 636, 0.94, '#168798', '#ebb277', '#522622') +
  lamp +
  at(910, 520, id('letter', roll)) +
  E(680, 650, 163, 16, '#35173255') +
  table +
  at(683, 478, id('crystal', G('class="paper"', G('filter="url(#grain)"', gem)))) +
  cat;
const notes = [
  ['Legatus [Romanus] adest.', 'A Roman ambassador is here.'],
  ['Antrum [vastum] est.', 'The cave is vast.'],
  ['Gemma [magna] est.', 'The gem is large.'],
  ['[Multae] gemmae sunt.', 'There are many gems.'],
  ['Puer [bonus] felem pascit.', 'The good boy feeds the cat.'],
  ['Ecce gemma [nova]!', 'Look, a new gem!'],
  ['Cur [tanta] est gemma?', 'Why is the gem so big?'],
  ['Funis [longus] est.', 'The rope is long.'],
  ['Gemma [parva] est.', 'The gem is small.'],
  ['Antrum [altum] est.', 'The cave is deep.'],
  ['[Legatus] litteras habet.', 'The ambassador has a letter.'],
  ['Puer in [antro] est.', 'The boy is in a cave.'],
  ['Puer verbum [discit].', 'The boy learns a word.'],
  ['Legatus litteras [mittit].', 'The ambassador sends a letter.'],
  ['Puer [sine lucerna] est.', 'The boy is without a lamp.'],
  ['Feles [sub mensa] est.', 'The cat is under the table.'],
  ['Feles [pro mensa] est.', 'The cat is in front of the table.'],
  ['Gemma [ante oculos] pueri est.', 'The gem is before the boy’s eyes.'],
  ['Feles [hic] est.', 'The cat is here.'],
  ['[Ubi] est feles?', 'Where is the cat?']
];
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
  if (i < 10) {
    const stem = words[i][0].split(',')[0].slice(0, -2);
    $('entry').firstElementChild.textContent = ['us', 'a', 'um'].map((e) => stem + e).join(', ');
  }
  function zoom(n, values, t, d = 0) {
    motion(n, { transform: values.map((v) => 'scale(' + v + ')') }, t, d);
  }
  function sparkle(x, y, k = 1) {
    fx.insertAdjacentHTML(
      'beforeend',
      repeat(5, (j) =>
        at(
          x + Math.cos(j * 1.257) * 75 * k,
          y + Math.sin(j * 1.257) * 65 * k,
          id('shine' + j, star),
          0.57 * k
        )
      )
    );
    for (let j = 0; j < 5; j++)
      motion(
        'shine' + j,
        { opacity: [0, 1, 0], transform: ['scale(.2)', 'scale(1)', 'scale(.2)'] },
        1200,
        j * 220,
        3
      );
  }
  function speech(x, y, s, w) {
    return at(
      x,
      y,
      P('M-' + w / 2 + ' -46h' + w + 'v75H12L-6 51L-9 29H-' + w / 2 + 'Z', cream) +
        '<text text-anchor="middle" font-size="42" fill="' +
        wine +
        '" y="6">' +
        s +
        '</text>'
    );
  }
  function pointer(x, y) {
    fx.insertAdjacentHTML(
      'beforeend',
      at(x, y, id('pointer', P('M-11 -84H11V-38H32L0 0L-32 -38H-11Z', gold)))
    );
    motion('pointer', { transform: ['translateY(-25px)', 'translateY(0)', 'translateY(-25px)'] }, 1000, 0, 4);
  }
  function catWalk(y) {
    path(
      'cat',
      [
        [0, 0],
        [124, y / 2],
        [245, y]
      ],
      1850,
      240
    );
    for (let j = 0; j < 4; j++) {
      let v = j % 2 ? 25 : -25;
      tilt('paw' + j, [0, v, -v, 0], 460, 240, 4, '0px 0px');
    }
    tilt('tail', [0, 24, 0], 930, 0, 4, '-29px -33px');
  }
  function path(n, pts, t, d = 0) {
    motion(n, { transform: pts.map(([x, y]) => 'translate(' + x + 'px,' + y + 'px)') }, t, d);
  }
  function widthLine(vertical) {
    let line = vertical
      ? 'M574 359L574 70M556 94L574 70L592 94M556 335L574 359L592 335'
      : 'M178 272H1022M213 249L178 272L213 295M987 249L1022 272L987 295';
    fx.innerHTML = id('line', L(line, '#361832', 12) + L(line, gold, 6));
    motion(
      'line',
      { transform: [vertical ? 'scaleY(.02)' : 'scaleX(.02)', 'scale(1)'] },
      1700,
      0,
      1,
      vertical ? '574px 70px' : '600px 272px'
    );
  }
  switch (i) {
    case 0:
      show(
        id(
          'standard',
          at(
            1080,
            610,
            L('M0 0V-414', '#834328', 12) +
              E(0, -417, 16, 16, gold) +
              P('M-79 -386H79V-248L0 -281L-79 -248Z', wine) +
              L('M-86 -390H86', gold, 11) +
              '<text text-anchor="middle" font-weight="bold" font-size="43" fill="#ffda72" y="-317">SPQR</text>'
          )
        )
      );
      rise('standard');
      light('lord');
      break;
    case 1:
      widthLine(false);
      break;
    case 2:
    case 6:
    case 8:
      zoom('crystal', [1, i === 8 ? 0.29 : i === 2 ? 1.94 : 2.75], 1800, 200);
      light('crystal');
      if (i === 6) {
        show(id('wow', speech(295, 312, 'Tanta!', 180)));
        rise('wow', 1350);
        tilt('boyHead', [0, -22, -22, 0], 3800, 0, 1, '0px -185px');
      }
      break;
    case 3:
      fx.innerHTML = repeat(10, (j) =>
        at(
          535 + j * 32,
          478,
          id('g' + j, G('transform="rotate(' + (j - 4.5) * 4 + ')"', gem)),
          0.38 + 0.27 * Math.sin(j * 2) ** 2
        )
      );
      for (let j = 0; j < 10; j++) zoom('g' + j, [0, 1], 580, j * 180);
      break;
    case 4:
      light('boy');
      tilt('boyL', [0, 28, 0], 1600);
      fx.innerHTML = id(
        'fish',
        at(195, 554, P('M-30 0Q0 -32 27 0Q0 30 -30 0M-22 0L-46 -20V18Z', '#9ddfeb') + E(13, -4, 4, 4, ink))
      );
      path(
        'fish',
        [
          [0, 0],
          [115, -186],
          [232, -172],
          [318, 109]
        ],
        1600
      );
      tilt('catHead', [0, 0, 30, 0, 30, 0], 2700, 1300, 1, '-15px 25px');
      tilt('tail', [0, 21, 0], 800, 0, 5, '-29px -33px');
      break;
    case 5:
      fx.innerHTML = at(787, 478, id('newGem', G('style="filter:hue-rotate(245deg)"', gem)), 0.69);
      zoom('newGem', [0, 1.12, 1], 1300);
      sparkle(787, 419, 0.85);
      break;
    case 7:
      fx.innerHTML =
        '<path id="cord" d="M188 710Q257 670 340 710T505 710T670 710T835 710T1000 710" stroke="#fac46a" stroke-width="13" stroke-linecap="round" fill="none" stroke-dasharray="900 900"/>';
      motion('cord', { strokeDashoffset: ['900', '0'] }, 2500);
      break;
    case 9:
      widthLine(true);
      break;
    case 10:
      light('envoy');
      tilt('lordL', [0, -113, -81, -113, 0], 2100, 0, 2);
      pointer(973, 292);
      break;
    case 11:
      fx.innerHTML =
        '<path id="arch" d="M307 398 Q165 10 586 79 Q979 93 877 398" fill="none" stroke="#8dfff2" stroke-width="9" stroke-linecap="round" stroke-dasharray="1250 1250"/>';
      motion('arch', { strokeDashoffset: ['1250', '0'], opacity: [0, 1, 1, 0.3] }, 3300);
      sparkle(568, 350, 0.58);
      break;
    case 12:
      show(id('teach', speech(923, 233, 'gemma', 201)) + id('learn', speech(295, 306, 'gemma!', 214)));
      rise('teach');
      rise('learn', 1550);
      light('crystal');
      tilt('boyHead', [0, 16, 0], 600, 1840, 2, '0px -185px');
      break;
    case 13:
      path(
        'letter',
        [
          [0, 0],
          [-89, -153],
          [-295, -264],
          [-511, -157],
          [-715, 37]
        ],
        2600,
        350
      );
      tilt('lordR', [0, -70, 0], 1030);
      light('letter');
      break;
    case 14:
      motion('lamp', { opacity: [1, 0] }, 860, 380);
      $('behind').innerHTML = id('dark', P('M0 0H1200V800H0Z', '#06042399'));
      motion('dark', { opacity: [0, 1] }, 860, 380);
      light('boy');
      break;
    case 15:
    case 16:
      catWalk(i === 15 ? -33 : 57);
      light('cat');
      break;
    case 17:
      motion(
        'crystal',
        {
          transform: [
            'translate(0,0)',
            'translate(-174px,-136px) scale(.7)',
            'translate(-342px,-9px) scale(.55)'
          ]
        },
        2200
      );
      light('crystal');
      break;
    case 18:
    case 19:
      if (i === 19) {
        show(id('where', speech(309, 309, 'Ubi?', 149)));
        rise('where');
        motion('cat', { opacity: [0, 1] }, 680, 1760);
      }
      pointer(451, 513);
      if (i === 19) motion('pointer', { opacity: [0, 1] }, 450, 2050);
      light('cat');
      tilt('catHead', [0, 16, -15, 0], 1700, i === 19 ? 1900 : 0, 2, '0px 0px');
      break;
  }
}
words.forEach(([word], i) => {
  let b = document.createElement('button');
  b.lang = 'la';
  b.innerHTML = word.split(',')[0].replace(/(\+ .*)/, '<span>$1</span>');
  b.onclick = () => play(i);
  b.setAttribute('aria-pressed', 'false');
  document.querySelector('nav').append(b);
});
$('again').onclick = () => play(selected);
