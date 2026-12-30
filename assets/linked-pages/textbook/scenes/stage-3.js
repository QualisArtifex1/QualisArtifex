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
  492,
  666,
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
const basket = at(
  734,
  670,
  id(
    'basket',
    G(
      'class="paper"',
      P('M-93 -78L-70 -6Q0 10 70 -6L93 -78Z', '#ac5621') +
        repeat(6, (j) =>
          L(
            'M' + (-88 + j * 3) + ' ' + (-70 + j * 11) + 'q' + (88 - j * 3) + ' 18 ' + (176 - j * 6) + ' 0',
            '#efae54',
            6
          )
        ) +
        repeat(9, (j) => L('M' + (-80 + j * 20) + ' -74L' + (-60 + j * 15) + ' -6', '#7b381e', 3)) +
        L('M-93 -78Q0 -56 93 -78', rope, 13)
    )
  )
);
const crown =
  P('M-43 0L-50 -49L-22 -27L0 -62L23 -27L49 -49L42 0Z', gold) +
  L('M-41 -6H40', '#e19414', 7) +
  E(0, -23, 8, 10, wine);
const spear = id(
  'spear',
  G(
    'class="paper"',
    L('M1072 609V244', '#793b19', 10) +
      P('M1072 173L1051 244L1072 260L1093 244Z', '#e9eee9') +
      P('M1072 173V260L1093 244Z', '#819097') +
      L('M1072 253V282', gold, 14)
  )
);
const knot =
  L('M-4 2Q-43 -36 -37 -4Q-28 19 1 0Q42 -36 35 -4Q29 15 1 0L20 35M-1 0L-24 32', '#813b13', 12) +
  L('M-4 2Q-43 -36 -37 -4Q-28 19 1 0Q42 -36 35 -4Q29 15 1 0L20 35M-1 0L-24 32', rope, 8) +
  E(0, 0, 9, 10, gold);
$('stage').innerHTML =
  id('behind', '') +
  person('man', 180, 593, 1.14, '#2d9194', '#c97c48', ink) +
  at(215, 403, id('tie', knot), 0.55) +
  id('child', person('boy', 351, 660, 0.94, '#cb422e', '#e8a266', '#583225')) +
  person('lord', 993, 620, 1.34, '#66265a', '#c98047', '#452429', true) +
  at(995, 300, id('crown', crown), 1.14) +
  spear +
  E(1066, 508, 13, 15, '#c98047') +
  id('rim', E(734, 592, 94, 19, '#612b1c')) +
  cat +
  basket;
