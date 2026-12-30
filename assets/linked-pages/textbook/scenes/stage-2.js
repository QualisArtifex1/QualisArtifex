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
        L('M17 -201Q22 -197 29 -201', ink, 2.3) +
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
function guard(j) {
  const helm =
    P('M-36 -172Q-41 -224 0 -224Q40 -221 36 -169Z', '#b9792b') +
    P('M-31 -207Q-10 -249 34 -211L43 -225Q-13 -272 -45 -219Z', wine) +
    E(-4, -164, 30, 31, '#ce7a45') +
    P('M-36 -174L37 -179L31 -137L11 -140L9 -171L-36 -166Z', gold) +
    E(-18, -161, 3, 5, ink) +
    L('M-23 -148h12', ink, 3);
  const shield =
    P('M-34 -125Q2 -138 43 -125V-36Q3 -23 -34 -36Z', gold) +
    P('M-29 -121Q2 -132 38 -121V-41Q5 -30 -29 -41Z', wine) +
    repeat(4, (k) =>
      G(
        'transform="rotate(' + 180 * (k % 2) + ' 4 -81) translate(0 ' + (k > 1 ? '-29' : '0') + ')"',
        P('M4 -67L32 -73L23 -59L29 -60L15 -46L17 -56Z', gold)
      )
    ) +
    E(4, -81, 15, 15, '#b77d2c') +
    E(1, -84, 10, 10, '#ffdc7b');
  return at(
    866 + (j % 3) * 93 + Math.floor(j / 3) * 19,
    556 + Math.floor(j / 3) * 94,
    E(0, 0, 58, 9, shadow) +
      id(
        's' + j,
        repeat(2, (k) =>
          at(k ? 17 : -17, 0, id('foot' + j + k, L('M0 -58V-7', '#cb764d', 16) + L('M-10 -6H5', ink, 12)))
        ) +
          P('M-32 -142H29L42 -48H-43Z', '#a02d20') +
          helm +
          id(
            'spear' + j,
            L('M-43 -10V-241', '#603721', 6) +
              P('M-56 -234L-43 -274L-31 -234L-43 -225Z', '#849597') +
              E(-43, -98, 10, 11, '#cc7348')
          ) +
          shield
      ),
    0.87
  );
}
$('stage').innerHTML =
  id('pathway', '') +
  id('army', G('class="paper"', G('filter="url(#grain)"', repeat(6, guard)))) +
  person('lord', 686, 627, 1.16, cream, '#c78048', '#655144') +
  id('walk', person('boy', 194, 658, 0.97, '#187d84', '#e3995a', '#56281d')) +
  person('girl', 420, 656, 0.98, '#c33627', '#cc7344', ink, true);
