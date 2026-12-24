/* Pro Agent VA • Transparent, scroll-driven real estate story.
   Place <pa-deal-flow></pa-deal-flow> in a dark section. See README.md. */
(() => {
  'use strict';
  const tag = 'pa-deal-flow';
  if (typeof window === 'undefined' || !window.customElements || customElements.get(tag)) return;
  // Headlines and supporting copy for the seven scenes.
  const stages = [
    [
      'Lead intake',
      'Four ways in.',
      'One CRM.',
      'Your CRM captures leads from ads, calls, texts and emails. Follow one seller from inquiry to closing.',
    ],
    [
      'Instant SMS',
      'A new inquiry.',
      'An instant reply.',
      'As soon as the inquiry reaches your CRM, the seller gets a text confirming receipt and letting them know to expect a call.',
    ],
    [
      'Seller call',
      'One call.',
      'Four answers.',
      'We call to ask why the seller is moving, how soon they need to sell, what price they want and what repairs the home needs.',
    ],
    [
      'Underwriting',
      'What’s the',
      'property worth?',
      'We map recent sales of similar homes nearby, then account for repairs and closing costs before recommending an offer.',
    ],
    [
      'Contract',
      'Offer accepted.',
      'Contract signed.',
      'We present the offer to the seller. Once they accept, we send the purchase agreement and collect signatures.',
    ],
    [
      'Buyer match',
      'We find',
      'a buyer.',
      'We share the property details with qualified buyers. An interested buyer reviews the terms and accepts the deal.',
    ],
    [
      'Closing',
      'Deal closed.',
      'Funds received.',
      'We coordinate title, paperwork and closing with all parties, then confirm the funds have reached your bank account.',
    ],
  ];
  const icon = {
    browser:
      '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 6.5h.05M9 6.5h.05M7 13h10M7 16h6"/>',
    megaphone: '<path d="M3 10v4a1 1 0 0 0 1 1h2l5 4V5L6 9H4a1 1 0 0 0-1 1Z"/><path d="M15 8.5a5 5 0 0 1 0 7M18 5.5a9 9 0 0 1 0 13"/>',
    phone:
      '<path d="M6.3 2.8 9.2 8q.4.9-.3 1.5l-1.5 1.6q2.1 3.8 5.5 5.5l1.6-1.6q.7-.7 1.6-.2l5 2.6q1 .5.6 1.8l-.8 2.1q-.3.8-1.6.8C11.4 21.6 2.4 12.4 2 4.7q0-1.2 1-1.6l1.9-.8q1-.4 1.4.5Z"/>',
    chat: '<path d="M5 19c-2-2-3-4.1-3-7.5C2 6.4 6 3 12 3s10 3.4 10 8.5S18 20 12 20q-2.2 0-4-.7L3 22Z"/><path d="M7 11.5h.1m4.9 0h.1m4.9 0h.1" stroke-width="2.6"/>',
    mail: '<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/>',
    database:
      '<ellipse cx="12" cy="5" rx="9" ry="3.2"/><path d="M3 5v14c0 4.3 18 4.3 18 0V5M3 12c0 4.3 18 4.3 18 0"/>',
    check: '<path d="m4 12 5.5 5.5L20 6.5" stroke-width="2.7"/>',
    bank: '<path d="m2 8 10-6 10 6v1H2ZM5 12v6m4.5-6v6m5-6v6m4.5-6v6M2 21h20"/>',
    house: '<path d="m2 11 10-8 10 8M5 10v11h14V10m-9 11v-7h4v7"/>',
    plane:
      '<path d="m2 10 20-8-8 20-3.3-8.7Z" fill="currentColor"/><path d="M10.7 13.3 20 4" stroke="#fb8527"/>',
    mouse: '<rect x="5.5" y="1" width="13" height="22" rx="6.5"/><path d="M12 6v4"/>',
    play: '<path d="M6 3.8q0-1.6 1.6-.7l13 8q1.4.9 0 1.8l-13 8Q6 22 6 20.2Z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M8 5v14M16 5v14" stroke-width="4.3"/>',
    prev: '<path d="M15 5l-7 7 7 7" stroke-width="2.4"/>',
    next: '<path d="M9 5l7 7-7 7" stroke-width="2.4"/>',
    replay: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8M3 2v6h6"/>',
    pin: '<path d="M12 22C8 17.6 4 13 4 9a8 8 0 0 1 16 0c0 4-4 8.6-8 13Z"/><circle cx="12" cy="9" r="2.6"/>',
    deal: '<path d="M14 2H5v20h14V7ZM14 2v5h5M8 12h7m-7 5 1.5-1.5L11 17l3-2"/>',
    people:
      '<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 6 0 0 1 14 0v2M16 4c4 0 5 7 0 8m2 2c3 1 4 3 4 7"/>',
  };
  const ico = (name, x = 0, y = 0, w = 24, col = 'currentColor') =>
    '<svg x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    w +
    '" viewBox="0 0 24 24" style="color:' +
    col +
    '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    icon[name] +
    '</svg>';
  const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
  const box = (x, y, w, h, r, fill, stroke = 'none') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const dot = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const txt = (x, y, v, size = 20, c = '#112755', align = 'start', bold = true) =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${align}" class="${bold ? 'heavy' : 'normal'}">${v}</text>`;
  const path = (d, f, s = 'none', w = 1) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const at = (x, y, p, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${p}</g>`;
  const animate = (p, delay = 0, effect = 'enter') =>
    `<g class="${effect}" style="--delay:${delay}ms">${p}</g>`;
  const use = (n, x, y, s = 1) => `<use href="#${n}" transform="translate(${x} ${y}) scale(${s})"/>`;
  const ok = (x, y, r = 15) =>
    dot(x, y, r, '#1ab784') + ico('check', x - r * 0.63, y - r * 0.63, 1.26 * r, 'white');
  const titleColor = '#112855',
    slate = '#4c6084',
    white = '#fff',
    orange = '#ff8b38',
    emerald = '#05714e';
  const panel = (x, y, w, h, r = 22) =>
    box(x, y + 9, w, h, r, '#020b2447') + box(x, y, w, h, r, 'url(#paper)', '#fff');
  const portrait = (x, y, n = 0, r = 37) =>
    at(
      x,
      y,
      dot(0, 0, 40, ['#bfdeff', '#ffdbbc', '#b7eddf', '#dce3fc'][n]) +
        path('M-29 27Q-26 14 0 14T29 27Q1 53-29 27', ['#376bdb', '#23366c', '#0a8a78', '#744be4'][n]) +
        box(-7, 7, 14, 14, 6, n === 2 ? '#a55c39' : '#e9a570') +
        box(-14, -22, 28, 36, 13, n === 2 ? '#b97453' : '#ffc38e') +
        path(
          n % 2
            ? 'M-14 0C-24-19-14-29-3-27C11-35 26-18 14 1L10-13Q-2-11-8-17Z'
            : 'M-14 3Q-27-20-11-25Q8-31 17-23Q22-12 13 0L10-15Q0-10-11-13Z',
          n === 1 ? '#733c2c' : '#14234b',
        ) +
        dot(-6, -4, 1.45, '#34221e') +
        dot(6, -4, 1.45, '#34221e') +
        path('M-4 4q4 4 8 0', 'none', '#853f2c', 1.6),
      r / 40,
    );
  const defs = `<defs>
 <linearGradient id="paper" x2="0.15" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#eaf1ff"/></linearGradient>
 <linearGradient id="sky" x2=".6" y2="1"><stop stop-color="#58b5ff"/><stop offset="1" stop-color="#2851dc"/></linearGradient>
 <linearGradient id="tile" x2=".3" y2="1"><stop stop-color="#254d87"/><stop offset="1" stop-color="#132e5e"/></linearGradient>
 <linearGradient id="hot" x1=".1" y1="0" x2=".7" y2="1"><stop stop-color="#ffc15b"/><stop offset=".53" stop-color="#ff8129"/><stop offset="1" stop-color="#ec5312"/></linearGradient>
 <linearGradient id="glass" x2=".7" y2="1"><stop stop-color="#75c4ff"/><stop offset=".57" stop-color="#2968d8"/><stop offset="1" stop-color="#1a387b"/></linearGradient>
 <linearGradient id="hedge" x2=".8" y2=".8"><stop stop-color="#a4f9c9"/><stop offset=".6" stop-color="#32c5a3"/><stop offset="1" stop-color="#097668"/></linearGradient>
 <linearGradient id="lot"><stop stop-color="#3467ce"/><stop offset=".64" stop-color="#1b4aaf"/><stop offset=".641" stop-color="#0b2866"/></linearGradient>
 <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.05" fill="#97bafa" opacity=".33"/></pattern>
 <radialGradient id="fade"><stop offset=".45" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
 <mask id="soft"><ellipse cx="340" cy="255" rx="351" ry="273" fill="url(#fade)"/></mask>
 <pattern id="shingles" width="21" height="11" patternUnits="userSpaceOnUse"><path d="M0 0H21M0 0v11" stroke="#a83d18" opacity=".25" fill="none"/></pattern>
 <g id="tree">
  <path d="m-2 0 1-57h6L5 0Z" fill="#0b405b"/>
  <path d="M0-12C-39-13-18-72-5-91Q1-100 7-89C22-62 32-11 0-12" fill="url(#hedge)"/>
  <path d="M0-3v-68M0-42l-11-13M0-27l10-14" stroke="#167975" stroke-width="2.8" stroke-linecap="round" fill="none"/>
 </g>
 <g id="window">${box(0, 0, 29, 46, 1, '#fff')}${box(2, 2, 25, 42, 1, 'url(#glass)')}<path d="M15 2v42M2 21h25" fill="none" stroke="#edf6ff" stroke-width="2.3"/><path d="M-2 46h33v4H-2Z" fill="#668ccd"/></g>
 <g id="villa">
  <!-- The same property travels through the story. Coordinates are local to a 360 x 270 plot. -->
  <ellipse cx="178" cy="206" rx="162" ry="40" fill="#041630" opacity=".26"/>
  <path d="M6 167v19q0 7 12 12l191 63q12 4 20-1l117-57q9-4 9-11v-17Z" fill="url(#lot)"/>
  <path d="M9 163 129 106Q138 101 146 104l200 64q16 6 1 15l-117 57q-9 5-19 2L13 178Q-2 173 9 163Z" fill="#eef8ff" stroke="#cae3ff" stroke-width="3"/>
  <path d="m17 169 120-58 205 65-119 58Z" fill="#65cead"/>
  <path d="m72 182 66 21 55-28-66-22Z" fill="#c6def7"/>
  <path d="m128 200 33 11 52-25-32-13Z" fill="#f5fbff"/>
  ${use('tree', 302, 176, 1.12)}${use('tree', 324, 179, 0.76)}${use('tree', 55, 159, 1.03)}
  <path d="m84 87 129 35v82L84 163Z" fill="url(#paper)"/>
  <path d="M212 115 252 53 290 79V168L212 204Z" fill="#a0c1fa"/>
  <g transform="matrix(1 .316 0 1 84 81)">
    <rect width="129" height="83" fill="#eff6ff"/>
    ${repeat(10, (i) => path('M0 ' + i * 8 + 'h129', 'none', '#c4dcf7', 1.35))}
    ${use('window', 8, 18, 0.98)}${use('window', 92, 18, 0.98)}
    ${box(49, 17, 30, 67, 1, '#214896')}${box(52, 20, 24, 64, 1, '#1c3772')}${box(55, 24, 18, 21, 1, 'url(#glass)')}${dot(71, 56, 2, '#ffc060')}
    <path d="M-3 81h134v6H-3Z" fill="#829ed2"/>
  </g>
  <g transform="matrix(1 -.465 0 1 213 121)">
    ${use('window', 10, 12, 0.88)}${use('window', 44, 12, 0.88)}
    <path d="M0 80h78v6H0Z" fill="#5e83bf"/>
  </g>
  <path d="m79 80 133 41 44-68-132-40Z" fill="url(#hot)"/>
  <path d="m79 80 133 41 44-68-132-40Z" fill="url(#shingles)" transform="translate(0 0)"/>
  ${repeat(10, (i) => path('M' + (84 + i * 13) + ' ' + (81.6 + i * 4.03) + 'l44-67', 'none', '#ffc47a', 1.8))}
  <path d="m79 80 133 41v9L79 89Z" fill="#bc4012"/>
  <path d="m212 121 44-68 44 35v9l-44-33-44 66Z" fill="#f06924"/>
  <path d="m212 117 44-68 44 35-1 6-43-34-44 66Z" fill="#ffe0ad"/>
  <path d="m123 13 133 40" stroke="#ffc15c" stroke-width="5" stroke-linecap="round"/>
  <path d="M172 46V12l20 6v34Z" fill="#f9faff"/><path d="M192 18l12-6v32l-12 8Z" fill="#aac9ee"/><path d="m168 10 15-7 24 8-15 9Z" fill="#31538f"/>
  <path d="m123 102 23-29 29 45v7l-52-15Z" fill="#f9fcff"/>
  <path d="m116 106 30-40 33 54-5 3-28-45-26 34Z" fill="#335ea9"/>
  <path d="m116 106 30-40 29-13-30 40Z" fill="#639bf9"/>
  <path d="m146 66 29-13 30 49-26 18Z" fill="#20468f"/>
  <path d="m124 172 40 12-12 6-41-12Z" fill="#fff"/><path d="m111 178 41 12v5l-41-12Z" fill="#9fb9de"/>
  ${use('tree', 259, 202, 0.87)}${use('tree', 281, 187, 1.22)}${use('tree', 60, 174, 0.71)}
  ${[74, 88, 98, 188, 202, 216, 236].map((x, i) => dot(x, 155 + x * 0.235, i % 3 === 0 ? 12 : 9, 'url(#hedge)')).join('')}
 </g>
 </defs>`;
  const leaf = (x, y, n = 0) =>
    at(x, y, dot(0, 0, 15, '#afdfce') + dot(5, -3, 10, '#87d8bf'), 0.7 + n * 0.23);
  const chip = (x, y, label, w = 155) =>
    box(x, y, w, 46, 23, '#d0fae9') + ok(x + 24, y + 23, 12) + txt(x + 45, y + 30, label, 20, emerald);
  // SVG coordinates and labels are illustrative. No network or application credentials are needed.
  // Each illustration is created only while its scene is active.
  function intake() {
    const rows = ['Ads', 'Phone call', 'SMS', 'Email'],
      icons = ['megaphone', 'phone', 'chat', 'mail'];
    return (
      repeat(4, (i) => {
        let cy = 93 + i * 105,
          dy = 218 + 24 * i;
        let link = 'M208 ' + cy + ' C305 ' + cy + ' 264 ' + dy + ' 362 ' + dy;
        return (
          path(link, 'none', '#598fd0', 2) +
          `<path class="stream" style="--delay:${i * 210}ms" d="${link}" fill="none" stroke="${i % 2 ? '#ff983c' : '#85e7ff'}" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 45"/>` +
          animate(
            panel(15, cy - 35, 202, 70, 16) +
              box(26, cy - 23, 46, 46, 12, i % 2 ? '#ffead5' : '#dbeaff') +
              ico(icons[i], 36, cy - 13, 26, i % 2 ? '#e56113' : '#2757d9') +
              txt(83, cy + 7, rows[i], 19),
            i * 64,
          )
        );
      }) +
      animate(
        panel(333, 137, 324, 284, 26) +
          ico('database', 356, 234, 27, '#2963e6') +
          txt(394, 256, 'Your CRM', 22) +
          path('M355 271h280', 'none', '#cfddf4', 1.5) +
          txt(358, 305, '128 Maple St', 27) +
          txt(358, 338, 'Seller inquiry', 21, slate, 'start', false) +
          chip(356, 358, 'Lead added', 167),
        100,
      ) +
      animate(use('villa', 366, 13, 0.745), 265, 'lift') +
      animate(
        dot(611, 187, 29, '#ffffff') +
          dot(611, 187, 25, 'url(#hot)') +
          txt(611, 195, '+1', 23, white, 'middle'),
        560,
        'pop',
      )
    );
  }
  function sms() {
    return (
      at(
        70,
        24,
        box(0, 7, 222, 430, 40, '#061025') +
          box(0, 0, 222, 425, 40, '#6485b2', '#96b4e4') +
          box(4, 4, 214, 417, 37, '#07132e') +
          box(11, 11, 200, 403, 31, 'url(#paper)') +
          box(76, 19, 70, 18, 10, '#081430') +
          portrait(54, 82, 0, 24) +
          txt(90, 90, 'Seller', 21, titleColor) +
          path('M26 118h170', 'none', '#ccdaed', 1.5) +
          box(24, 136, 170, 112, 16, '#dbe8ff') +
          txt(38, 168, 'I’d like to sell', 19) +
          txt(38, 195, 'my house on', 19) +
          txt(38, 222, 'Maple St.', 19) +
          box(76, 396, 70, 5, 3, '#7187ab'),
      ) +
      animate(
        at(
          204,
          280,
          box(0, 8, 449, 189, 26, '#0814334d') +
            box(0, 0, 449, 189, 26, 'url(#sky)') +
            path('M401 177Q425 201 454 196Q440 189 442 161Z', '#2851dc') +
            txt(24, 37, 'Automatic SMS', 19, '#edf7ff') +
            ['We just received your inquiry.', 'One of our representatives', 'will be in touch soon.']
              .map((line, i) => txt(24, 78 + i * 35, line, 26, 'white', 'start', false))
              .join(''),
        ),
        175,
        'send',
      ) +
      animate(dot(574, 147, 47, 'url(#hot)') + ico('plane', 551, 123, 46, 'white'), 265, 'pop') +
      animate(
        ico('check', 491, 483, 23, '#6af2c6') +
          ico('check', 498, 483, 23, '#6af2c6') +
          txt(532, 501, 'Delivered', 21, '#a5fadf'),
        560,
      )
    );
  }
  function qualification() {
    const fields = [
      ['Urgency', 'Within 30 days'],
      ['Motivation', 'Relocating'],
      ['Asking price', '$185,000'],
      ['Condition', 'Roof needs work'],
    ];
    return (
      animate(
        panel(28, 120, 267, 293, 29) +
          portrait(161, 202, 0, 56) +
          txt(161, 296, 'Seller call', 28, titleColor, 'middle') +
          ico('phone', 99, 312, 22, emerald) +
          txt(134, 331, 'Connected', 19, emerald) +
          repeat(27, (i) => {
            let h = 6 + 34 * Math.abs(Math.sin(i * 13.01)) * Math.abs(Math.sin(i * 0.34));
            return `<g class="wave" style="--delay:${-i * 182}ms">${box(55 + i * 7.05, 372 - h / 2, 4.5, h, 3, '#2463dd')}</g>`;
          }),
        30,
      ) +
      animate(
        panel(267, 60, 393, 399) +
          txt(294, 108, '128 Maple St', 27) +
          path('M294 127h338', 'none', '#cedbf1', 2),
        100,
      ) +
      repeat(4, (i) =>
        animate(
          txt(295, 170 + i * 76, fields[i][0], 19, slate, 'start', false) +
            txt(295, 201 + i * 76, fields[i][1], 25) +
            ok(609, 182 + i * 76, 14),
          170 + i * 141,
        ),
      )
    );
  }
  function underwriting() {
    let roads = [
      'M-30 154 241 270 338 383 620 537',
      'M78 516 193 265 338 26',
      'M50 21 270 125 692 226',
      'M189 468 330 287 674 325',
      'M352 30 481 137 634 226 711 280',
      'M266 252 422 162 631 81',
      'M379 542 470 343 564 177 604 21',
      'M-5 356 192 265 315 226 377 174',
      'M56 56 81 189 18 275',
    ];
    return (
      animate(
        panel(25, 54, 630, 415, 28) +
          `<clipPath id="streetmap"><rect x="35" y="64" width="610" height="395" rx="23"/></clipPath><g clip-path="url(#streetmap)">` +
          box(35, 64, 610, 395, 20, '#d6e3f5') +
          path('M123 9 280 90 196 248 90 201Z M413 370 589 351 605 475 459 484Z', '#b0dfcf') +
          path('M-35 406Q144 403 211 445T499 470T711 387', 'none', '#99ceff', 34) +
          repeat(125, (i) =>
            at(
              37 + ((i * 91) % 617),
              30 + ((i * i * 19 + 17 * i) % 425),
              box(0, 0, 22 + (i % 15), 13, 3, '#b9cee7'),
              '1',
            ),
          ) +
          roads.map((d) => path(d, 'none', '#bbcde8', 22)).join('') +
          roads.map((d) => path(d, 'none', '#fff', 18)).join('') +
          [
            leaf(103, 115),
            leaf(158, 140, 1),
            leaf(121, 153, 2),
            leaf(502, 393, 1),
            leaf(575, 414),
            leaf(562, 386, 2),
          ].join('') +
          '<circle cx="341" cy="259" r="164" fill="#4172f511" stroke="#4379fa" stroke-dasharray="6 7" stroke-width="2"/>' +
          repeat(
            3,
            (i) =>
              `<path class="trace" style="--delay:${105 * i}ms" pathLength="1" d="M340 245 L${[146, 519, 139][i]} ${[169, 169, 360][i]}" fill="none" stroke="#2e60d3" stroke-width="3"/>`,
          ) +
          '</g>',
        10,
      ) +
      animate(
        use('villa', 257, 169, 0.47) +
          box(245, 292, 190, 45, 20, '#142a56') +
          txt(340, 322, '128 Maple St', 22, white, 'middle'),
        100,
        'pop',
      ) +
      [
        [146, 169, '$241k'],
        [519, 169, '$248k'],
        [139, 360, '$246k'],
      ]
        .map(([x, y, v], i) =>
          animate(
            at(
              x,
              y,
              dot(0, 0, 11, '#fff') +
                dot(0, 0, 7, '#245ee1') +
                path('M-10-19 0-7 10-19Z', '#2358d5') +
                box(-84, -67, 168, 49, 14, '#2358d5') +
                txt(0, -35, 'Sold  ' + v, 23, white, 'middle'),
            ),
            148 + i * 148,
            'pop',
          ),
        )
        .join('') +
      animate(
        panel(358, 379, 310, 104, 18) +
          txt(383, 414, 'Average sale price', 20, slate) +
          txt(382, 459, '$245,000', 36, titleColor),
        675,
      )
    );
  }
  function contract() {
    return (
      animate(
        at(
          132,
          24,
          panel(0, 0, 418, 450, 23) +
            box(24, 26, 55, 56, 12, '#e2ecff') +
            ico('deal', 35, 36, 34, '#275adb') +
            txt(95, 62, 'Purchase agreement', 26) +
            path('M27 103h362', 'none', '#bfcfe7', 2) +
            txt(29, 147, '128 Maple St', 25) +
            txt(29, 194, 'Offer amount', 19, slate, 'start', false) +
            txt(27, 245, '$170,000', 47) +
            box(30, 272, 334, 8, 4, '#ccd9ed') +
            box(30, 293, 231, 8, 4, '#ccd9ed') +
            path('M30 388h357', 'none', '#829ac4', 2) +
            txt(30, 420, 'Seller signature', 18, slate),
        ),
        20,
      ) +
      animate(
        at(
          434,
          156,
          box(0, 0, 214, 62, 31, '#c8f7e5') + ok(33, 31, 18) + txt(62, 39, 'Accepted', 26, emerald),
        ),
        300,
        'pop',
      ) +
      animate(
        ico('plane', 44, 208, 44, white) +
          `<path d="M24 276Q77 288 105 258" fill="none" stroke="#8cbfee" stroke-width="3" stroke-dasharray="6 7"/>`,
        45,
        'send',
      ) +
      `<path class="trace" style="--delay:510ms" pathLength="1" stroke-linecap="round" stroke-linejoin="round" d="M186 394 Q195 362 230 349 C264 335 237 368 213 367 Q263 380 229 395 T197 386 Q194 376 219 379 T256 386 Q289 351 274 383 Q262 400 299 371 Q299 392 314 383 C370 310 356 365 320 385 Q304 405 351 379 Q347 399 361 386 Q389 375 396 385 Q458 384 482 365" stroke="#2448bb" stroke-width="4.6" fill="none"/>` +
      animate(
        at(
          428,
          426,
          box(0, 0, 169, 57, 16, 'url(#hot)') +
            ico('check', 15, 13, 30, white) +
            txt(55, 37, 'Signed', 25, '#0b2045'),
        ),
        1040,
        'pop',
      )
    );
  }
  function buyers() {
    return (
      animate(
        panel(27, 67, 292, 375) +
          box(40, 81, 266, 201, 15, '#d6e8ff') +
          use('villa', 47, 83, 0.7) +
          txt(54, 330, '128 Maple St', 27) +
          txt(54, 364, 'Buyer listing', 20, slate, 'start', false) +
          ico('house', 54, 389, 22, '#3168cf') +
          txt(88, 408, '3 bed   /   2 bath', 20, slate),
      ) +
      ['Buyer A', 'Buyer B', 'Buyer C']
        .map((label, i) => {
          let y = 123 + i * 130;
          return (
            `<path d="M319 254 C377 254 340 ${y} 420 ${y}" stroke="#76aeed" stroke-width="2" fill="none"/><path class="stream" style="--delay:${i * 110}ms" d="M319 254 C377 254 340 ${y} 420 ${y}" stroke="#ff953c" stroke-width="4" stroke-dasharray="8 42" stroke-linecap="round" fill="none"/>` +
            animate(
              panel(398, y - 48, 264, 96, 18) +
                portrait(447, y, 1 + i, 31) +
                txt(492, y - 6, label, 23) +
                txt(
                  492,
                  y + 23,
                  i === 1 ? 'Accepted' : 'Listing sent',
                  20,
                  i === 1 ? emerald : slate,
                  'start',
                  false,
                ) +
                (i === 1
                  ? animate(
                      box(398, y - 48, 264, 96, 18, 'none', '#16ba85').replace(
                        '<rect',
                        '<rect stroke-width="4"',
                      ) + ok(636, y - 27, 21),
                      680,
                      'pop',
                    )
                  : ''),
              139 + i * 125,
            )
          );
        })
        .join('')
    );
  }
  function closing() {
    return (
      animate(
        at(
          55,
          44,
          panel(0, 0, 429, 346) +
            txt(27, 53, 'Closing checklist', 29) +
            txt(27, 91, '128 Maple St', 20, slate) +
            path('M27 111h365', 'none', '#c2d2e9', 2),
        ),
      ) +
      ['Title cleared', 'Documents signed', 'Funds released']
        .map((v, i) => animate(ok(103, 196 + i * 58, 17) + txt(140, 204 + i * 58, v, 24), 103 + i * 127))
        .join('') +
      animate(
        at(
          234,
          343,
          panel(0, 0, 418, 149) +
            box(23, 34, 77, 77, 21, '#dbe9ff') +
            ico('bank', 39, 49, 46, '#255cdb') +
            txt(118, 49, 'Bank account', 21, slate, 'start', false) +
            txt(118, 94, 'Deposit received', 31, emerald) +
            txt(118, 126, 'Transfer complete', 19, slate, 'start', false) +
            ok(392, 20, 24),
        ),
        589,
        'send',
      ) +
      animate(
        at(
          547,
          174,
          dot(0, 0, 66, '#0ac18b25') + dot(0, 0, 51, '#19be8b') + ico('check', -29, -29, 58, 'white'),
        ),
        816,
        'pop',
      ) +
      repeat(16, (i) => {
        let a = (i * Math.PI) / 8,
          r = 82 + (i % 4) * 8;
        return animate(
          at(
            547 + Math.cos(a) * r,
            174 + Math.sin(a) * r,
            box(-4, -4, 8 + (i % 3), 8 + (i % 3), 2, [orange, '#69efc6', '#8eb6ff', white][i % 4]),
          ),
          914 + i * 18,
          'pop',
        );
      })
    );
  }
  const sceneFns = [intake, sms, qualification, underwriting, contract, buyers, closing];
  const css = `
:host{
 display:block;position:relative;isolation:isolate;--top:var(--deal-top,0px);--v:calc(100svh - var(--top));--accent:var(--deal-accent,#ff923c);--h:var(--deal-heading,Manrope,Inter,Arial,sans-serif);
 --b:var(--deal-body,Inter,Arial,sans-serif);--fg:#f8fbff;--dim:#c2d4ef;--sky:#87c2ff;
 color:var(--fg);font:400 16px/1.5 var(--b);background:transparent;min-width:0;
}
*{box-sizing:border-box}button,a{font:inherit;color:inherit;touch-action:manipulation}
button{appearance:none;cursor:pointer;padding:0;border:0;background:none}
button:focus-visible,a:focus-visible{outline:3px solid #8bcaff;outline-offset:5px;border-radius:6px}
button:disabled{cursor:default;opacity:.4}svg{display:block;overflow:visible;flex-shrink:0}
.heavy{font-family:var(--h);font-weight:700;letter-spacing:-.022em}.normal{font-family:var(--b);font-weight:400;letter-spacing:-.012em}
.sr{position:absolute;top:0;left:0;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.run{position:relative;height:calc(var(--v) + 6 * clamp(350px,66svh,830px))}
.pin{position:sticky;top:var(--top);height:var(--v);min-height:470px;display:flex;align-items:center;justify-content:center}
.wrap{width:min(89%,1320px);height:min(86%,855px);display:flex;flex-direction:column;justify-content:space-between;gap:12px;position:relative}
.track{display:grid;grid-template-columns:repeat(7,1fr);position:relative;flex-shrink:0;padding-top:2px}
.rail{position:absolute;top:27px;left:calc(100% / 14);right:calc(100% / 14);height:2px;background:#6685bc69;border-radius:5px;isolation:isolate}
.progress{width:100%;height:100%;display:block;transform:scaleX(0);transform-origin:left;background:linear-gradient(90deg,#ef7824,#ffaf54)}
.step{display:flex;flex-direction:column;align-items:center;gap:12px;font:700 clamp(14px,1.08vw,17px)/1.25 var(--h);color:#b4c9e9;position:relative;transition:color .24s}
.node{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#122851;border:1px solid #365581;color:#a6c2ef;transition:color .3s,background-color .3s,box-shadow .3s,border-color .3s}
.step:hover .node{color:white;border-color:#ffaf57}
.step.past .node{background:#1d3459;border-color:#f89247;color:#ffad62}
.step[aria-current=step]{color:#ffad66}.step[aria-current=step] .node{color:#111d36;background:linear-gradient(135deg,#ffb45c,#ff791c 87%);border-color:#ffa751;box-shadow:0 0 0 7px #ff8a2520,0 4px 26px #ff81233b}
.middle{display:grid;grid-template-columns:46% 54%;align-items:center;min-height:0;flex:1}
.words{position:relative;z-index:2;padding:10px 0 10px 1.5%}
.stage{display:flex;align-items:center;gap:13px;color:var(--accent);font:700 15px/1.3 var(--h);letter-spacing:.108em;text-transform:uppercase;margin:0 0 clamp(14px,2.6vh,26px)}
.rule{height:2px;width:32px;display:inline-block;background:var(--accent)}
h2{padding:0;margin:0;font:700 clamp(41px,min(5.04vw,8svh),76px)/1.055 var(--h);letter-spacing:-.058em;text-wrap:balance}
h2 span{display:block;white-space:nowrap}h2 span+span{color:var(--accent);margin-top:.045em}
.copy{margin:clamp(15px,3svh,30px) 0 0;color:#d1def3;font-size:clamp(17px,1.4vw,21px);line-height:1.61;max-width:25em;letter-spacing:-.014em}
.art{position:relative;height:100%;min-height:0;display:grid;place-items:center;min-width:0}
.art>svg{width:100%;height:100%;position:absolute;inset:0;max-width:100%;overflow:visible}
.drawing{transform-box:view-box;transform-origin:50% 50%}
.bar{position:relative;display:flex;align-items:center;gap:20px;min-height:60px;border-top:1px solid #9ab9f238;padding-top:clamp(14px,2.6svh,24px);margin:0 .7%;font-size:15px;color:var(--dim)}
.play{height:46px;background:#f3f7ff;color:#102345;display:flex;align-items:center;justify-content:center;padding:0 19px;gap:9px;border-radius:28px;font:700 16px var(--h);transition:background-color .19s;min-width:124px}
.play:hover{background:#ffab5e}
.hint,.example{display:flex;align-items:center;gap:9px}
.example{margin-left:auto;color:#b7cdef}.example svg{color:var(--sky)}.mobile-scroll{display:none}
.skip{color:#daebff;text-underline-offset:4px;text-decoration:underline;text-decoration-color:#99b5db88;white-space:nowrap;padding:9px 0 9px 21px;border-left:1px solid #829fcc57}
.skip:hover{color:white;text-decoration-color:#fff}
.scroll{animation:scroll 2s ease-in-out infinite;display:flex}.audit{display:inline-block;padding:12px 20px;border-radius:27px;background:#ff942f;color:#102041;text-decoration:none;font:700 16px var(--h)}
.audit:hover{background:#ffb56c}
:host([data-idle]) *{animation-play-state:paused!important}
.enter,.pop,.send,.lift,.appear,.trace{animation-delay:var(--delay,0ms);animation-fill-mode:both}
.enter,.appear{animation-name:enter;animation-duration:.48s;animation-timing-function:cubic-bezier(.19,.9,.25,1)}
.lift{animation-name:lift;animation-duration:.72s;animation-timing-function:cubic-bezier(.15,.9,.25,1.18)}
.pop,.wave{transform-box:fill-box;transform-origin:center}
.pop{animation-name:pop;animation-duration:.46s;animation-timing-function:cubic-bezier(.2,.75,.22,1.32)}
.send{animation-name:send;animation-duration:.55s;animation-timing-function:cubic-bezier(.2,.9,.3,1.1)}
.trace{animation-name:ink;animation-duration:.62s;animation-timing-function:ease-in-out;stroke-dasharray:1}
.stream{animation:flow 1.3s var(--delay) linear infinite}
.wave{animation:wave .91s var(--delay) ease-in-out infinite alternate}
@keyframes enter{0%{opacity:0;transform:translateY(17px)}100%{opacity:1;transform:none}}
@keyframes lift{0%{opacity:0;transform:translateY(-54px)}100%{opacity:1;transform:none}}
@keyframes pop{0%{opacity:0;transform:scale(.54)}100%{opacity:1;transform:scale(1)}}
@keyframes flow{to{stroke-dashoffset:-104}}
@keyframes wave{0%{transform:scaleY(.24)}65%{transform:scaleY(1.25)}100%{transform:scaleY(.63)}}
@keyframes ink{0%{stroke-dashoffset:1}100%{stroke-dashoffset:0}}
@keyframes send{0%{opacity:0;transform:translate(-55px,27px)}100%{opacity:1;transform:none}}
@keyframes scroll{0%,100%{transform:translateY(-2px)}50%{transform:translateY(3px)}}
@media(min-width:801px) and (max-height:750px){
 .wrap{height:90%;gap:5px}.node{height:44px;width:44px}.rail{top:24px}.step{gap:8px}.bar{padding-top:12px;min-height:50px}
 .copy{font-size:clamp(16px,1.38vw,19px);line-height:1.48}.stage{margin-bottom:14px}.play{height:42px}
}
@media(max-width:970px){.hint{display:none}.wrap{width:91%}.bar{gap:12px}.step{font-size:14px}.copy{font-size:17px;max-width:22em}}
@media(max-width:800px) and (min-height:581px),(max-width:639px) and (min-height:480px){
 .pin{min-height:0}
 .wrap{width:min(90%,575px);height:min(94%,1020px);gap:clamp(5px,1.2svh,16px)}
 .middle{display:flex;flex-direction:column;align-items:stretch;justify-content:center}
 .words{padding:0 0 5px;order:2;text-align:center;flex:none}
 .art{width:100%;flex:1 1 auto;height:auto;max-height:46svh;min-height:0}
 .art>svg{width:100%;height:100%}
 .rail{top:22px}.node{height:40px;width:40px}.node>svg{width:20px;height:20px}
 .step[aria-current=step] .node{box-shadow:0 0 0 4px #ff842a21,0 4px 12px #ff812342}
 .step .label{display:none}
 .stage{justify-content:center;font-size:13px;margin-bottom:10px;gap:10px}
 .rule{width:23px}
 h2{font-size:clamp(31px,min(10.15vw,5.9svh),57px)}
 .copy{margin:clamp(11px,1.55svh,16px) auto 0;max-width:29em;font-size:clamp(16px,3.7vw,19px);line-height:1.48}
 .bar{padding-top:12px;font-size:14px;min-height:46px;gap:12px;justify-content:space-between;margin:0;flex:none}
 .play{padding:0 14px;min-width:104px;height:43px;font-size:15px;gap:6px}.play svg{width:18px}
 .skip{border:none;padding:10px 4px}.example{margin-left:0;gap:4px;text-align:center;font-size:13px;line-height:1.24}
 .example svg{display:none}.example .property{display:none}
 .hint{display:none}
 .example{flex-direction:column}
 .mobile-scroll{font-size:12px;display:inline-flex;color:#e5efff;align-items:center;gap:4px}
 .mobile-scroll svg{display:block}
 .bar .audit{font-size:14px;padding:10px 12px}
}
@media(max-width:380px){.node{width:34px;height:34px}.rail{top:19px}.bar{gap:6px}.wrap{width:93%}.play{min-width:96px}}
@media(max-height:580px) and (min-width:640px){
 .pin{min-height:0}.wrap{height:93%;width:92%;gap:3px}.bar{min-height:37px;gap:12px;padding:5px 0 0;font-size:13px}
 .node{width:34px;height:34px}.node>svg{width:18px}.rail{top:19px}.label,.hint{display:none}
 h2{font-size:clamp(26px,min(4.8vw,8.2svh),46px)}
 .stage{font-size:12px;margin-bottom:7px}.words{padding:3px 0}
 .copy{font-size:15px;line-height:1.33;margin-top:9px}.play,.bar .audit{font-size:14px;height:34px;padding:6px 12px;min-width:88px}
 .skip{padding:4px 0 4px 13px}
}
@media(max-height:580px) and (min-height:480px) and (max-width:639px){
 .wrap{height:96%;gap:4px}.stage{margin:0 0 4px;font-size:12px}
 .node{width:32px;height:32px}.rail{top:18px}.node>svg{width:17px;height:17px}
 .words{padding-bottom:3px}h2{font-size:clamp(24px,6svh,32px)}
 .copy{font-size:14px;line-height:1.35;margin-top:5px}
 .bar{min-height:40px;padding-top:5px}.play{height:37px}
}
@media(max-width:639px) and (max-height:479px),(max-height:339px){
 .pin{height:auto;min-height:0;position:relative;top:0}.run{height:auto}.wrap{padding:26px 0}
 .middle{display:flex;flex-direction:column-reverse;align-items:center}.art{width:100%;height:51svh}.label,.example,.hint{display:none}
 .bar{justify-content:space-between}.node{width:31px;height:31px}.node>svg{width:17px}.rail{top:18px}
 .stage{font-size:13px}h2{font-size:9vw}.words{text-align:center}.copy{margin-inline:auto}.stage{justify-content:center}
}
:host([mode=slideshow]) .run{height:auto}
:host([mode=slideshow]) .pin{position:relative;top:0;height:auto;min-height:0;display:block}
:host([mode=slideshow]) .wrap{width:100%;height:auto;gap:14px}
:host([mode=slideshow]) .middle{display:flex;flex-direction:column;align-items:stretch}
:host([mode=slideshow]) .art{order:1;height:clamp(250px,36vh,350px);flex:none;width:100%;max-height:none;touch-action:pan-y;cursor:grab}
:host([mode=slideshow]) .words{order:2;padding:6px 0 0;text-align:left;min-height:158px}
:host([mode=slideshow]) .stage{justify-content:flex-start;font-size:13px;margin:0 0 8px}
:host([mode=slideshow]) h2{font-size:clamp(26px,2.3vw,34px);letter-spacing:-.04em}
:host([mode=slideshow]) h2 span{display:inline;white-space:normal}
:host([mode=slideshow]) .copy{margin:10px 0 0;font-size:16.5px;line-height:1.55;max-width:none}
:host([mode=slideshow]) .step .label,:host([mode=slideshow]) .hint,:host([mode=slideshow]) .mobile-scroll,:host([mode=slideshow]) .skip,:host([mode=slideshow]) .example{display:none}
:host([mode=slideshow]) .node{width:42px;height:42px}:host([mode=slideshow]) .node>svg{width:20px;height:20px}:host([mode=slideshow]) .rail{top:21px}
:host([mode=slideshow]) .step[aria-current=step] .node{box-shadow:0 0 0 5px #ff8a2520,0 4px 18px #ff81233b}
:host([mode=slideshow]) .bar{margin:0;padding-top:14px;min-height:0;gap:10px;justify-content:flex-start}
.arrow{display:none;width:46px;height:46px;border-radius:50%;border:1px solid #9ab9f259;place-items:center;color:#e6efff;transition:background-color .2s,border-color .2s}
.arrow:hover:not(:disabled){background:#ffffff14;border-color:#fff}
:host([mode=slideshow]) .arrow{display:grid}
.cta{display:none;margin-left:auto}:host([mode=slideshow]) .cta{display:inline-block}
@media(max-width:639px){:host([mode=slideshow]) .art{height:240px}:host([mode=slideshow]) .cta{display:none}:host([mode=slideshow]) .node{width:34px;height:34px}:host([mode=slideshow]) .rail{top:17px}:host([mode=slideshow]) .words{min-height:190px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}.scroll{transform:none}}
`;
  const navIcons = ['database', 'chat', 'phone', 'pin', 'deal', 'people', 'bank'];
  const descriptions = [
    'Ads, phone calls, SMS and email route into a single CRM. A seller record appears for 128 Maple Street.',
    'The text reads “We just received your inquiry. One of our representatives will be in touch soon.”',
    'The seller is relocating within 30 days. They ask $185,000. The roof needs work.',
    'Nearby comparable homes sold for $241,000, $248,000 and $246,000. Average sale price is $245,000.',
    'The seller accepts a $170,000 offer and signs the purchase agreement.',
    'The listing goes to three potential buyers. Buyer B accepts.',
    'Title cleared, documents signed and funds released. The bank confirms the deposit.',
  ];
  const clamp = (x, min = 0, max = 1) => Math.max(min, Math.min(max, x));
  class DealFlow extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.index = -1;
      this.playing = false;
      this.frame = 0;
      this.playFrame = 0;
    }
    connectedCallback() {
      if (this.abort) return;
      const root = this.shadowRoot;
      this.slide = this.getAttribute('mode') === 'slideshow';
      this.interval = Math.max(1500, parseInt(this.getAttribute('interval'), 10) || 3000);
      root.innerHTML = `<style>${css}</style>
   <section aria-label="From lead to closing. A seven-step example deal." class="run">
    <div class="pin"><div class="wrap">
     <nav aria-label="Deal stages" class="track">
      <div class="rail"><span class="progress"></span></div>
      ${stages.map(([name], i) => `<button type="button" class="step" aria-label="Step ${i + 1} of 7, ${name}" title="${name}"><span class="node">${ico(navIcons[i], 0, 0, 24)}</span><span class="label">${name}</span></button>`).join('')}
     </nav>
     <div class="middle">
       <div class="words" aria-live="polite" aria-atomic="true"></div>
       <div class="art" aria-hidden="true"><svg viewBox="0 0 680 510" xmlns="http://www.w3.org/2000/svg" role="presentation">${defs}
         <rect width="680" height="510" mask="url(#soft)" fill="url(#dots)"/>
         <g class="drawing"></g>
       </svg></div>
     </div>
     <div class="bar">
      <button type="button" class="arrow prev" aria-label="Previous step">${ico('prev', 0, 0, 20)}</button>
      <button type="button" class="play"></button>
      <button type="button" class="arrow next" aria-label="Next step">${ico('next', 0, 0, 20)}</button>
      <div class="hint"><span class="scroll">${ico('mouse', 0, 0, 18)}</span>Scroll to explore</div>
      <div class="example">${ico('pin', 0, 0, 18)}<span>Example deal<span class="property"> · 128 Maple St</span></span><span class="mobile-scroll">Scroll <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></svg></span></div>
      <button type="button" class="skip">Skip story</button>
      <a class="audit cta" href="${(this.getAttribute('audit-href') || '#').replace(/[^\w\-/#.:?=&]/g, '')}">Get your free audit</a>
     </div>
    </div></div>
   </section>`;
      this.abort = new AbortController();
      const on = (obj, type, fn) =>
        obj.addEventListener(type, fn, { passive: true, signal: this.abort.signal });
      const get = (x) => root.querySelector('.' + x);
      this.words = get('words');
      this.drawing = get('drawing');
      this.pin = get('pin');
      this.progress = get('progress');
      this.play = get('play');
      this.skip = get('skip');
      this.hint = get('hint');
      this.mobileHint = get('mobile-scroll');
      this.steps = Array.from(root.querySelectorAll('.step'));
      this.reduce = matchMedia('(prefers-reduced-motion:reduce)');
      const user = () => {
        this.userStopped = true;
        this.stop();
      };
      this.user = user;
      this.prev = get('prev');
      this.next = get('next');
      on(this.prev, 'click', () => { user(); this.seek(Math.max(0, this.index - 1)); });
      on(this.next, 'click', () => { user(); this.seek(Math.min(6, this.index + 1)); });
      if (this.slide) {
        const art = get('art');
        let x0 = null;
        on(art, 'pointerdown', (e) => { x0 = e.clientX; });
        on(art, 'pointerup', (e) => {
          if (x0 == null) return;
          const dx = e.clientX - x0;
          x0 = null;
          if (Math.abs(dx) < 40) return;
          user();
          this.seek(clamp(this.index + (dx < 0 ? 1 : -1), 0, 6));
        });
        on(this, 'mouseenter', () => this.hold(true));
        on(this, 'mouseleave', () => this.hold(false));
      }
      this.steps.forEach((item, i) => {
        on(item, 'click', () => {
          user();
          this.seek(i);
        });
        item.addEventListener(
          'keydown',
          (e) => {
            let k = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: 6 }[e.key];
            if (k == null) return;
            e.preventDefault();
            user();
            k = clamp(k, 0, 6);
            this.steps[k].focus({ preventScroll: true });
            this.seek(k);
          },
          { signal: this.abort.signal },
        );
      });
      on(this.play, 'click', () => {
        if (this.playing) user();
        else {
          this.userStopped = false;
          this.playAll();
        }
      });
      on(this.skip, 'click', () => {
        this.stop();
        this.leave();
      });
      const cancel = () => this.stop();
      for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown'])
        on(window, type, (e) => {
          if (this.slide) return;
          if (this.playing && (type === 'wheel' || !e.composedPath().includes(this.play))) cancel();
        });
      on(document, 'visibilitychange', () => {
        if (document.hidden) this.stop();
        else this.autoplay();
      });
      on(this.reduce, 'change', () => {
        this.stop();
        this.queue();
      });
      on(window, 'resize', () => this.queue());
      on(window, 'scroll', () => this.queue());
      this.resizeObserver = new ResizeObserver(() => this.queue());
      this.resizeObserver.observe(this);
      this.observer = new IntersectionObserver(
        (entries) => {
          this.visible = entries[0].isIntersecting;
          this.toggleAttribute('data-idle', !this.visible);
          if (this.visible) {
            this.queue();
            this.autoplay();
          } else this.stop();
        },
        { rootMargin: '50px' },
      );
      this.observer.observe(this);
      this.visible = true;
      this.index = -1;
      this.sync();
    }
    disconnectedCallback() {
      this.abort?.abort();
      this.abort = null;
      this.observer?.disconnect();
      this.resizeObserver?.disconnect();
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.stop();
    }
    // Slideshow mode: start on its own once visible, unless the visitor took control.
    autoplay() {
      if (!this.slide || this.userStopped || this.playing || this.reduce.matches || !this.visible) return;
      if (this.index >= 6 && this.started) return;
      this.started = true;
      this.playAll();
    }
    hold(on) {
      if (!this.slide || !this.playing) return;
      this.held = on;
      clearTimeout(this.timer);
      if (!on) this.timer = setTimeout(this.advance, this.interval);
    }
    queue() {
      if (!this.frame && this.visible)
        this.frame = requestAnimationFrame(() => {
          this.frame = 0;
          this.sync();
        });
    }
    // Measure the sticky travel in document coordinates so the section can sit below any content.
    metrics() {
      const r = this.getBoundingClientRect(),
        top = parseFloat(getComputedStyle(this.pin).top) || 0;
      return {
        y: window.scrollY + r.top - top,
        span: Math.max(0, r.height - this.pin.getBoundingClientRect().height),
      };
    }
    sync() {
      if (this.slide) {
        this.compact = true;
        this.show(Math.max(0, this.index));
        return;
      }
      const { y, span } = this.metrics();
      this.compact = span < 2;
      const p = this.compact ? Math.max(0, this.index) : clamp((scrollY - y) / span) * 6;
      this.show(p);
    }
    show(p) {
      this.p = p;
      this.progress.style.transform = 'scaleX(' + p / 6 + ')';
      const i = Math.round(p);
      let drift = this.reduce.matches ? 0 : p - i;
      this.drawing.style.transform =
        'translateY(' + -23 * drift + 'px) scale(' + (1 - 0.018 * Math.abs(drift)) + ')';
      if (i === this.index) return;
      this.index = i;
      this.steps.forEach((b, k) => {
        b.classList.toggle('past', k < i);
        if (k === i) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });
      const [name, a, b, copy] = stages[i];
      this.words.innerHTML = `<div class="appear"><div class="stage"><span>0${i + 1} / 07</span><span class="rule"></span>${name}</div>
   <h2><span>${a}</span> <span>${b}</span></h2><p class="copy">${copy}</p>
   <span class="sr">${descriptions[i]}</span></div>`;
      this.drawing.innerHTML = sceneFns[i]();
      this.controls();
    }
    controls() {
      const done = this.index === 6;
      this.play.innerHTML =
        ico(this.playing ? 'pause' : done ? 'replay' : 'play', 0, 0, 20) +
        (this.playing ? 'Pause' : done ? 'Replay' : this.index > 0 ? 'Play' : 'Play all');
      this.play.setAttribute(
        'aria-label',
        this.playing
          ? 'Pause walkthrough'
          : done
            ? 'Replay all stages'
            : this.index > 0
              ? 'Play from this step'
              : 'Play all stages',
      );
      this.skip.textContent = done ? 'Continue' : 'Skip story';
      this.prev.disabled = this.index <= 0;
      this.next.disabled = done;
      this.hint.style.visibility = this.playing || this.compact || done ? 'hidden' : 'visible';
      this.mobileHint.style.display = this.playing || this.compact || done ? 'none' : '';
    }
    seek(i) {
      if (this.slide) {
        this.show(i);
        return;
      }
      let { y, span } = this.metrics();
      if (span < 2) {
        this.show(i);
        return;
      }
      window.scrollTo({ top: y + (span * i) / 6, behavior: 'instant' });
      this.show(i);
    }
    stop() {
      if (!this.playing) return;
      this.playing = false;
      clearTimeout(this.timer);
      cancelAnimationFrame(this.playFrame);
      this.playFrame = 0;
      this.controls();
    }
    // Use the same physical scroll positions for manual, automatic and keyboard navigation.
    playAll() {
      this.playing = true;
      this.controls();
      if (this.slide) {
        this.show(this.index >= 6 || this.index < 0 ? 0 : this.index);
        this.advance = () => {
          if (!this.playing || this.held) return;
          if (this.index >= 6) return this.stop();
          this.show(this.index + 1);
          if (this.index >= 6) return this.stop();
          this.timer = setTimeout(this.advance, this.interval);
        };
        this.timer = setTimeout(this.advance, this.interval);
        return;
      }
      const base = this.index === 6 ? 0 : this.index;
      this.seek(base);
      let start = performance.now(),
        last = -1;
      const tick = (now) => {
        if (!this.playing) return;
        const elapsed = (now - start) / 4150,
          which = Math.floor(elapsed),
          step = base + which;
        if (step >= 6) {
          this.seek(6);
          this.stop();
          return;
        }
        const fraction = clamp((elapsed - which - 0.78) / 0.22);
        const p = step + (this.reduce.matches || this.compact ? 0 : fraction * fraction * (3 - 2 * fraction));
        if (p !== last) {
          this.seek(p);
          last = p;
        }
        this.playFrame = requestAnimationFrame(tick);
      };
      this.playFrame = requestAnimationFrame(tick);
    }
    leave() {
      const target = document.getElementById(this.getAttribute('next-id') || 'after-story');
      const { y } = this.metrics();
      const next = target || this.nextElementSibling || this.parentElement?.nextElementSibling;
      const bar = parseFloat(getComputedStyle(this.pin).top) || 0;
      const dest = next ? next.getBoundingClientRect().top + scrollY - bar : y + this.offsetHeight;
      if (next?.focus) {
        if (!next.hasAttribute('tabindex')) next.setAttribute('tabindex', '-1');
        next.focus({ preventScroll: true });
      }
      window.scrollTo({ top: dest, behavior: 'instant' });
    }
  }
  customElements.define(tag, DealFlow);
})();
