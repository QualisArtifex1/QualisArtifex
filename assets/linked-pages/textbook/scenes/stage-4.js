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
const wood = '#6b301e',
  sea = '#127a94',
  foam = '#e4fbec',
  blue = '#10445c';
const wing = P('M0 0Q36 -2 74 -46Q73 -19 46 -8L62 -13Q53 5 28 8L42 9Q26 24 0 13Z', cream);
const sail = id(
  'canvas',
  G(
    'class="paper"',
    G(
      'filter="url(#grain)"',
      P('M390 119Q452 218 375 311Q597 253 829 311Q908 224 844 119Z', '#a21b30') +
        P('M405 125Q468 226 395 297Q601 244 813 297Q891 209 830 125Z', '#cb342b') +
        repeat(5, (j) => at(412 + 85 * j, 125, P('M0 0Q61 91 -5 159Q44 88 0 0', '#89193466'))) +
        L('M407 136H838M401 288Q597 238 820 289', gold, 5) +
        at(
          627,
          209,
          wing +
            G('transform="scale(-1 1)"', wing) +
            E(0, 0, 35, 35, gold) +
            E(0, 0, 27, 27, wine) +
            P('M0 -25L6 -6L24 0L6 6L0 25L-6 6L-24 0L-6 -6Z', cream)
        )
    )
  )
);
const rig =
  L('M215 468L605 88L949 461', wood, 4) +
  L('M605 76V563', wood, 18) +
  L('M365 117H865', wood, 12) +
  E(605, 70, 13, 13, gold) +
  id('flag', P('M605 71Q653 36 731 69L699 81L738 97Q671 81 605 105Z', wine)) +
  sail;
const hull = G(
  'class="paper"',
  G(
    'filter="url(#grain)"',
    P(
      'M160 411Q214 475 326 485L827 485Q957 488 1000 368Q1008 548 935 587L1025 587L977 616H346Q180 604 160 411',
      wood
    ) +
      P('M177 455Q295 550 962 487L909 591H325Q219 580 177 455', '#a94e24') +
      P('M198 482Q457 566 967 481L945 542Q529 606 232 537Z', '#155568') +
      L('M161 412Q187 343 233 395Q242 429 213 423M161 412Q220 535 816 491Q966 493 1000 368', wood, 19) +
      L('M161 408Q187 339 233 391Q242 425 213 419M160 405Q220 528 816 484Q966 486 1000 361', gold, 7) +
      L('M228 538Q444 600 939 544', gold, 6) +
      repeat(8, (j) =>
        at(318 + j * 73, 536 + 10 * Math.sin(j * 0.55), E(0, 0, 14, 14, wood) + E(0, 0, 9, 9, ink))
      ) +
      at(
        921,
        516,
        P('M-41 0Q-5 -34 37 -12Q1 24 -41 0', cream) + E(0, -5, 13, 13, ink) + E(4, -9, 4, 4, 'white')
      )
  )
);
const oars = repeat(8, (j) =>
  at(
    318 + j * 73,
    536 + 10 * Math.sin(j * 0.55),
    id(
      'oar' + j,
      L('M0 0L-76 95', '#54251d', 12) +
        L('M0 0L-76 95', '#d28841', 7) +
        P('M-52 57L-37 72L-85 124L-106 110Z', '#993e21') +
        L('M-62 88L-80 109', gold, 5)
    )
  )
);
const cast =
  person('man', 354, 508, 0.83, '#0c7173', '#c4723e', ink) +
  person('boy', 505, 518, 0.68, cream, '#eea86b', '#602d20', true) +
  person('sailor', 771, 512, 0.81, '#d34a25', '#af6038', ink, true);
function surf(y, color, k) {
  let edge = 'M-575 23' + repeat(6, () => 'q105 37 173 -20q72 -66 127 -27q-36 -6 -41 21q17 49 111 26');
  return at(
    0,
    y,
    G(
      'filter="url(#grain)"',
      P(edge + 'v210h-2220Z', color) +
        repeat(6, (j) =>
          at(-365 + j * 370, 0, P('M-180 31Q-100 53 -37 0Q38 -67 93 -23Q49 -38 -9 4Q-86 66 -180 31', foam))
        )
    ),
    k
  );
}
$('stage').innerHTML =
  id('behind', '') +
  id('ship', rig + cast + hull + oars) +
  id('waves', G('class="paper"', surf(646, '#0c7a8a', 1))) +
  id('front', G('class="paper"', surf(707, '#07516e', 1.16)));
