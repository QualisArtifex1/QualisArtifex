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
  730,
  751,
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
const basin = at(
  203,
  655,
  G(
    'class="paper"',
    E(0, 0, 140, 16, shadow) +
      P('M-118 -86H118L103 -5Q0 18 -103 -5Z', '#c59667') +
      E(0, -86, 124, 35, cream) +
      E(0, -86, 110, 26, '#27b8ca') +
      P('M-24 -88L-16 -189H16L24 -88Z', '#f6cb91') +
      E(0, -185, 41, 14, '#d29e64') +
      E(0, -191, 45, 13, cream) +
      E(0, -200, 18, 18, gold) +
      repeat(2, (j) =>
        G(
          'transform="scale(' + (j ? 1 : -1) + ' 1)"',
          L('M9 -199Q83 -229 77 -82', '#37cfe5', 10) + L('M9 -200Q83 -230 77 -82', '#ccffff', 3)
        )
      )
  )
);
const fire = at(
  1003,
  642,
  G(
    'class="paper"',
    L('M-38 0L23 -108M38 0L-23 -108', ink, 10) +
      id(
        'flame',
        P(
          'M-44 -104Q-57 -139 -33 -168L-21 -143Q-24 -198 -2 -217Q-7 -171 15 -165L30 -190Q69 -133 35 -96Z',
          '#e94017'
        ) + P('M-20 -95Q-39 -128 -12 -159L0 -133L14 -159Q42 -111 16 -96Z', gold)
      ) +
      P('M-68 -116H68Q45 -39 -45 -70Z', '#63372b') +
      L('M-66 -114H66', gold, 8)
  )
);
const loaf =
  E(0, 0, 35, 19, '#994121') +
  E(0, -6, 35, 18, '#dd8529') +
  repeat(3, (j) => at(j * 16 - 21, -19, L('M0 0l7 12', cream, 4)));
$('stage').innerHTML =
  id('behind', '') +
  basin +
  fire +
  person('man', 423, 645, 1.09, '#16676e', '#bd6c3d', ink) +
  id('child', person('boy', 629, 669, 0.85, '#c53220', '#f0ae6a', '#563021', true)) +
  person('girl', 817, 621, 0.92, '#673c86', '#d58455', ink, true) +
  cat;
