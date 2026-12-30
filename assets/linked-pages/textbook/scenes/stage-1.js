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
        L('M0 -97L0 -12', skin, 20) +
          P('M-11 -15L9 -15Q29 -12 23 -2H-12Z', ink) +
          L('M-10 -23L9 -30M-9 -36L9 -25', ink, 4)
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
        E(18, -218, 3.3, 4.6, ink) +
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
const leg = (x, c) => at(x, 0, P('M0 0L37 0L20 70L14 135H-2L2 70Z', c) + P('M-3 126H16L27 143H-6Z', ink));
let horse = at(
  150,
  489,
  E(119, 144, 161, 14, shadow) +
    id(
      'horse',
      G(
        'class="paper"',
        G(
          'filter="url(#grain)"',
          id('tail', P('M31 -49Q-19 -75 -29 11T-54 95Q-4 89 -1 32T31 -29', ink)) +
            leg(57, '#803621') +
            leg(184, '#803621') +
            P('M7 8Q-6 -73 77 -61Q134 -49 172 -62Q203 -147 246 -137L215 5Q187 47 98 25L30 35Z', '#b45328') +
            leg(14, '#b45328') +
            leg(153, '#b45328') +
            P('M69 -64L154 -62L148 -3L67 -9Z', wine) +
            L('M74 -18L140 -13L144 -53', gold, 5) +
            P('M60 -75Q103 -55 158 -74L162 -47L62 -50Z', '#61291d') +
            id(
              'neck',
              P('M155 -54Q178 -152 243 -144L202 -64Z', ink) +
                P(
                  'M167 -44Q206 -154 244 -136L261 -163L264 -126L308 -63Q304 -38 280 -48L236 -81L209 12Z',
                  '#bf5c2c'
                ) +
                P('M260 -126L308 -63L293 -62Z', cream) +
                E(295, -59, 16, 13, '#653220') +
                E(301, -62, 4, 3, ink) +
                E(258, -103, 5, 6, ink) +
                E(259, -105, 1.7, 2, cream) +
                L('M239 -135L226 -91L281 -56L299 -81', '#54241c', 7) +
                E(226, -91, 6, 6, gold) +
                L('M281 -55Q222 19 142 -61', '#54241c', 4)
            )
        )
      )
    )
);
$('stage').innerHTML =
  horse +
  person('lord', 965, 589, 1.06, cream, '#c78048', '#655144', true) +
  person('man', 513, 648, 1.09, '#167980', '#bb663c', ink) +
  person('boy', 635, 696, 0.76, '#db4922', '#edaa6d', '#61311c') +
  person('girl', 792, 684, 0.81, '#db8720', '#cf7546', ink, true);