const notes = [
  ['Feles [in cista] est.', 'The cat is in the basket.'],
  ['Feles [in cistam] salit.', 'The cat jumps into the basket.'],
  ['Feles [e cista] salit.', 'The cat jumps out of the basket.'],
  ['Feles [a puero] ambulat.', 'The cat walks away from the boy.'],
  ['Puer [cum fele] ambulat.', 'The boy walks with the cat.'],
  ['Feles [de mensa] salit.', 'The cat jumps down from the table.'],
  ['Feles [ad cistam] ambulat.', 'The cat walks toward the basket.'],
  ['Feles [per circulum] salit.', 'The cat jumps through the hoop.'],
  ['Natura pulchra est.', 'Nature is beautiful.'],
  ['Rex ira ardet.', 'The king burns with anger.'],
  ['Nodus est in umero.', 'The knot is on the shoulder.'],
  ['Servus puerum vocat.', 'The enslaved man calls the boy.'],
  ['Nodus est in umero.', 'The knot is on the shoulder.'],
  ['Rex regnum spectat.', 'The king looks out over his kingdom.'],
  ['Rex telum habet.', 'The king has a spear.'],
  ['Puer felem vocat.', 'The boy calls the cat.'],
  ['Puer [et] rex adsunt.', 'The boy and the king are here.'],
  ['Puer ambulat, [sed] rex manet.', 'The boy walks, but the king stays.'],
  ['Feles [nunc] dormit.', 'The cat is sleeping now.'],
  ['Feles [subito] salit.', 'Suddenly the cat jumps!']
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
  const path = (n, pts, t, d = 0) =>
    motion(n, { transform: pts.map(([x, y]) => 'translate(' + x + 'px,' + y + 'px)') }, t, d);
  function walkCat(x) {
    path(
      'cat',
      [
        [0, 0],
        [x, 0]
      ],
      2100,
      350
    );
    for (let j = 0; j < 4; j++) {
      let v = j % 2 ? 24 : -24;
      tilt('paw' + j, [0, v, -v, 0], 525, 350, 4, '0px 0px');
    }
  }
  function boyWalk() {
    move('child', 95, 0, 2100, 350);
    for (let j = 0; j < 2; j++) {
      let v = j ? 23 : -23;
      tilt('boyleg' + j, [0, v, -v, 0], 525, 350, 4, '0px -85px');
    }
  }
  function pulse(n) {
    light(n);
    motion(n, { opacity: [1, 0.68, 1] }, 750, 0, 3);
  }
  function call(n, x, y) {
    wave(n);
    show(repeat(3, (j) => at(x, y, id('sound' + j, L('M' + (20 + j * 20) + ' -22q18 22 0 44', cream, 7)))));
    for (let j = 0; j < 3; j++) motion('sound' + j, { opacity: [0, 1, 0] }, 880, j * 185, 4);
  }
  if (i < 8 || i >= 18) {
    light('cat');
    tilt('tail', [0, 21, -9, 0], 1400, 0, 3, '-29px -33px');
  }
  const jump = [
    [0, 0],
    [45, -98],
    [119, -155],
    [205, -125],
    [232, -48]
  ];
  switch (i) {
    case 0:
      path(
        'cat',
        [
          [232, -48],
          [232, -48]
        ],
        100
      );
      tilt('catHead', [0, 13, -11, 0], 1800, 0, 2, '0px 0px');
      break;
    case 1:
    case 2:
      motion(
        'cat',
        {
          transform: (i === 1 ? jump : jump.reverse()).map(
            ([x, y]) => 'translate(' + x + 'px,' + y + 'px) scaleX(' + (i === 1 ? 1 : -1) + ')'
          )
        },
        1750,
        650
      );
      tilt('catHead', [0, -16, 12, 0], 1750, 650, 1, '0px 0px');
      break;
    case 3:
    case 4:
    case 6:
      walkCat(99);
      if (i === 4) boyWalk();
      light(i === 6 ? 'basket' : 'boy');
      break;
    case 5:
      $('behind').innerHTML = at(
        458,
        666,
        L('M-59 -135V0M57 -135V0', '#773214', 15) +
          L('M-80 -134H76', '#aa5424', 21) +
          L('M-82 -139H77', gold, 5)
      );
      path(
        'cat',
        [
          [-37, -145],
          [11, -175],
          [71, -146],
          [100, 0],
          [100, -8],
          [100, 0]
        ],
        1700,
        750
      );
      break;
    case 7:
      $('behind').innerHTML = L('M575 422C505 422 505 649 575 649', '#b76123', 14);
      fx.innerHTML = L('M575 422C645 422 645 649 575 649', gold, 14);
      path(
        'cat',
        [
          [-35, 0],
          [-10, -70],
          [60, -92],
          [131, -60],
          [162, 24],
          [220, 55],
          [290, 55],
          [386, 40]
        ],
        2800,
        380
      );
      for (let n of ['rim', 'basket']) motion(n, { opacity: [0, 0] }, 100);
      break;
    case 8:
      show(
        repeat(8, (j) =>
          at(
            85 + j * 146,
            718,
            id(
              'flower' + j,
              L('M0 0V-55', '#68a649', 8) +
                P('M0 -13Q-35 -15 -38 -42Q-6 -39 0 -13M0 -18Q8 -48 34 -44Q26 -22 0 -18', green) +
                repeat(6, (k) =>
                  G('transform="rotate(' + 60 * k + ' 0 -60)"', E(0, -75, 9, 17, j % 2 ? '#e73761' : cream))
                ) +
                E(0, -60, 10, 10, gold)
            )
          )
        )
      );
      for (let j = 0; j < 8; j++) motion('flower' + j, { transform: ['scale(0)', 'scale(1)'] }, 850, j * 260);
      break;
    case 9:
      light('lord');
      motion('lordSmile', { opacity: [0, 0] }, 100);
      fx.innerHTML = id(
        'anger',
        L('M949 324l22 -10M951 354q10 -8 21 0', ink, 5) +
          repeat(3, (j) =>
            at(895, 308, G('transform="rotate(' + j * 32 + ')"', L('M-20 16L-47 27', '#ff5634', 9)))
          )
      );
      motion('anger', { opacity: [0, 1, 1, 1] }, 650);
      tilt('lordR', [0, -65, -25, -65, 0], 1600, 0, 2);
      break;
    case 10:
    case 12:
      light('tie');
      show(
        L('M215 403L335 249', cream, 4) +
          at(
            355,
            209,
            E(0, 0, 83, 83, cream) +
              (i === 10
                ? id('loop', knot)
                : P('M-58 45Q-55 -31 6 -47L36 -36L55 45Z', '#2d9194') +
                  at(-16, -24, knot, 0.56) +
                  L('M-66 -11L-33 -21M-47 -33L-33 -21L-41 -5', wine, 7)),
            1.17
          ) +
          id(
            'ring',
            '<circle cx="215" cy="403" r="' +
              (i === 10 ? 24 : 40) +
              '" fill="none" stroke="#ffdf6c" stroke-width="6"/>'
          )
      );
      if (i === 10) motion('loop', { transform: ['scale(.7)', 'scale(1.6)', 'scale(1.35)'] }, 1400);
      motion('ring', { opacity: [1, 0.2, 1] }, 900, 0, 5);
      break;
    case 11:
      call('man', 223, 353);
      break;
    case 13:
      wave('lord');
      show(at(760, 210, id('realm', crown), 0.76) + id('city', L('M473 402Q734 323 893 406', gold, 7)));
      rise('realm');
      motion('city', { opacity: [0, 1, 0] }, 1400, 0, 3);
      break;
    case 14:
      light('spear');
      tilt('spear', [0, 10, -6, 0], 1650, 0, 2, '1072px 508px');
      break;
    case 15:
      call('boy', 397, 465);
      motion('catHead', { transform: ['scaleX(1)', 'scaleX(-1)', 'scaleX(-1)'] }, 1000, 480);
      path(
        'cat',
        [
          [0, 0],
          [-42, 0]
        ],
        1100,
        1050
      );
      break;
    case 16:
      wave('boy');
      wave('lord', 550);
      show(label(640, 453, 'et', 'and'));
      rise('and');
      break;
    case 17:
      boyWalk();
      light('lord');
      show(label(637, 444, 'sed', 'but'));
      rise('but');
      break;
    case 18:
      for (let j = 0; j < 4; j++) motion('paw' + j, { transform: ['scaleY(1)', 'scaleY(.28)'] }, 950);
      for (let j = 0; j < 2; j++) motion('eye' + j, { transform: ['scaleY(1)', 'scaleY(.12)'] }, 950);
      path(
        'cat',
        [
          [0, 0],
          [0, 25]
        ],
        950
      );
      path(
        'catHead',
        [
          [0, 0],
          [0, 22]
        ],
        950
      );
      show(
        repeat(3, (j) =>
          id(
            'z' + j,
            '<text x="' +
              (523 + j * 20) +
              '" y="' +
              (562 - j * 32) +
              '" font-family="Georgia" font-size="' +
              (29 + j * 9) +
              '" fill="white">Z</text>'
          )
        )
      );
      for (let j = 0; j < 3; j++) rise('z' + j, 980 + j * 520);
      break;
    case 19:
      path(
        'cat',
        [
          [0, 0],
          [0, -170],
          [0, -184],
          [0, -156],
          [0, 0],
          [0, -12],
          [0, 0]
        ],
        930,
        1050
      );
      fx.innerHTML = id(
        'surprise',
        repeat(5, (j) =>
          at(516, 412, G('transform="rotate(' + (-66 + j * 33) + ')"', L('M0 -55V-88', gold, 8)))
        )
      );
      motion('surprise', { opacity: [0, 1, 0] }, 650, 1080);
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