const notes = [
  ['Puer puellam amat.', 'The boy loves the girl.'],
  ['Puella cenam parat.', 'The girl prepares dinner.'],
  ['Puer malum dat.', 'The boy gives an apple.'],
  ['Puer exercitum spectat.', 'The boy watches the army.'],
  ['Puella avem videt.', 'The girl sees a bird.'],
  ['Caesar exercitum habet.', 'Caesar has an army.'],
  ['Puella manet.', 'The girl stays.'],
  ['Puer ambulat.', 'The boy walks.'],
  ['Via lata est.', 'The road is wide.'],
  ['“Via” est verbum.', '“Via” is a word.'],
  ['Oculus puellae est.', 'It is the girl’s eye.'],
  ['Quattuor tempora, unus annus.', 'Four seasons, one year.'],
  ['Ager aureus est.', 'The field is golden.'],
  ['Caesar imperium habet.', 'Caesar has the power to command.'],
  ['Exercitus ambulat.', 'The army marches.'],
  ['Puer iam ambulat.', 'Now the boy is walking.'],
  ['Puella semper manet.', 'The girl always stays.'],
  ['Puer non ambulat.', 'The boy does not walk.']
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
  $('story').innerHTML = notes[i][0] + (notes[i][1] ? '<small>' + notes[i][1] + '</small>' : '');
  fx.innerHTML = '';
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
  function stroll(d = 0) {
    move('walk', 154, 0, 2400, d);
    for (let j = 0; j < 2; j++) {
      let v = j ? 21 : -21;
      tilt('boyleg' + j, [0, v, 0, -v, 0], 800, d, 3, '0px -85px');
      tilt(j ? 'boyL' : 'boyR', [0, -11, 0, 17, 0], 800, d, 3, j ? '32px -157px' : '32px -157px');
    }
    motion('boy', { transform: ['translateY(0)', 'translateY(-7px)', 'translateY(0)'] }, 400, d, 6);
  }
  function march(d = 0) {
    light('army');
    for (let j = 0; j < 6; j++) {
      motion('s' + j, { transform: ['translateY(0)', 'translateY(-9px)', 'translateY(0)'] }, 430, d, 8);
      for (let k = 0; k < 2; k++)
        tilt('foot' + j + k, [0, k ? 29 : -29, 0, k ? -29 : 29, 0], 860, d, 4, '0px -54px');
    }
    motion('army', { transform: ['translateX(0)', 'translateX(-67px)', 'translateX(-67px)'] }, 4200, d);
  }
  const apple =
    E(-7, 0, 15, 20, '#b51c22') +
    E(7, 0, 15, 20, '#e83b1c') +
    L('M0 -13L-3 -29', ink, 4) +
    P('M0 -23Q12 -41 24 -28Q16 -19 0 -23', green) +
    E(-11, -7, 4, 6, cream);
  const bubble = (x, y, t) =>
    at(
      x,
      y,
      P('M-96 -51H96V29H-5L-34 56L-27 29H-96Z', cream) +
        '<text font-family="Georgia" font-size="49" fill="' +
        wine +
        '" text-anchor="middle" y="5">' +
        t +
        '</text>'
    );
  const heart = P('M0 37C-102 -29 -22 -70 0 -31C24 -70 99 -29 0 37', '#c61936');
  const sun = E(958, 90, 55, 55, gold);
  switch (i) {
    case 0:
      show(repeat(3, (j) => id('heart' + j, at(263 + j * 49, 413, heart, j === 1 ? 0.96 : 0.57))));
      for (let j = 0; j < 3; j++)
        motion(
          'heart' + j,
          { transform: ['translateY(0)', 'translateY(-128px)'], opacity: [0, 1, 1, 0] },
          2200,
          j * 390,
          2
        );
      tilt('boyHead', [0, 14, 0], 1800, 0, 2, '0px -185px');
      break;
    case 1:
      show(
        at(
          304,
          592,
          L('M-62 0V100M62 0V100', '#703a23', 16) +
            P('M-88 -6H88V11H-88Z', '#9e5327') +
            E(0, -9, 79, 12, cream) +
            id(
              'bread',
              E(-24, -28, 41, 22, '#ca7523') +
                repeat(3, (j) => at(-47 + j * 20, -45, L('M0 0l8 12', '#ffda7e', 5)))
            ) +
            id('fruit', at(37, -29, apple))
        )
      );
      for (let j = 0; j < 2; j++)
        motion(
          j ? 'fruit' : 'bread',
          { transform: ['translate(56px,-91px)', 'translate(0,0)'], opacity: [0, 1, 1] },
          850,
          350 + j * 1050
        );
      tilt('girlR', [0, -65, 0], 1050, 0, 2);
      break;
    case 2:
      show(id('gift', at(247, 575, apple)));
      tilt('boyR', [0, -57, -57, 0, 0], 3400);
      tilt('girlR', [0, -58, -58, 0, 0], 3400);
      motion(
        'gift',
        {
          transform: [
            'translate(0,0)',
            'translate(46px,-50px)',
            'translate(98px,-50px)',
            'translate(120px,0)',
            'translate(120px,0)'
          ]
        },
        3400
      );
      break;
    case 3:
    case 14:
      march();
      if (i === 3) {
        light('boy');
        tilt('boyR', [0, -157, -157, -157, 0], 4100);
        tilt('boyHead', [0, -9, -9, 0], 4000, 0, 1, '0px -185px');
      }
      break;
    case 4:
      show(
        id(
          'bird',
          at(
            379,
            306,
            E(0, 0, 32, 19, '#12516b') +
              E(-24, -12, 17, 17, '#186487') +
              P('M-39 -16L-58 -9L-38 -5M27 -5L60 -20L50 1L29 8Z', gold) +
              E(-29, -15, 3, 3, cream) +
              id('wing', P('M-11 -2Q-8 -54 47 -50L33 -38L42 -36Q14 3 -11 -2', '#189caa'))
          )
        )
      );
      move('bird', -323, -163, 4050);
      tilt('girlHead', [0, -32, -19, 0], 4200, 0, 1, '0px -185px');
      motion('wing', { transform: ['scaleY(1)', 'scaleY(-.65)', 'scaleY(1)'] }, 430, 0, 10);
      light('girl');
      break;
    case 5:
      light('lord');
      light('army');
      tilt('lordR', [0, -62, -62, 0], 3800);
      show(id('brace', L('M684 301V272H1084V301M882 272V256', wine, 12)));
      rise('brace');
      break;
    case 6:
    case 7:
    case 15:
    case 17:
      light(i === 6 ? 'girl' : 'boy');
      if (i === 15) {
        show(id('now', bubble(225, 325, 'iam')));
        motion('now', { opacity: [0, 1, 1, 0] }, 2500, 960);
        stroll(1200);
      } else if (i === 17) {
        show(id('no', bubble(208, 323, 'non')));
        const face =
          E(0, -219, 35, 38, '#56281d') +
          E(-30, -211, 8, 10, '#e3995a') +
          E(30, -211, 8, 10, '#e3995a') +
          E(0, -214, 31, 33, '#e3995a') +
          P(
            'M-32 -211Q-46 -253 -4 -258Q37 -260 34 -219L29 -211L23 -235L14 -231L15 -237L-10 -229L-8 -236L-26 -227Z',
            '#56281d'
          ) +
          id(
            'features',
            repeat(2, (j) => at(j ? 13 : -13, 0, E(0, -216, 3.2, 4.5, ink) + L('M-4 -224h8', '#56281d', 3))) +
              id('nose', P('M0 -214l-4 9h8Z', '#be6b3b')) +
              L('M-7 -197Q0 -201 7 -197', ink, 2.4)
          );
        show(
          id('no', bubble(208, 323, 'non')) + at(194, 658, id('shake', G('filter="url(#grain)"', face)), 0.97)
        );
        rise('no');
        fx.getAnimations().forEach((a) => a.cancel());
        motion('no', { opacity: [1, 1, 1, 1, 0] }, 4200);
        motion('boyHead', { opacity: [1, 0, 0, 1], offset: [0, 0.009, 0.991, 1] }, 3050);
        motion('shake', { opacity: [0, 1, 1, 0], offset: [0, 0.009, 0.991, 1] }, 3050);
        for (const [part, amount] of [
          ['features', 10],
          ['nose', 4]
        ]) {
          motion(
            part,
            { transform: [0, -amount, amount, -amount, amount, 0].map((x) => 'translateX(' + x + 'px)') },
            1350,
            165,
            2
          );
        }
        motion(
          'shake',
          { transform: [0, -6, 6, -6, 6, 0].map((x) => 'translateX(' + x + 'px)') },
          1350,
          165,
          2
        );
      } else stroll();
      break;
    case 8:
      show(
        repeat(15, (j) =>
          id(
            'step' + j,
            at(120 + 68 * j, 715 + 13 * (j % 2), E(0, 0, 12, 9, '#95532a') + E(23, 0, 15, 11, '#95532a'))
          )
        )
      );
      for (let j = 0; j < 15; j++) motion('step' + j, { opacity: [0, 1] }, 220, j * 225);
      break;
    case 9:
      show(id('word', bubble(232, 315, 'via')));
      rise('word');
      light('boy');
      break;
    case 10:
      show(
        id(
          'zoom',
          L('M400 442L449 319', cream, 6) +
            at(
              474,
              213,
              E(0, 0, 116, 116, cream) +
                E(0, 0, 106, 106, '#d88a50') +
                id(
                  'eye',
                  P('M-88 0Q-8 -90 88 0Q-8 83 -88 0', cream) +
                    E(-10, 0, 39, 39, '#744221') +
                    E(-10, 0, 24, 24, ink) +
                    E(-20, -10, 8, 8, 'white')
                ) +
                L('M-60 -56Q0 -86 58 -53', ink, 11)
            )
        )
      );
      rise('zoom');
      for (let n of ['eye', 'girlEye'])
        motion(
          n,
          { transform: ['scaleY(1)', 'scaleY(1)', 'scaleY(.04)', 'scaleY(1)'] },
          1400,
          400,
          3,
          n === 'eye' ? '0px 0px' : '18px -218px'
        );
      break;
    case 11:
      show(
        repeat(4, (j) =>
          id(
            'season' + j,
            at(
              262 + j * 203,
              209,
              E(0, -40, 93, 93, cream) +
                L('M0 23V-67M0 -15L-39 -52M0 -9L41 -43', '#693f29', 10) +
                (j < 3 ? E(0, -68, 59, 50, ['#80ae43', green, '#c65219'][j]) : '') +
                repeat(9, (k) =>
                  E(
                    41 * Math.cos(k * 2.4),
                    -68 + 32 * Math.sin(k * 2.4),
                    7,
                    7,
                    ['#ffd3d2', '#eca312', '#ffae17', '#8fd2e3'][j]
                  )
                ) +
                '<text text-anchor="middle" y="31" font-size="23" fill="#50231b">' +
                ['Spring', 'Summer', 'Autumn', 'Winter'][j] +
                '</text>'
            )
          )
        )
      );
      for (let j = 0; j < 4; j++) rise('season' + j, j * 850);
      break;
    case 12:
      show(
        repeat(21, (j) =>
          at(
            16 + j * 24,
            465,
            id(
              'wheat' + j,
              L('M0 0V-83', '#b3680b', 5) +
                repeat(8, (k) =>
                  at(
                    0,
                    -42 - 8 * k,
                    G('transform="rotate(' + (k % 2 ? 32 : -32) + ')"', E(0, -10, 6, 15, '#ffdf65'))
                  )
                )
            ),
            0.9 + Math.sin(j) * 0.14
          )
        )
      );
      for (let j = 0; j < 21; j++) tilt('wheat' + j, [0, 21, -8, 0], 1750, j * 37, 2, '0px 0px');
      break;
    case 13:
      light('lord');
      tilt('lordR', [0, -135, -135, -135, 0], 4100);
      for (let j = 0; j < 6; j++) tilt('spear' + j, [0, -28, -28, 0], 2900, 920, 1, '-43px -98px');
      break;
    case 16:
      light('girl');
      $('pathway').innerHTML =
        P('M0 0H1200V800H0Z', '#101139ad') +
        repeat(27, (j) => E(88 + j * 39, 45 + ((j * 73) % 156), 3, 3, cream)) +
        E(958, 90, 61, 61, cream) +
        E(977, 76, 54, 54, '#2b4160');
      motion('pathway', { opacity: [0, 1, 1, 0] }, 2400, 0, 2);
      break;
  }
  if (i !== 16) $('pathway').innerHTML = '';
}
words.forEach(([word], i) => {
  let b = document.createElement('button');
  b.lang = 'la';
  b.textContent = word.split(',')[0];
  b.onclick = () => play(i);
  b.setAttribute('aria-pressed', 'false');
  document.querySelector('nav').append(b);
});
$('again').onclick = () => play(selected);