const notes = [
  ['Malum [cadit].', 'The apple falls.'],
  ['Nauta “Salve!” [dicit].', 'The sailor says “Hello!”'],
  ['Nautae navem remis [agunt].', 'The sailors propel the ship with oars.'],
  ['Puer aquam [petit].', 'The boy asks for water.'],
  ['Romani hostes [vincunt].', 'The Romans conquer their enemies.'],
  ['Mercurius ad navem [venit].', 'Mercury arrives at the ship.'],
  ['Puer nautam [audit].', 'The boy hears the sailor.'],
  ['Puer responsum [scit].', 'The boy knows the answer.'],
  ['Nauta puerum cum [cura] spectat.', 'The sailor watches the boy with concern.'],
  ['[Unda] navem movet.', 'A wave rocks the ship.'],
  ['Haec est [poena] pueri.', 'This is the boy’s punishment.'],
  ['In terra est [silva].', 'There is a forest on land.'],
  ['Mercurius est [nuntius] deorum.', 'Mercury is the messenger of the gods.'],
  ['[Ventus] velum implet.', 'The wind fills the sail.'],
  ['[Proelium] in mari est.', 'There is a battle at sea.'],
  ['Navis in [periculo] est.', 'The ship is in danger.'],
  ['Nauta remigat. Puer [etiam] remigat.', 'The sailor rows. The boy rows too.'],
  ['Navis movetur [quod] ventus flat.', 'The ship moves because the wind blows.'],
  ['Puer audit [nec] dicit.', 'The boy listens and does not speak.'],
  ['Nauta puer[que] adsunt.', 'The sailor and the boy are here.']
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
  const say = (x, y, t, w = 185) =>
    at(
      x,
      y,
      G(
        'class="paper"',
        P('M-' + w / 2 + ' -43h' + w + 'v72H10L0 49L-9 29H-' + w / 2 + 'Z', cream) +
          '<text text-anchor="middle" font-family="Georgia" font-size="38" fill="' +
          wine +
          '" y="5">' +
          t +
          '</text>'
      )
    );
  function row(j, d = 0) {
    light('oar' + j);
    tilt('oar' + j, [0, -25, 15, 0], 1220, d, 3, '0px 0px');
  }
  function listen() {
    light('boy');
    tilt('boyHead', [0, -12, -12, 0], 3300, 0, 1, '0px -188px');
    fx.innerHTML = repeat(3, (j) => at(394 + j * 20, 340, id('sound' + j, L('M0 -15q16 18 0 36', cream, 7))));
    for (let j = 0; j < 3; j++) motion('sound' + j, { opacity: [0, 1, 0] }, 820, 220 * j, 4);
    motion('manSmile', { transform: ['scaleY(1)', 'scaleY(3)', 'scaleY(1)'] }, 550, 0, 6, '21px -201px');
  }
  function seaRoll() {
    motion(
      'waves',
      { transform: ['translate(-70px,0)', 'translate(0,-44px)', 'translate(70px,0)'] },
      1830,
      0,
      3
    );
    motion(
      'front',
      { transform: ['translate(0,0)', 'translate(-96px,-24px)', 'translate(0,0)'] },
      1830,
      0,
      3
    );
    motion(
      'ship',
      { transform: ['rotate(-3deg)', 'translateY(-32px) rotate(4deg)', 'rotate(-3deg)'] },
      1830,
      0,
      3,
      '605px 534px'
    );
  }
  function wind() {
    fx.innerHTML = repeat(3, (j) =>
      at(-260, 118 + j * 76, id('gust' + j, L('M0 0H198C262 0 233 -65 197 -40Q173 -21 208 -18', cream, 8)))
    );
    for (let j = 0; j < 3; j++) move('gust' + j, 1500, 0, 2450, j * 420);
    tilt('flag', [0, -8, 6, 0], 720, 0, 6, '605px 80px');
    motion(
      'canvas',
      { transform: ['scaleX(.95)', 'scaleX(1.13)', 'scaleX(1)'] },
      2070,
      640,
      2,
      '605px 119px'
    );
  }
  function mercury() {
    let hat = at(
      0,
      -239,
      P('M-49 8Q-4 -74 43 5Z', gold) +
        L('M-50 8H44', wood, 6) +
        at(-21, -12, G('transform="scale(-1 1)"', wing), 0.65) +
        at(23, -12, wing, 0.65)
    );
    let scroll = at(
      -60,
      -97,
      G(
        'transform="rotate(-24)"',
        P('M-16 -39H16V39H-16Z', cream) + L('M-16 1H16', wine, 10) + E(0, 4, 10, 10, gold)
      )
    );
    fx.innerHTML = id(
      'god',
      at(
        0,
        0,
        person('godMan', 0, 0, 1, '#19809a', '#e49a55', '#582c23', true).replace(/<ellipse[^>]+>/, '') +
          hat +
          scroll +
          at(18, -23, wing, 0.55) +
          at(-19, -17, wing, 0.46)
      )
    );
    motion(
      'god',
      {
        transform: [
          'translate(1320px,255px)',
          'translate(1030px,357px)',
          'translate(927px,414px)',
          'translate(927px,391px)',
          'translate(927px,411px)'
        ]
      },
      3800
    );
    tilt('godManL', [0, -71, 0], 1500, 800, 2);
    if (i === 12) light('godMan');
  }
  function combat() {
    motion('ship', { opacity: [1, 0, 0, 1], offset: [0, 0.015, 0.985, 1] }, 5600);
    const fleet = (j) =>
      G(
        'transform="translate(' + (j ? 1000 : 200) + ' 551) scale(' + (j ? '-' : '') + '.74 .74)"',
        L('M0 0V-340', wood, 13) +
          P('M-150 -310H126Q186 -198 127 -108Q0 -151 -151 -108Q-103 -219 -150 -310', j ? blue : wine) +
          at(-8, -211, wing + G('transform="scale(-1 1)"', wing) + E(0, 0, 20, 20, gold)) +
          repeat(5, (k) =>
            at(
              -113 + 51 * k,
              -23,
              E(0, -34, 21, 22, gold) +
                E(0, 0, 27, 27, j ? blue : wine) +
                E(0, 0, 12, 12, gold) +
                L('M14 -9L47 -79', wood, 5)
            )
          ) +
          P('M-206 -44Q0 21 198 -39L247 13H189L127 70H-109Z', wood) +
          L('M-192 -28Q0 30 196 -23', gold, 9)
      );
    show(
      id('red', fleet(0)) +
        id('blue', fleet(1)) +
        id(
          'clash',
          at(
            600,
            531,
            P(
              'M0 -105L20 -29L85 -72L41 -8L94 24L32 27L42 89L0 40L-56 89L-30 14L-101 1L-42 -22L-69 -87L-11 -41Z',
              gold
            )
          )
        )
    );
    $('fx').getAnimations()[0].effect.updateTiming({ easing: 'linear' });
    move('red', 229, 0, 1500, 700);
    move('blue', -229, 0, 1500, 700);
    motion('clash', { opacity: [0, 1, 0] }, 700, 1900);
    if (i === 4) {
      motion(
        'blue',
        {
          transform: [
            'translate(0,0)',
            'translate(-229px,0)',
            'translate(-229px,0)',
            'translate(-147px,460px) rotate(20deg)'
          ],
          offset: [0, 0.44, 0.55, 1]
        },
        3400,
        700,
        1,
        '800px 520px'
      );
      light('red');
    } else
      motion(
        'blue',
        { transform: ['translateX(0)', 'translateX(-229px)', 'translateX(-112px)', 'translateX(-229px)'] },
        4200,
        700
      );
  }
  switch (i) {
    case 0:
      show(
        id(
          'apple',
          at(
            465,
            452,
            E(-9, 0, 17, 21, wine) +
              E(7, 0, 17, 21, '#df391d') +
              L('M0 -15L-4 -34', wood, 4) +
              P('M-1 -23Q12 -46 32 -31Q20 -14 -1 -23', green)
          )
        ) +
          id(
            'splash',
            repeat(8, (j) =>
              at(446, 638, G('transform="rotate(' + (-70 + j * 20) + ')"', E(0, -47, 5, 16, foam)))
            )
          )
      );
      motion(
        'apple',
        {
          transform: [
            'translate(0,0)',
            'translate(-6px,12px)',
            'translate(-13px,68px)',
            'translate(-19px,195px)'
          ],
          opacity: [1, 1, 1, 0]
        },
        1280,
        760
      );
      motion('splash', { opacity: [0, 1, 0] }, 680, 1890);
      break;
    case 1:
      wave('man');
      show(id('hello', say(376, 249, 'Salve!')));
      rise('hello');
      break;
    case 2:
      for (let j = 0; j < 8; j++) row(j);
      break;
    case 3:
      wave('boy');
      show(
        id('ask', say(506, 291, 'Aquam, quaeso!', 309)) +
          id('water', at(400, 422, P('M-22 -23H22L15 23H-15Z', '#e4b267') + E(0, -23, 22, 7, '#1b98c1')))
      );
      rise('ask');
      move('water', 63, 25, 1100, 1550);
      break;
    case 4:
    case 14:
      combat();
      break;
    case 5:
    case 12:
      mercury();
      break;
    case 6:
    case 18:
      listen();
      if (i === 18) {
        fx.insertAdjacentHTML('beforeend', id('quiet', say(538, 290, '…', 99)));
        rise('quiet', 1400);
      }
      break;
    case 7:
      show(id('sum', say(339, 235, 'II + II = ?', 201)) + id('answer', say(518, 294, 'IV!', 109)));
      rise('sum');
      rise('answer', 1320);
      wave('boy', 1110);
      break;
    case 8:
      light('man');
      tilt('manHead', [0, 16, 16, 0], 3700, 0, 1, '0px -185px');
      tilt('manR', [0, -61, -61, 0], 3300);
      tilt('boyHead', [0, 24, 24, 0], 3600, 0, 1, '0px -185px');
      show(id('heart', at(428, 317, P('M0 25C-65 -10 -16 -47 0 -20C17 -47 63 -11 0 25', wine))));
      rise('heart');
      break;
    case 9:
      seaRoll();
      break;
    case 10:
      row(3, 900);
      light('boy');
      tilt('boyR', [0, -46, 0], 1220, 900, 3);
      show(id('more', say(345, 235, 'Iterum!', 176)));
      rise('more');
      break;
    case 11:
      show(
        repeat(9, (j) =>
          at(
            26 + j * 28,
            231 + j * 14,
            id(
              'pine' + j,
              L('M0 0V-72', wood, 7) +
                P(
                  'M-37 -9L-17 -35H-29L-12 -57H-21L0 -112L22 -57H13L28 -35H17L38 -9Z',
                  j % 2 ? '#226042' : '#54803a'
                )
            )
          )
        )
      );
      for (let j = 0; j < 9; j++) motion('pine' + j, { transform: ['scale(0)', 'scale(1)'] }, 820, j * 130);
      break;
    case 13:
      wind();
      break;
    case 15:
      move('ship', 127, -12, 3000);
      show(
        id(
          'alert',
          at(1110, 382, P('M0 -71L76 57H-76Z', wine) + L('M0 -30V10', cream, 13) + E(0, 33, 7, 7, cream))
        )
      );
      motion('alert', { opacity: [0, 1, 0] }, 1100, 900, 3);
      break;
    case 16:
      row(0);
      row(3, 1250);
      tilt('manR', [0, -48, 0], 1220, 0, 3);
      tilt('boyR', [0, -46, 0], 1220, 1250, 3);
      break;
    case 17:
      wind();
      move('ship', 103, 0, 2700, 1190);
      break;
    case 19:
      wave('man');
      wave('boy', 550);
      show(
        id('a', say(280, 240, 'nauta', 150)) +
          id(
            'b',
            at(
              547,
              276,
              P('M-112 -43H112V29H-29L-41 48L-50 29H-112Z', cream) +
                '<text font-size="42" x="-79" y="4" fill="#432013">puer<tspan id="q" fill="#991633" font-weight="bold">que</tspan></text>'
            )
          )
      );
      rise('a');
      rise('b', 510);
      motion('q', { opacity: [0, 1] }, 400, 1400);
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
