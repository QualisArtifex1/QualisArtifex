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
const crown =
  P('M-43 0L-50 -49L-22 -27L0 -62L23 -27L49 -49L42 0Z', gold) +
  L('M-41 -6H40', '#e19414', 7) +
  E(0, -23, 8, 10, wine);
const wood = '#a95127',
  dark = '#54291f',
  oak = '#d68541',
  bronze = '#e4a042',
  navy = '#163d56';
const stud = (x, y) => E(x, y, 6, 6, dark) + E(x - 1, y - 1, 4, 4, bronze);
const plank = (x, y, w, h, c) =>
  at(
    x,
    y,
    P('M0 0h' + w + 'v' + h + 'h-' + w + 'Z', c) +
      L('M1 1h' + (w - 2), '#f4b564', 2) +
      L('M0 ' + h + 'h' + w, dark, 3) +
      L('M16 ' + h * 0.44 + 'q' + w * 0.25 + ' 5 ' + w * 0.51 + ' 0', '#762d184d', 3) +
      stud(9, h / 2) +
      stud(w - 9, h / 2)
  );
const wheel =
  E(0, 0, 51, 51, dark) +
  E(0, 0, 45, 45, oak) +
  E(0, 0, 36, 36, '#78341e') +
  repeat(8, (j) => G('transform="rotate(' + 45 * j + ')"', L('M0 0V-36', bronze, 8) + stud(0, -41))) +
  E(0, 0, 16, 16, dark) +
  E(0, 0, 10, 10, gold);
const platform =
  E(862, 674, 266, 24, shadow) +
  plank(625, 576, 462, 38, wood) +
  repeat(2, (j) => at(704 + j * 302, 625, id('wheel' + j, wheel)));
const legs = repeat(4, (j) =>
  at(
    [707, 753, 939, 987][j],
    419,
    G(
      'transform="skewX(' + (j < 2 ? -7 : 7) + ')"',
      P('M-25 0H25L18 158H-18Z', j % 2 ? oak : dark) + plank(-21, 132, 42, 24, dark) + stud(0, 73)
    )
  )
);
const torso =
  P('M671 308H1010L1058 373L1011 463H691L648 391Z', dark) +
  repeat(5, (j) =>
    plank([678, 661, 652, 669, 688][j], 311 + j * 30, [331, 369, 398, 366, 327][j], 30, j % 2 ? wood : oak)
  ) +
  repeat(2, (j) =>
    at(714 + 278 * j, 306, P('M-11 0H11V160H-11Z', dark) + repeat(4, (k) => stud(0, 19 + k * 40)))
  );
const mane =
  P('M674 168L695 138L772 169L815 222L843 314H767Z', dark) +
  repeat(5, (j) => at(727 + j * 18, 165 + j * 27, P('M0 0L33 5L10 34Z', dark)));
const head =
  mane +
  P('M658 173L636 103L689 153L702 103L728 174L765 216L797 311H663L686 252L602 319L552 291L568 251Z', wood) +
  P('M657 174L707 174L676 228L597 300L565 264Z', oak) +
  P('M702 184L748 218L787 310H713L686 254Z', '#c57134') +
  L('M652 182L701 249M569 246L611 304M705 189L770 309', dark, 9) +
  L('M616 300L696 252', gold, 5) +
  E(673, 207, 15, 15, cream) +
  E(669, 207, 10, 10, ink) +
  E(666, 204, 3, 3, 'white') +
  E(571, 284, 7, 6, ink) +
  stud(699, 248) +
  stud(592, 278);
const enemy = at(
  852,
  385,
  P('M-50 52Q-45 5 0 5T50 52Z', wine) +
    E(0, 0, 32, 36, '#d0854b') +
    P('M-38 -9Q-34 -69 0 -56Q40 -51 38 -9L34 26L19 34L19 -5H-20V33L-35 23Z', gold) +
    P('M-35 -38Q0 -72 43 -36L50 -50Q1 -94 -48 -52Z', wine) +
    P('M-4 -13H5L4 14H-4Z', gold) +
    E(-12, 2, 4, 5, ink) +
    E(12, 2, 4, 5, ink) +
    L('M-8 23Q0 18 8 23', ink, 3)
);
const hatch =
  P('M773 311H931V448H773Z', '#391a21') +
  enemy +
  id(
    'lid',
    repeat(4, (j) => plank(771, 309 + j * 35, 162, 35, j % 2 ? oak : wood)) +
      L('M790 327L914 432', dark, 15) +
      stud(790, 327) +
      stud(914, 432) +
      E(850, 430, 8, 8, gold)
  );