const notes = [
  ['Puer [umbram] videt.', 'The boy sees a shadow.'],
  ['[Aqua] fluit.', 'Water flows.'],
  ['[Flamma] surgit.', 'The fire rises.'],
  ['[Fama] volat.', 'A rumor flies.'],
  ['[Turba] adest.', 'A crowd is here.'],
  ['Puella [socium] salutat.', 'The girl greets her comrade.'],
  ['Puer fulmen videt et [timore] tremit.', 'The boy sees a lightning bolt and trembles with fear.'],
  ['[Homo] et feles adsunt.', 'A human and a cat are here.'],
  ['Haec est [mors] floris.', 'This is the death of a flower.'],
  ['Puer [iter] facit.', 'The boy makes a journey.'],
  ['Puer panem [cupit].', 'The boy wants bread.'],
  ['Pater panem [dat].', 'The father gives bread.'],
  ['Puer panem [habet].', 'The boy has bread.'],
  ['Pater puerum manere [iubet].', 'The father orders the boy to stay.'],
  ['Puer [pius] patri aquam dat.', 'The dutiful boy gives his father water.'],
  ['[Quamquam] pluit, puer ambulat.', 'Although it rains, the boy walks.'],
  ['Pluit. Puer [tamen] ambulat.', 'It rains. Nevertheless, the boy walks.'],
  ['Puer [neque] panem [neque] aquam habet.', 'The boy has neither bread nor water.'],
  ['Puer bibit. Sitit [enim].', 'The boy drinks, for he is thirsty.'],
  ['Puer [inter patrem et puellam] stat.', 'The boy stands between his father and the girl.']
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
  if (i >= 6 && i <= 9)
    $('entry').insertAdjacentHTML(
      'beforeend',
      '<small>Stem · ' + words[i][0].split(', ')[1].split(' ')[0].slice(0, -2) + '-</small>'
    );
  function walk(d) {
    move('child', -119, 0, 2500, d);
    for (let j = 0; j < 2; j++) {
      let k = j ? 26 : -26;
      tilt('boyleg' + j, [0, k, -k, 0], 625, d, 4, '0px -90px');
    }
  }
  function pass(c) {
    fx.innerHTML = id(
      'gift',
      at(0, 0, c ? P('M-23 -18H23L15 21H-15Z', '#9e4629') + E(0, -18, 23, 6, '#30c0e5') : loaf)
    );
    let a = [
      'translate(482px,550px)',
      'translate(530px,490px)',
      'translate(560px,530px)',
      'translate(582px,594px)'
    ];
    motion('gift', { transform: c ? a.reverse() : a }, 2900);
    for (let n of ['manR', 'boyR']) tilt(n, [0, -61, -52, 0], 2900);
  }
  switch (i) {
    case 0:
      $('behind').innerHTML = id(
        'shade',
        P('M600 666l-154 33 -25 41 81 4 29 -29 115 -48Z', '#41244688') + E(438, 741, 47, 21, '#41244688')
      );
      motion('shade', { transform: ['scale(.1)', 'scale(1)'] }, 1700, 0, 1, '629px 669px');
      break;
    case 1:
      fx.innerHTML = repeat(2, (j) =>
        at(
          203,
          655,
          G(
            'transform="scale(' + (j ? 1 : -1) + ' 1)"',
            '<path id="flow' +
              j +
              '" d="M9 -199Q83 -229 77 -82" stroke="white" stroke-width="7" stroke-dasharray="14 24" fill="none"/>' +
              at(
                77,
                -82,
                id(
                  'rip' + j,
                  E(0, 0, 30, 9, 'none').replace('fill=', 'stroke="white" stroke-width="3" fill=')
                )
              )
          )
        )
      );
      for (let j = 0; j < 2; j++) {
        motion('flow' + j, { strokeDashoffset: ['0', '-152'] }, 900, 0, 6);
        motion('rip' + j, { transform: ['scale(.2)', 'scale(1.2)'], opacity: [1, 0] }, 810, 0, 7);
      }
      break;
    case 2:
      motion(
        'flame',
        { transform: ['scaleY(1)', 'skewX(7deg) scaleY(1.7)', 'skewX(-6deg) scaleY(1.4)', 'scaleY(1)'] },
        950,
        0,
        5,
        '0px -110px'
      );
      break;
    case 3:
    case 4:
      $('behind').innerHTML = repeat(7, (j) =>
        id(
          'p' + j,
          person('ppl' + j, 322 + j * 79, 507, 0.63, [wine, green, cream][j % 3], '#ce8249', ink, j > 3)
        )
      );
      for (let j = 0; j < 7; j++) rise('p' + j, j * 115);
      if (i === 3) {
        fx.innerHTML = id('rumor', E(0, 0, 56, 32, cream) + repeat(3, (j) => E(j * 23 - 23, 0, 6, 6, wine)));
        motion(
          'rumor',
          { transform: ['translate(321px,302px)', 'translate(550px,302px)', 'translate(803px,302px)'] },
          3200,
          820
        );
      }
      break;
    case 5:
      wave('girl');
      wave('boy', 700);
      break;
    case 6:
    case 15:
    case 16:
      $('behind').innerHTML =
        P('M0 0H1200V800H0Z', '#11275555') +
        repeat(60, (j) => id('drop' + j, L('M' + ((j * 97) % 1200) + ' -50l-10 35', '#bdedff', 5)));
      for (let j = 0; j < 60; j++) move('drop' + j, -75, 875, 920, (j * 37) % 930);
      for (let j = 0; j < 60; j++)
        $('drop' + j)
          .getAnimations()[0]
          .effect.updateTiming({ iterations: 5 });
      if (i === 6) {
        const storm = '#39425b';
        fx.innerHTML =
          id(
            'storm',
            at(
              510,
              108,
              E(-98, 8, 86, 45, storm) +
                E(-50, -11, 83, 63, storm) +
                E(37, -16, 69, 73, storm) +
                E(112, 6, 85, 50, storm) +
                E(0, 25, 147, 45, storm)
            )
          ) +
          id(
            'bolt',
            P('M570 151L496 264H564L528 352L668 224H596L651 151Z', '#ffbd10') +
              P('M581 154L520 251H584L562 315L640 236H576L632 154Z', '#fffde1')
          ) +
          id(
            'tremble',
            repeat(2, (j) =>
              at(
                j ? 751 : 611,
                512,
                G(
                  'transform="scale(' + (j ? 1 : -1) + ' 1)"',
                  L('M0 -19l13 23 -10 16 15 19M19 -28l13 23 -9 14 12 19', wine, 6)
                )
              )
            )
          );
        motion('storm', { transform: ['translateY(-211px)', 'translateY(0)'], opacity: [0, 1] }, 720);
        motion('bolt', { opacity: [0, 1, 1, 0.85, 0], offset: [0, 0.035, 0.55, 0.78, 1] }, 2240, 1000);
        motion(
          'boyHead',
          { transform: ['rotate(0)', 'rotate(-22deg)', 'rotate(-22deg)', 'rotate(0)'] },
          1600,
          180,
          1,
          '0px -186px'
        );
        motion(
          'child',
          { transform: ['translate(0,0)', 'translate(39px,-44px)', 'translate(55px,0)'] },
          510,
          1160
        );
        motion(
          'boy',
          { transform: ['translateX(0)', 'translateX(-8px)', 'translateX(8px)', 'translateX(0)'] },
          218,
          1660,
          16
        );
        motion('tremble', { opacity: [0, 1, 1, 0] }, 1040, 1550, 4);
        for (const side of ['L', 'R']) tilt('boy' + side, [0, -136, -136, -136, -136, 0], 3100, 1140);
        motion('boySmile', { transform: ['scaleY(-1)', 'scaleY(-1)'] }, 200, 0, 1, '22px -200px');
        motion('boyEye', { transform: ['scale(1)', 'scale(1.7)', 'scale(1.4)'] }, 550, 990, 1, '18px -218px');
      } else {
        walk(i === 15 ? 1500 : 500);
        if (i === 16) light('boy');
      }
      break;
    case 7:
      wave('man');
      tilt('tail', [0, 28, 0], 850, 0, 4, '-29px -33px');
      break;
    case 8:
      fx.innerHTML = at(
        347,
        737,
        id(
          'flower',
          L('M0 0V-109', green, 9) +
            repeat(8, (j) => G('transform="rotate(' + 45 * j + ' 0 -109)"', E(0, -138, 15, 28, wine))) +
            E(0, -109, 19, 19, gold)
        )
      );
      tilt('flower', [0, 0, -88], 3100, 0, 1, '0px 0px');
      motion('flower', { filter: ['none', 'grayscale(1)'] }, 3000);
      break;
    case 9:
      move('child', -571, 0, 4400);
      for (let j = 0; j < 2; j++)
        tilt('boyleg' + j, [0, j ? 24 : -24, j ? -24 : 24, 0], 550, 0, 8, '0px -80px');
      break;
    case 10:
      show(
        id(
          'wish',
          E(620, 345, 82, 49, cream) +
            at(620, 345, loaf) +
            E(642, 402, 12, 12, cream) +
            E(635, 424, 7, 7, cream)
        )
      );
      rise('wish');
      break;
    case 11:
    case 14:
      pass(i === 14);
      break;
    case 12:
      fx.innerHTML = id('bread', at(580, 595, loaf));
      move('bread', -29, -58, 800);
      tilt('boyR', [0, -60], 800);
      light('bread');
      break;
    case 13:
      wave('man');
      show(
        id(
          'order',
          at(
            442,
            296,
            P('M-104 -48H104V24H9L0 45L-9 24H-104Z', cream) +
              '<text text-anchor="middle" font-size="42" fill="#691333">Mane!</text>'
          )
        )
      );
      rise('order');
      break;
    case 17:
      show(
        at(540, 370, loaf) +
          at(690, 370, P('M0 -46Q-56 31 0 33Q56 31 0 -46', '#00a1cc')) +
          repeat(2, (j) => id('bar' + j, at(540 + j * 150, 370, L('M-45 -45L45 45', wine, 11))))
      );
      rise('bar0');
      rise('bar1', 900);
      break;
    case 18:
      fx.innerHTML = id(
        'cup',
        at(583, 593, P('M-22 -16H22L16 17H-16Z', '#8b4727') + E(0, -16, 22, 6, '#50cce0'))
      );
      motion(
        'cup',
        { transform: ['translateY(0)', 'translateY(-85px)', 'translateY(-85px)', 'translateY(0)'] },
        3000
      );
      tilt('boyR', [0, -132, -132, 0], 3000);
      break;
    case 19:
      light('boy');
      show(id('between', L('M429 700V721H815V674M629 718V694', wine, 10)));
      rise('between');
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