const notes = [
  ['Puer hic est. Puer et puella hic sunt.', 'A boy is here. A boy and a girl are here.'],
  ['The boy pictures a horse in his mind.'],
  ['Neptunus est deus.', 'Neptune is a god.'],
  ['A cut through the land reveals soil and stones.'],
  ['A seedling grows and flowers.'],
  ['What caused the seed to sprout?', 'Watch the rain fall on the seed.'],
  ['The man in blue waves.'],
  ['Two armies clash.'],
  ['Birds cross the sky.'],
  ['The boy jumps for joy.'],
  ['The people of the villa greet you.'],
  ['The girl waves.'],
  ['The Fates decide how long a life will be. They cut its thread.'],
  ['The horse nods and swishes its tail.'],
  ['The master welcomes you to his villa.']
];
const names = ['man', 'boy', 'girl', 'lord'],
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
    motion('fx', { opacity: [0, 1, 1, 1, 1, 1, 1, 0] }, 4900);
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
  const cloud =
    E(0, 0, 107, 48, cream) +
    E(-56, -19, 44, 43, cream) +
    E(15, -35, 59, 48, cream) +
    E(63, -16, 43, 40, cream);
  switch (i) {
    case 0:
      show(label(635, 446, 'est', 'one') + label(721, 403, 'sunt', 'two'));
      motion('one', { opacity: [1, 1, 1, 0] }, 1850);
      motion('two', { opacity: [0, 1, 1] }, 600, 1850);
      for (let [n, d] of [
        ['boy', 0],
        ['boy', 2000],
        ['girl', 2000]
      ])
        motion(
          n + 'Head',
          { transform: ['rotate(0)', 'rotate(13deg)', 'rotate(0)'] },
          850,
          d,
          1,
          '0px -185px'
        );
      light('boy');
      motion('girl', { filter: ['none', 'drop-shadow(0 0 9px #ffeb65)'] }, 350, 1850);
      break;
    case 1:
      show(
        E(661, 477, 8, 8, cream) +
          E(682, 451, 13, 13, cream) +
          id('thought', at(712, 370, cloud + at(-52, -8, '<use href="#horse"/>', 0.38), 1.19))
      );
      rise('thought');
      light('boy');
      motion(
        'boyHead',
        { transform: ['rotate(0)', 'rotate(-18deg)', 'rotate(-18deg)', 'rotate(0)'] },
        4000,
        0,
        1,
        '0px -185px'
      );
      break;
    case 2:
      show(
        id(
          'god',
          person('sea', 600, 319, 1.1, '#257e93', '#cc7944', '#fbe2b3') +
            L('M667 274V65M641 58V93Q665 112 693 93V58', gold, 9) +
            repeat(3, (j) => at(641 + j * 26, 58, P('M-10 6L0 -21L10 6Z', gold)))
        ) + at(600, 310, cloud, 1.48)
      );
      rise('god');
      wave('sea');
      break;
    case 3:
      show(
        id(
          'soil',
          P('M356 725Q612 691 850 721L792 795H409Z', '#7f4029') +
            P('M356 725Q612 691 850 721L833 744Q585 728 377 752Z', '#b15b2f') +
            repeat(16, (j) => E(421 + j * 24, 773 - 17 * Math.sin(j * 4), 7 + (j % 6), 5, '#daa257'))
        )
      );
      rise('soil');
      break;
    case 4:
    case 5:
      show(
        at(
          703,
          735,
          E(0, 0, 51, 10, shadow) +
            E(0, -4, 14, 8, '#7a351b') +
            id(
              'plant',
              L('M0 0Q12 -52 0 -99', green, 8) +
                P('M5 -29Q-42 -30 -43 -69Q-7 -65 5 -29M6 -53Q43 -51 49 -89Q8 -87 6 -53', green) +
                (i === 4
                  ? id(
                      'bloom',
                      repeat(7, (j) =>
                        G('transform="rotate(' + (j * 360) / 7 + ' 0 -100)"', E(0, -119, 12, 21, '#dd3823'))
                      ) + E(0, -100, 14, 14, gold)
                    )
                  : '')
            )
        ) +
          (i === 5
            ? at(708, 440, cloud, 0.63) +
              repeat(9, (j) => id('drop' + j, L('M' + (653 + j * 13) + ' 473l-4 16', '#0974b1', 6)))
            : '')
      );
      if (i === 5)
        for (let j = 0; j < 9; j++)
          motion(
            'drop' + j,
            { transform: ['translateY(0)', 'translateY(238px)'], opacity: [0, 1, 1, 0] },
            680,
            j * 90,
            3
          );
      motion('plant', { transform: ['scale(0)', 'scale(1)'] }, 1600, i === 5 ? 1350 : 150);
      if (i === 4) motion('bloom', { transform: ['scale(0)', 'scale(1)'] }, 900, 1400, 1, '0px -100px');
      break;
    case 6:
      wave('man');
      break;
    case 7:
      show(
        repeat(2, (j) =>
          id(
            'army' + j,
            at(
              j ? 701 : 499,
              171,
              repeat(3, (k) =>
                at(
                  -k * 74,
                  k * 10,
                  L('M33 90V-73', ink, 6) +
                    P('M21 -69L33 -100L45 -69Z', '#dddaca') +
                    E(0, -14, 28, 30, gold) +
                    P('M-27 -15H29V5H-27Z', ink) +
                    P('M-36 4H35V94H-36Z', j ? '#14506a' : wine) +
                    E(0, 49, 17, 17, gold) +
                    L('M-18 99v19M17 99v19', ink, 12)
                )
              ),
              j ? '-1 1' : 1
            )
          )
        ) +
          id(
            'spark',
            at(
              600,
              169,
              P(
                'M0 -94L13 -28L62 -59L36 -7L79 7L30 20L43 68L0 36L-44 69L-27 16L-75 7L-33 -8L-60 -60L-11 -28Z',
                gold
              )
            )
          )
      );
      for (let j = 0; j < 2; j++)
        motion(
          'army' + j,
          {
            transform: [
              'translateX(' + (j ? 110 : -110) + 'px)',
              'translateX(' + (j ? -58 : 58) + 'px)',
              'translateX(' + (j ? 110 : -110) + 'px)'
            ]
          },
          1800,
          0,
          2
        );
      motion('spark', { opacity: [0, 0, 1, 0, 0] }, 1800, 0, 2);
      break;
    case 8:
      show(
        id(
          'birds',
          repeat(5, (j) =>
            at(
              j * 64,
              95 + Math.abs(j - 2) * 32,
              id('w' + j, P('M0 0Q-28 -38 -54 -20Q-22 -18 0 10Q22 -18 54 -20Q28 -38 0 0', ink)),
              0.78
            )
          )
        )
      );
      motion('birds', { transform: ['translateX(50px)', 'translateX(940px)'] }, 4700);
      for (let j = 0; j < 5; j++)
        motion('w' + j, { transform: ['scaleY(1)', 'scaleY(-.6)', 'scaleY(1)'] }, 640, j * 70, 7);
      break;
    case 9:
      wave('boy');
      motion('boy', { transform: ['translateY(0)', 'translateY(-68px)', 'translateY(0)'] }, 900, 0, 3);
      break;
    case 10:
      names.forEach((n, j) => wave(n, j * 270));
      break;
    case 11:
      wave('girl');
      break;
    case 12:
      show(
        at(
          599,
          156,
          id(
            'spindle',
            L('M-256 -86V88', ink, 10) +
              E(-256, 0, 36, 60, wine) +
              repeat(6, (j) => L('M-282 ' + (j * 12 - 31) + 'l52 4', gold, 6))
          ) +
            id('thread', L('M-232 0H177', wine, 8)) +
            id('end', L('M177 0H277', wine, 8)) +
            repeat(2, (j) =>
              id(
                'blade' + j,
                L('M131 0H244', ink, 9) +
                  E(263, 0, 18, 18, 'none').replace('fill=', 'stroke="#992d27" stroke-width="9" fill=')
              )
            ) +
            E(207, 0, 6, 6, gold)
        )
      );
      motion('thread', { transform: ['scaleX(0)', 'scaleX(1)'] }, 1200, 0, 1, '-232px 0px');
      for (let j = 0; j < 2; j++)
        motion(
          'blade' + j,
          { transform: ['rotate(' + (j ? 35 : -35) + 'deg)', 'rotate(0deg)'] },
          600,
          1550,
          1,
          '207px 0px'
        );
      motion('end', { opacity: [0, 1] }, 280, 1200);
      motion(
        'end',
        { transform: ['translateY(0)', 'translateY(175px) rotate(34deg)'], opacity: [1, 0] },
        1100,
        2150,
        1,
        '177px 0px'
      );
      $('end').getAnimations().at(-1).effect.updateTiming({ fill: 'forwards' });
      break;
    case 13:
      light('horse');
      motion('neck', { transform: ['rotate(0)', 'rotate(19deg)', 'rotate(0)'] }, 1200, 0, 3, '195px -46px');
      motion('tail', { transform: ['rotate(0)', 'rotate(22deg)', 'rotate(0)'] }, 900, 0, 4, '25px -45px');
      break;
    case 14:
      wave('lord');
      motion(
        'lordL',
        { transform: ['rotate(0)', 'rotate(-84deg)', 'rotate(-84deg)', 'rotate(0)'] },
        3600,
        0,
        1,
        '32px -157px'
      );
      break;
  }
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