const horse = id(
  'horse',
  G(
    'class="paper"',
    G(
      'filter="url(#grain)"',
      P('M1000 318Q1095 305 1090 398T1148 511L1111 515L1124 537Q1052 500 1055 408Q1057 370 1010 359Z', dark) +
        legs +
        head +
        torso +
        hatch +
        platform
    )
  )
);
const people =
  person('lord', 142, 607, 1.13, '#702351', '#b97446', '#e5d1ae') +
  at(140, 335, id('crown', crown), 1.03) +
  id('father', person('man', 335, 655, 1.14, '#157983', '#b8683b', ink)) +
  person('boy', 480, 675, 0.86, '#ce3927', '#eda96a', '#583523');
$('stage').innerHTML = id('behind', '') + horse + people;
const notes = [
  ['Priamus [rex] est.', 'Priam is the king.'],
  ['[Pater] filium salutat.', 'The father greets his son.'],
  ['[Hostis] in equo latet.', 'An enemy is hiding in the horse.'],
  ['Troia [urbs] est.', 'Troy is a city.'],
  ['Rota est [pars] equi.', 'The wheel is part of the horse.'],
  ['Navis per [aequor] navigat.', 'A ship sails across the sea.'],
  ['Puer [corpus] movet.', 'The boy moves his body.'],
  ['[Tempus] fugit.', 'Time flies.'],
  ['[Omnes] equum spectant.', 'Everyone watches the horse.'],
  ['Astra [caelestia] lucent.', 'The stars in the heavens shine.'],
  ['Saxum [grave] est.', 'The rock is heavy.'],
  ['Puer [tristis] est.', 'The boy is sad.'],
  ['Pater [fortis] filium defendit.', 'The brave father protects his son.'],
  ['Equus [ingens] est.', 'The horse is huge.'],
  ['Pater saxum [portat].', 'The father carries a rock.'],
  ['Est[ne] hostis in equo?', 'Is there an enemy in the horse?'],
  ['[Quis] est? [Quid] est?', 'Who is it? What is it?'],
  ['[Cur] puer tristis est?', 'Why is the boy sad?'],
  ['[Quomodo] equus movetur?', 'How does the horse move?'],
  ['Estne Priamus rex? [Ita].', 'Is Priam the king? Yes.']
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
  if (i < 8)
    $('entry').insertAdjacentHTML(
      'beforeend',
      '<em>Stem · ' + words[i][0].split(', ')[1].split(' ')[0].slice(0, -2) + '-</em>'
    );
  const path = (n, pts, t, d = 0) =>
    motion(n, { transform: pts.map(([x, y]) => 'translate(' + x + 'px,' + y + 'px)') }, t, d);
  function openLid(d = 0) {
    motion('lid', { transform: ['scaleY(1)', 'scaleY(.04)'] }, 900, d, 1, '852px 310px');
    light('lid');
  }
  function bubble(x, y, s, w = 200) {
    return at(
      x,
      y,
      P('M-' + w / 2 + ' -46h' + w + 'v75H12L-6 51L-9 29H-' + w / 2 + 'Z', cream) +
        '<text text-anchor="middle" font-size="38" fill="' +
        wine +
        '" y="5">' +
        s +
        '</text>'
    );
  }
  function salute() {
    light('lord');
    wave('lord');
    path(
      'crown',
      [
        [0, 0],
        [0, -48],
        [0, 0]
      ],
      1600
    );
  }
  function arrow(x, y, n) {
    return at(
      x,
      y,
      id(n, P('M-10 -75H10V-35H30L0 0L-30 -35H-10Z', wine) + L('M-25 -34L0 -4L25 -34', gold, 4))
    );
  }
  function sail() {
    $('behind').innerHTML = id(
      'ship',
      at(
        0,
        423,
        P('M-79 -25Q0 -7 74 -28L47 3H-49Z', wood) +
          L('M0 -18V-120', dark, 6) +
          P('M-58 -105Q-29 -78 -57 -40Q-2 -57 53 -41Q74 -68 48 -105Z', cream) +
          P('M0 -121L41 -108H0Z', wine)
      )
    );
    path(
      'ship',
      [
        [1290, 0],
        [1120, -6],
        [965, 0],
        [820, -6],
        [623, 0]
      ],
      4100
    );
    $('behind').insertAdjacentHTML(
      'beforeend',
      repeat(5, (j) =>
        id('sea' + j, at(820 + j * 67, 471 + (j % 2) * 18, L('M0 0q16 -8 32 0t32 0', cream, 4)))
      )
    );
    for (let j = 0; j < 5; j++)
      path(
        'sea' + j,
        [
          [0, 0],
          [28, -8],
          [0, 0]
        ],
        1400,
        150 * j
      );
  }
  function lift(carry) {
    fx.innerHTML = id(
      'load',
      at(
        395,
        557,
        P('M-49 2L-32 -46L7 -55L40 -39L53 7L22 23L-31 18Z', '#625665') +
          P('M-49 2L-32 -46L7 -55L-4 -13Z', '#b6a9a2') +
          P('M7 -55L40 -39L53 7L-4 -13Z', '#8a8183')
      )
    );
    tilt('manR', [0, -49, -49, -49], 1700);
    path(
      'load',
      carry
        ? [
            [0, 0],
            [45, -56],
            [132, -56],
            [249, -56]
          ]
        : [
            [0, 0],
            [39, -57],
            [30, -23],
            [40, -55],
            [30, -24],
            [41, -53]
          ],
      carry ? 3300 : 2800
    );
    if (carry) {
      move('father', 205, 0, 2200, 1100);
      for (let j = 0; j < 2; j++) {
        let v = j ? 24 : -24;
        tilt('manleg' + j, [0, v, -v, 0], 550, 1100, 4, '0px -90px');
      }
    } else {
      path(
        'man',
        [
          [0, 0],
          [0, 16],
          [0, 0]
        ],
        1100,
        450
      );
      tilt('manHead', [0, 20, 0], 1100, 450, 2, '0px -185px');
    }
  }
  function sad() {
    motion('boySmile', { transform: ['scaleY(-1)', 'scaleY(-1)'] }, 100, 0, 1, '22px -200px');
    tilt('boyHead', [0, 15, 15], 1500, 0, 1, '0px -186px');
    fx.innerHTML = id('tear', at(493, 494, P('M0 -11Q-18 11 0 12Q16 11 0 -11', '#61cbfb')));
    motion('tear', { transform: ['translateY(0)', 'translateY(60px)'], opacity: [0, 1, 0] }, 1300, 700, 3);
  }
  function roll() {
    move('horse', -104, 0, 2700);
    for (let j = 0; j < 2; j++) {
      light('wheel' + j);
      tilt('wheel' + j, [0, -118], 2700, 0, 1, '0px 0px');
    }
  }
  function reveal(text, act) {
    const btn = document.createElement('button');
    btn.textContent = 'Show answer';
    $('story').append(btn);
    btn.onclick = () => {
      btn.replaceWith(Object.assign(document.createElement('small'), { innerText: text }));
      act();
      $('again').focus({ preventScroll: true });
    };
  }
  switch (i) {
    case 0:
      salute();
      break;
    case 1:
      wave('man');
      tilt('boyHead', [0, -21, 0], 1300, 300, 2, '0px -185px');
      break;
    case 2:
      openLid(450);
      break;
    case 3:
      show(id('city', bubble(303, 191, 'Troia')) + arrow(302, 333, 'gate'));
      rise('city');
      path(
        'gate',
        [
          [0, -25],
          [0, 0],
          [0, -25]
        ],
        1300,
        0
      );
      light('gate');
      break;
    case 4:
      light('wheel1');
      tilt('wheel1', [0, 180, 360], 2600, 0, 1, '0px 0px');
      fx.innerHTML =
        '<circle id="rim" cx="1006" cy="625" r="63" fill="none" stroke="#ffdf5e" stroke-width="9" stroke-dasharray="400"/>';
      motion('rim', { strokeDashoffset: ['400', '0'] }, 1300);
      break;
    case 5:
      sail();
      break;
    case 6:
      light('boy');
      for (let n of ['boyL', 'boyR']) tilt(n, [0, -119, 0], 960, 0, 3);
      path(
        'boy',
        [
          [0, 0],
          [-25, -36],
          [0, 0],
          [23, -36],
          [0, 0]
        ],
        1950
      );
      break;
    case 7:
      fx.innerHTML = at(
        852,
        379,
        P('M-101 -127H101L10 0L101 127H-101L-10 0Z', '#f7f3d9') +
          id('topSand', P('M-79 -107H79L0 0Z', oak)) +
          L('M0 0V111', oak, 4) +
          id('lowSand', P('M-88 121L0 13L88 121Z', oak)) +
          repeat(2, (j) => at(0, j ? 125 : -135, plank(-117, 0, 234, 16, wood)))
      );
      for (let j = 0; j < 2; j++)
        motion(
          j ? 'lowSand' : 'topSand',
          { transform: j ? ['scale(.02)', 'scale(1)'] : ['scale(1)', 'scale(.02)'] },
          4500,
          0,
          1,
          j ? '0px 121px' : '0px 0px'
        );
      break;
    case 8:
      for (let [j, n] of ['lord', 'man', 'boy'].entries()) {
        light(n);
        tilt(n + 'Head', [0, -12, -12, 0], 2900, j * 260, 1, '0px -185px');
      }
      show(L('M84 677V706H533V677', wine, 8));
      break;
    case 9:
      $('behind').innerHTML = id(
        'night',
        P('M0 0H1200V800H0Z', '#101243b9') +
          repeat(19, (j) =>
            at(
              475 + ((j * 179) % 700),
              35 + ((j * 79) % 203),
              id('star' + j, P('M0 -24L6 -6L23 0L6 6L0 24L-6 6L-23 0L-6 -6Z', cream)),
              0.36 + (j % 4) * 0.19
            )
          )
      );
      motion('night', { opacity: [0, 1, 1, 1, 0] }, 5500);
      for (let j = 0; j < 19; j++) motion('star' + j, { opacity: [0.3, 1, 0.3] }, 1200, j * 73, 4);
      break;
    case 10:
      lift(false);
      break;
    case 11:
      sad();
      break;
    case 12:
      openLid();
      move('father', 245, 0, 1300, 410);
      fx.innerHTML = id(
        'shield',
        at(637, 503, E(0, 0, 53, 78, bronze) + E(0, 0, 45, 70, navy) + E(0, 0, 18, 18, gold))
      );
      rise('shield', 1410);
      break;
    case 13:
      motion('horse', { transform: ['scale(.37)', 'scale(1.13)', 'scale(1.04)'] }, 2500, 0, 1, '879px 664px');
      break;
    case 14:
      lift(true);
      break;
    case 15:
      fx.innerHTML = id('ask', bubble(850, 381, '?', 98));
      rise('ask');
      reveal('Ita. An enemy is hiding inside.', () => {
        fx.innerHTML = '';
        openLid();
      });
      break;
    case 16:
      fx.innerHTML = id('who', bubble(150, 202, 'Quis?', 146)) + id('what', bubble(867, 193, 'Quid?', 151));
      rise('who');
      rise('what', 650);
      reveal('Rex. Equus.  ·  The king. The horse.', () => {
        fx.innerHTML = bubble(150, 202, 'Rex', 145) + bubble(867, 193, 'Equus', 151);
        salute();
        light('horse');
      });
      break;
    case 17:
      sad();
      reveal('Quod hostem videt.  ·  Because he sees the enemy.', () => openLid());
      break;
    case 18:
      light('horse');
      fx.innerHTML = id('ask', bubble(867, 193, 'Quomodo?', 245));
      rise('ask');
      reveal('Rotis.  ·  On wheels.', () => {
        fx.innerHTML = '';
        roll();
      });
      break;
    case 19:
      fx.innerHTML = id('yes', bubble(342, 285, 'Ita!', 140));
      rise('yes', 500);
      tilt('manHead', [0, 20, 0], 850, 500, 3, '0px -185px');
      light('lord');
      break;
  }
}
words.forEach(([word], i) => {
  let b = document.createElement('button');
  b.lang = 'la';
  b.innerHTML = (i === 16 ? word : word.split(',')[0]).replace(/(\+ .*)/, '<span>$1</span>');
  b.onclick = () => play(i);
  b.setAttribute('aria-pressed', 'false');
  document.querySelector('nav').append(b);
});
$('again').onclick = () => play(selected);
