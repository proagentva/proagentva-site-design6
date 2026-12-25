/* Pro Agent VA • Paired, scroll-driven example. Mount <pa-deal-compare> inside a dark section. */
(() => {
  'use strict';
  const tag = 'pa-deal-compare';
  if (typeof window === 'undefined' || !window.customElements || customElements.get(tag)) return;

  // Step label, two outcomes and the short explanation for each.
  const stages = [
    [
      'Lead intake',
      'Four channels, no shared record',
      'One lead in your CRM',
      'The seller’s inquiry gets buried among calls, form submissions, texts and emails.',
      'Ads, calls, texts and emails feed one CRM. The seller’s details stay together.',
    ],
    [
      'First reply',
      'The seller is still waiting',
      'The seller gets an instant text',
      'Hours pass without a reply. The seller starts reaching out to other investors.',
      'An automatic text confirms the inquiry and tells the seller to expect a call.',
    ],
    [
      'Seller call',
      'A missed call and missing details',
      'One call answers four questions',
      'The seller leaves a voicemail. The timeline, asking price and repairs are still unknown.',
      'We confirm urgency, motivation, asking price and property condition with the seller.',
    ],
    [
      'Underwriting',
      'Only asking prices are visible',
      'Three nearby sales guide the offer',
      'Asking prices fill the screen, but they don’t tell you what similar homes sold for.',
      'We compare recent sales on a map, then factor in repairs and costs before making an offer.',
    ],
    [
      'Contract',
      'The offer goes out late',
      'The seller signs for $170,000',
      'The seller is weighing other offers. The delay leaves less time to find a buyer.',
      'We send the offer, confirm acceptance and collect the seller’s signature.',
    ],
    [
      'Buyer outreach',
      'The deadline is getting close',
      'A buyer accepts at $185,000',
      'The contract comes back late. One buyer passes and the others haven’t replied.',
      'We market the property to qualified buyers. One accepts the terms and moves forward.',
    ],
    [
      'Closing',
      'The contract expires',
      'The assignment fee hits the bank',
      'No buyer commits before the deadline. The deal falls through and no fee is earned.',
      'We coordinate title, paperwork and closing. The bank confirms the $15,000 deposit.',
    ],
  ];
  const icon = {
    megaphone: '<path d="M3 10v4a1 1 0 0 0 1 1h2l5 4V5L6 9H4a1 1 0 0 0-1 1Z"/><path d="M15 8.5a5 5 0 0 1 0 7M18 5.5a9 9 0 0 1 0 13"/>',
    browser:
      '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 6.5h.05M9 6.5h.05M7 13h10M7 16h6"/>',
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
        38,
        24,
        box(0, 7, 336, 422, 50, '#061025') +
          box(0, 0, 336, 417, 50, '#6485b2', '#96b4e4') +
          box(4, 4, 328, 410, 47, '#07132e') +
          box(13, 13, 310, 392, 39, 'url(#paper)') +
          box(119, 21, 97, 20, 13, '#081430') +
          portrait(72, 85, 0, 28) +
          txt(119, 93, 'Seller', 23, titleColor) +
          path('M32 126h272', 'none', '#ccdaed', 1.5) +
          box(32, 145, 267, 92, 16, '#dbe8ff') +
          txt(48, 181, 'I’d like to sell my house', 21) +
          txt(48, 210, 'on Maple St.', 21) +
          box(114, 383, 107, 6, 3, '#7187ab'),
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
          txt(88, 408, '$185,000', 23, slate),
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
  // Alternative timeline. The same property stays identifiable even as the paperwork piles up.
  Object.assign(icon, {
    cross: '<path d="m6 6 12 12M18 6 6 18" stroke-width="2.7"/>',
    prev: '<path d="M20 12H4m7-7-7 7 7 7" stroke-width="2"/>',
    next: '<path d="M4 12h16m-7-7 7 7-7 7" stroke-width="2"/>',
    alert: '<path d="M12 5v9m0 4v.1" stroke-width="3.2"/>',
    time: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
    undone: '<path d="M7 8a5 5 0 0 1 10 1c0 3-5 3-5 6M12 19v.2" stroke-width="2.7"/>',
    missed: '<path d="m3 3 6.5 6.5L16 3M3 8V3h5M2 19v-3q10-8 20 0v3l-5 1-1-3a10 10 0 0 0-8 0l-1 3Z"/>',
    file: '<path d="M4 3h11l5 5v13H4ZM14 3v6h6M8 13h8M8 17h5"/>',
    expand: '<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5M7 10h6m-3-3v6"/>',
    down: '<path d="M12 3v18m-7-7 7 7 7-7"/>',
  });
  const red = '#f85564',
    wine = '#b72d48',
    blush = '#ffe3e6',
    ash = '#58637c',
    dark = '#27314a';
  const turn = (angle, x, y, body) =>
    '<g transform="rotate(' + angle + ' ' + x + ' ' + y + ')">' + body + '</g>';
  const paper = (x, y, w, h, r = 22) =>
    box(x, y + 10, w, h, r, '#050b253f') + box(x, y, w, h, r, 'url(#mist)', '#f8f9ff');
  const warn = (x, y, r = 19, id = 'alert') =>
    dot(x, y, r, red) + ico(id, x - r * 0.64, y - r * 0.64, 1.28 * r, 'white');
  const ribbon = (x, y, w, label, id = 'time') =>
    box(x, y, w, 49, 24.5, blush) + ico(id, x + 14, y + 11, 27, wine) + txt(x + 50, y + 33, label, 23, wine);
  const multi = (x, y, list, size, color = dark, leading = size * 1.3) =>
    list.map((s, i) => txt(x, y + i * leading, s, size, color)).join('');
  const ghost = (x, y, scale) => '<g class="muted">' + use('villa', x, y, scale) + '</g>';
  const extraDefs =
    '<defs><linearGradient id="mist" x1=".1" x2=".25" y2="1"><stop stop-color="#fffdfd"/><stop offset="1" stop-color="#d6dbea"/></linearGradient><linearGradient id="case" x1="0" x2=".85" y2="1"><stop stop-color="#a5b7d6"/><stop offset=".53" stop-color="#36415d"/><stop offset=".58" stop-color="#74849f"/><stop offset="1" stop-color="#4b5369"/></linearGradient></defs>';
  function clutter() {
    // Loose, independently animated notifications surround a phone with no unified record.
    const notice = (x, y, angle, i, id, a, b, n) =>
      animate(
        turn(
          angle,
          x + 125,
          y + 50,
          paper(x, y, 252, 100, 20) +
            box(x + 15, y + 21, 58, 58, 17, blush) +
            ico(id, x + 27, y + 33, 34, wine) +
            txt(x + 86, y + 42, a, 24, dark) +
            txt(x + 86, y + 75, b, 20, ash, 'start', false) +
            animate(
              dot(x + 234, y + 2, 24, '#fff') +
                dot(x + 234, y + 2, 21, red) +
                txt(x + 234, y + 10, n, 22, white, 'middle'),
              300 + i * 120,
              'pop',
            ),
        ),
        100 + 127 * i,
        'scatter',
      );
    return (
      animate(
        turn(
          -7,
          335,
          250,
          box(206, 45, 262, 411, 42, '#11182a') +
            box(206, 37, 262, 410, 42, 'url(#case)') +
            box(210, 41, 254, 402, 38, '#141c31') +
            box(219, 51, 236, 382, 31, '#c7cddd') +
            box(295, 62, 81, 18, 9, '#151d2d') +
            ghost(231, 102, 0.58) +
            txt(338, 295, '128 Maple St', 24, dark, 'middle') +
            repeat(3, (i) => box(266, 317 + 22 * i, 142 - i * 13, 9, 4, '#919db4')) +
            box(290, 412, 89, 7, 4, '#6c788d'),
        ),
        0,
        'lift',
      ) +
      notice(20, 103, -9, 0, 'browser', 'Web form', 'New inquiry', '3') +
      notice(404, 57, 8, 1, 'mail', 'Email', 'Unread', '12') +
      notice(18, 315, 7, 2, 'phone', 'Calls', 'Missed', '5') +
      notice(397, 287, -9, 3, 'chat', 'SMS', 'Unanswered', '7') +
      animate(at(314, 375, warn(0, 0, 37)), 780, 'pop')
    );
  }
  function waiting() {
    const clock =
      dot(283, 228, 176, '#101a34') +
      dot(283, 220, 176, 'url(#case)') +
      dot(283, 220, 166, 'url(#mist)') +
      repeat(60, (i) =>
        turn(i * 6, 283, 220, box(281, 66, 4, i % 5 === 0 ? 19 : 8, 2, i % 5 === 0 ? '#384965' : '#a6b1c4')),
      ) +
      '<g class="minutes">' +
      box(276, 104, 14, 121, 7, dark) +
      '</g><g class="hours">' +
      box(277, 147, 12, 80, 6, red) +
      '</g>' +
      dot(283, 220, 14, dark) +
      dot(283, 220, 7, red);
    return (
      animate(clock, 0, 'pop') +
      animate(
        turn(
          6,
          504,
          132,
          paper(385, 55, 259, 115, 25) +
            portrait(429, 111, 0, 31) +
            txt(473, 102, 'Seller', 23, dark) +
            txt(473, 136, 'Hello?', 26, wine),
        ),
        360,
        'send',
      ) +
      animate(
        paper(195, 302, 417, 153) +
          ico('time', 219, 326, 39, wine) +
          txt(272, 356, '4 hours later', 33, dark) +
          box(221, 382, 360, 53, 13, blush) +
          txt(401, 417, 'No reply yet', 27, wine, 'middle'),
        780,
        'enter',
      )
    );
  }
  function missed() {
    return (
      animate(
        turn(
          -5,
          198,
          243,
          paper(27, 104, 300, 303) +
            portrait(166, 184, 0, 56) +
            txt(166, 280, 'Seller', 30, dark, 'middle') +
            box(48, 312, 225, 56, 27, blush) +
            ico('missed', 65, 325, 30, wine) +
            txt(106, 348, 'Missed call', 24, wine),
        ),
        70,
      ) +
      animate(
        turn(
          4,
          461,
          250,
          paper(280, 49, 369, 403) +
            txt(309, 103, 'Call notes', 31, dark) +
            path('M309 125h306', 'none', '#c0c9d5', 2) +
            ['Urgency', 'Motivation', 'Asking price', 'Condition']
              .map((v, i) =>
                animate(
                  txt(309, 175 + i * 76, v, 23, ash) +
                    path('M309 ' + (197 + i * 76) + 'h210', 'none', '#adb8cb', 2) +
                    warn(595, 175 + i * 76, 19, 'undone'),
                  220 + 145 * i,
                  'pop',
                ),
              )
              .join(''),
        ),
        70,
      ) +
      animate(warn(285, 57, 27), 720, 'pop')
    );
  }
  function tabs() {
    const tab = (x, y, w, a, heading, total, i) =>
      animate(
        turn(
          a,
          x + w / 2,
          y + 100,
          paper(x, y, w, 213, 18) +
            box(x + 10, y + 10, w - 20, 43, 11, '#c9d0df') +
            repeat(3, (j) => dot(x + 29 + j * 18, y + 31, 5.5, j ? '#8a99b4' : '#eb6770')) +
            txt(x + 92, y + 39, heading, 22, dark) +
            ghost(x + 18, y + 75, 0.38) +
            (i === 0
              ? box(x + 170, y + 95, 120, 12, 6, '#bec6d2') + box(x + 170, y + 128, 85, 10, 5, '#cbd2da')
              : txt(x + (i === 1 ? 187 : 166), y + 118, total, 27, dark) +
                txt(x + (i === 1 ? 193 : 166), y + 155, 'List price', 22, ash, 'start', false)),
        ),
        110 + i * 113,
        'scatter',
      );
    return (
      tab(54, 41, 383, -6, 'Property listing', '$295,000', 0) +
      tab(265, 111, 375, 8, 'New listing', '$279,000', 1) +
      tab(41, 220, 391, 1, 'Saved listing', '$255,000', 2) +
      animate(
        turn(
          -7,
          500,
          345,
          paper(375, 293, 274, 169) +
            box(394, 313, 235, 58, 12, '#2f3850') +
            txt(607, 353, '$  ? ? ?', 33, '#ffb9c0', 'end') +
            repeat(
              5,
              (j) =>
                box(394 + j * 48, 389, 41, 48, 9, j === 4 ? red : '#bac5d6') +
                txt(414 + j * 48, 422, ['+', '−', '×', '÷', '='][j], 28, j === 4 ? white : dark, 'middle'),
            ),
        ),
        540,
        'pop',
      )
    );
  }
  function late() {
    return (
      animate(
        turn(
          -5,
          309,
          251,
          paper(103, 38, 419, 422, 23) +
            box(126, 64, 51, 51, 14, '#e1e4f1') +
            ico('file', 136, 75, 30, ash) +
            txt(189, 99, 'Offer', 30, dark) +
            path('M129 136H496', 'none', '#b8c1d3', 2) +
            txt(129, 181, '128 Maple St', 25, dark) +
            repeat(3, (i) => box(130, 215 + 26 * i, 300 - i * 35, 10, 5, '#b4bfd0')) +
            box(131, 335, 141, 49, 9, '#c2c9d6') +
            txt(201, 368, 'Unsigned', 22, ash, 'middle') +
            path('M130 394H390', 'none', ash, 2),
        ),
        0,
      ) +
      animate(
        turn(
          6,
          518,
          162,
          paper(362, 80, 287, 136) +
            portrait(407, 140, 0, 31) +
            multi(452, 131, ['I have another', 'offer, too.'], 24, dark),
        ),
        290,
        'send',
      ) +
      animate(
        turn(
          -6,
          455,
          334,
          box(299, 307, 320, 83, 18, '#ffdce1', '#f67d8c') +
            ico('time', 328, 328, 39, wine) +
            txt(385, 357, 'Sent 3 days late', 26, wine),
        ),
        702,
        'pop',
      )
    );
  }
  function idle() {
    return (
      animate(
        paper(26, 64, 288, 359) +
          box(40, 79, 260, 182, 15, '#c4cddd') +
          ghost(58, 88, 0.62) +
          txt(50, 309, '128 Maple St', 26, dark) +
          ribbon(48, 343, 235, '1 day left'),
      ) +
      ['No reply', 'Passed', 'No reply']
        .map((label, i) => {
          let y = 123 + 130 * i;
          return (
            '<path d="M314 245 C368 245 326 ' +
            y +
            ' 399 ' +
            y +
            '" stroke="#a9adbd" opacity=".7" stroke-dasharray="6 14" stroke-width="3" fill="none"/>' +
            animate(
              turn(
                [4, -3, 4][i],
                519,
                y,
                paper(389, y - 50, 268, 100, 18) +
                  portrait(435, y, 1 + i, 31) +
                  txt(479, y - 6, 'Buyer ' + ['A', 'B', 'C'][i], 24, dark) +
                  txt(479, y + 26, label, 23, wine),
              ),
              120 + i * 215,
              'scatter',
            )
          );
        })
        .join('')
    );
  }
  // Both endings show the same kind of fee, before expenses.
  function outcome(won) {
    const color = won ? emerald : wine;
    const label = won ? 'Closing complete' : 'Closing missed';
    const bits = won
      ? ['Title cleared', 'Documents signed', 'Funds released']
      : ['Deadline passed', 'No buyer confirmed', 'Contract expired'];
    const scene =
      paper(77, 42, 451, 309) +
      txt(109, 97, label, 32, dark) +
      path('M108 120H490', 'none', '#c2cbdc', 2) +
      bits
        .map((v, i) =>
          animate(
            (won ? ok(130, 162 + i * 52, 15) : warn(130, 162 + i * 52, 15, 'cross')) +
              txt(162, 171 + i * 52, v, 25, dark),
            100 + 137 * i,
            'enter',
          ),
        )
        .join('');
    const marker = animate(
      dot(531, 170, 83, won ? '#23e8ae20' : '#f94f6427') +
        dot(531, 170, 63, won ? '#12bd8b' : red) +
        ico(won ? 'check' : 'cross', 495, 134, 72, white),
      480,
      'pop',
    );
    const result = animate(
      panel(175, 299, 425, 179, 25) +
        box(201, 326, 61, 61, 19, won ? '#deebff' : blush) +
        ico('bank', 214, 339, 35, won ? '#3062d3' : wine) +
        txt(279, 365, 'Assignment fee', 29, dark) +
        txt(207, 447, won ? '+$15,000' : '$0', 64, color) +
        (won ? ok(545, 425, 22) : warn(545, 425, 22, 'cross')),
      630,
      'send',
    );
    const confetti = won
      ? repeat(15, (i) => {
          const a = (i * 2 * Math.PI) / 15,
            r = 99 + (i % 3) * 8;
          return animate(
            at(
              531 + Math.cos(a) * r,
              170 + Math.sin(a) * r,
              turn(i * 31, 0, 0, box(-4, -7, 8, 14, 2, [orange, '#69efc6', '#80baff', white][i % 4])),
            ),
            620 + 23 * i,
            'burst',
          );
        })
      : '';
    return animate(scene) + marker + result + confetti;
  }
  const before = [clutter, waiting, missed, tabs, late, idle, () => outcome(false)];
  const after = [intake, sms, qualification, underwriting, contract, buyers, () => outcome(true)];

  const css = `:host([data-idle]) *{animation-play-state:paused!important}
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
:host {
 display:block;position:relative;isolation:isolate;background:transparent;min-width:0;--top:var(--deal-top,0px);--v:calc(100svh - var(--top));
 --accent:var(--deal-accent,#ff974b);--h:var(--deal-heading,Manrope,Inter,Arial,sans-serif);--b:var(--deal-body,Inter,Arial,sans-serif);
 color:#f8fbff;font:400 16px/1.5 var(--b)
}
*{box-sizing:border-box}button{appearance:none;cursor:pointer;padding:0;border:0;background:none;touch-action:manipulation;color:inherit;font:inherit}
button:focus-visible{outline:3px solid #8bcaff;outline-offset:4px;border-radius:6px}
button:disabled{opacity:.32;cursor:default}svg{display:block;overflow:visible;flex-shrink:0}
.heavy{font-family:var(--h);font-weight:700;letter-spacing:-.026em}.normal{font-family:var(--b);font-weight:400;letter-spacing:-.012em}
.sr{position:absolute;top:0;left:0;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.run{position:relative;height:calc(var(--v) + 6 * clamp(280px,48svh,600px))}
.pin{position:sticky;top:var(--top);height:var(--v);display:grid;place-items:center}
.wrap{width:min(89%,1380px);height:min(100%,1100px);padding:clamp(18px,4.1svh,62px) 0 clamp(16px,2.5svh,40px);display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;gap:clamp(15px,2.9svh,36px)}
.head{text-align:center;position:relative}
h2,h3,h4,p{margin:0}h2{font:700 clamp(36px,min(4.15vw,6.5svh),69px)/1.08 var(--h);letter-spacing:-.057em;text-wrap:balance}
h2 span{color:var(--accent)}
.track{margin:0 auto;width:100%;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));position:relative;--r:40px}
.rail{position:absolute;top:calc(var(--r)/2);left:calc(100% / 14);right:calc(100% / 14);height:2px;background:#8cabd24d;isolation:isolate}
.progress{display:block;height:100%;background:linear-gradient(90deg,#f97826,#ffac56);transform-origin:left;transform:scaleX(0)}
.step{display:flex;flex-direction:column;align-items:center;gap:8px;font:700 clamp(13px,1.06vw,16px)/1.25 var(--h);color:#abbfdf;position:relative;transition:color .24s;letter-spacing:-.012em}
.node{display:grid;place-items:center;width:var(--r);height:var(--r);border-radius:50%;background:#102547;border:1px solid #39537b;color:#afc4e9;transition:color .25s,background .25s,box-shadow .35s,border-color .35s}
.step:hover .node{color:white;border-color:var(--accent)}
.step.past .node{background:#1c3257;border-color:#ea8d43;color:#ffae68}
.step[aria-current=step]{color:#ffae6d}.step[aria-current=step] .node{color:#10203a;background:linear-gradient(140deg,#ffbf72,#ff7616);border-color:#ffa751;box-shadow:0 0 0 6px #ff822120,0 4px 26px #ff812333}
.comparison{display:grid;grid-template-columns:1fr 50px 1fr;min-height:0;position:relative;padding-top:clamp(0px,.7svh,10px)}
.lane{display:grid;grid-template-rows:auto minmax(0,1fr) auto;align-items:center;justify-items:center;min-width:0;min-height:0;gap:clamp(6px,1.25svh,20px);position:relative;text-align:center}
.lane h3{display:flex;align-items:center;justify-content:center;gap:9px;font:700 clamp(19px,min(1.7vw,3.1svh),28px)/1.2 var(--h);letter-spacing:-.04em}
.signal{display:grid;place-items:center;width:1.14em;height:1.14em;border-radius:50%}
.signal svg{width:.82em;height:.82em}
.bad .signal{background:#ff6670;color:#180e21;box-shadow:0 0 25px #ff5b732f}
.good .signal{background:#43e2b1;color:#092b2d;box-shadow:0 0 25px #43e2b132}
.bad h3{color:#ff939c}.good h3{color:#69f0c5}
.divider{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;margin:6px 0 0}
.divider:before,.divider:after{content:"";width:1px;background:linear-gradient(transparent,#a0b5d377);flex:1}
.divider:after{transform:rotate(180deg)}
.divider b{display:grid;place-items:center;height:43px;width:43px;border-radius:50%;color:#d4e1f8;font:700 14px var(--h);border:1px solid #8faed755;box-shadow:inset 0 1px 2px #ffffff0a;background:#15294d}
.art{position:relative;width:98%;height:100%;min-width:0;min-height:0;isolation:isolate}
.art:before{content:"";position:absolute;inset:-5% -1%;background:radial-gradient(ellipse closest-side,var(--glow) 2%,transparent);pointer-events:none}
.bad{--glow:#af4d652e}.good{--glow:#2c79e04a}
.art>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.drawing{transform-box:view-box;transform-origin:center}
.muted{filter:saturate(.3)}
.notes{width:100%;min-height:calc(1.22 * var(--size) + 3.14 * var(--small) + 9px);--size:clamp(20px,min(2.04vw,3.1svh),33px);--small:clamp(15px,min(1.21vw,2.04svh),19px);padding:0 2%}
.notes h4{font:700 var(--size)/1.22 var(--h);letter-spacing:-.038em;text-wrap:balance}
.notes p{font-size:var(--small);line-height:1.5;letter-spacing:-.012em;color:#c8d5eb;max-width:32em;margin:8px auto 0;text-wrap:pretty}
.bar{position:relative;display:grid;align-items:center;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:18px;border-top:1px solid #96b8e035;padding-top:clamp(12px,2.2svh,24px);font-size:14px;color:#c3d4ec}
.tools,.advance,.hint,.illustrative,.play,.skip,.name{display:flex;align-items:center;gap:10px}
.advance{justify-content:flex-end}
.play{height:44px;gap:7px;justify-content:center;min-width:116px;padding:0 17px;background:#f7faff;color:#0a1b3b;border-radius:26px;font:700 15px var(--h);transition:background .2s}
.play:hover{background:#ffaf6e}
.hint{margin-left:10px}
.skip{text-decoration:underline;text-underline-offset:4px;text-decoration-color:#8aa8d2;padding:9px 11px;color:#d6e6ff;white-space:nowrap}
.skip:hover{color:white;text-decoration-color:white}
.arrow{border:1px solid #91b8e665;display:grid;place-items:center;border-radius:50%;width:42px;height:42px;color:white}
.arrow:not(:disabled):hover{background:#ffffff1b;border-color:#f8b37c}
.illustrative{gap:6px;justify-content:center;text-align:center}
.illustrative svg{color:#99bff0}
.scroll{animation:scroll 1.8s ease-in-out infinite}
.name,.shortnote{display:none}
.scatter,.burst{animation:scatter .6s var(--delay) cubic-bezier(.18,.8,.15,1.15) both;transform-origin:center;transform-box:fill-box}
.burst{animation:burst .78s var(--delay) cubic-bezier(.21,.55,.18,1) both}
.minutes,.hours{transform-origin:283px 220px;animation:clock 2.8s ease-in-out both}
.hours{animation-name:clockSlow}
@keyframes clock{from{transform:rotate(10deg)}to{transform:rotate(1440deg)}}
@keyframes clockSlow{from{transform:rotate(0deg)}to{transform:rotate(120deg)}}
@keyframes burst{from{transform:scale(.2) translateY(17px);opacity:0}60%{transform:scale(1.25) translateY(-7px);opacity:1}to{transform:translateY(3px);opacity:.85}}
@keyframes scatter{0%{transform:rotate(-9deg) scale(.84) translateY(-32px);opacity:0}100%{transform:none;opacity:1}}
@media(max-width:1080px){.wrap{width:93%}.hint{margin:0}.illustrative,.hint{font-size:13px}.tools,.advance{gap:8px}.step{font-size:13px}.notes{padding:0 1%}.notes p{max-width:28em}.comparison{grid-template-columns:1fr 42px 1fr}}
@media(max-width:960px){.hint{display:none}.step{font-size:12px}.notes{--size:clamp(18px,2.18vw,22px);--small:15px}.notes h4{min-height:2.44em;display:grid;align-content:center}.notes p{margin-top:4px;min-height:4.5em}.divider b{width:35px;height:35px;font-size:12px}.bar{gap:7px}.arrow{width:37px;height:37px}}
@media(max-height:760px) and (min-width:761px){
 .wrap{padding:2.9svh 0 2.1svh;gap:2.22svh}.track{--r:35px}.node svg{width:19px}.step{gap:6px}
 .bar{padding-top:10px}.play{height:38px}.arrow{height:37px;width:37px}
 .notes p{margin-top:6px;line-height:1.39}.lane{gap:6px}.comparison{padding-top:0}
}
@media(max-height:610px) and (min-width:761px){
 .track{--r:32px}.label,.head,.hint{display:none}.wrap{grid-template-rows:auto minmax(0,1fr) auto;gap:10px;padding:10px 0}
 .notes{min-height:0;--size:18px;--small:14px}.notes h4,.notes p{min-height:0}
 .illustrative{display:none}.name{display:flex;justify-content:center}.lane h3{font-size:17px}
 .bar{padding-top:6px}.play,.arrow{height:33px}.arrow{width:33px}
}
@media(max-width:760px) and (min-height:530px){
 .wrap{width:min(92%,570px);padding:2.4svh 0 1.6svh;gap:1.55svh}
 .head h2{font-size:clamp(26px,min(8vw,4.6svh),41px)}
 h2 span{display:block}.track{--r:36px}.label{display:none}.node svg{width:19px;height:19px}
 .comparison{display:grid;grid-template-columns:1fr;grid-template-rows:1fr 15px 1fr;gap:1.1svh;padding-top:0}
 .divider{flex-direction:row;margin:0;gap:7px}.divider:before,.divider:after{width:auto;height:1px;background:linear-gradient(90deg,transparent,#a0b5d37d)}.divider b{font-size:10px;height:25px;width:25px}
 .lane{gap:3px;grid-template-rows:auto minmax(0,1fr) auto}
 .lane h3{font-size:clamp(15px,2.05svh,21px);gap:6px}.art{width:100%}
 .notes{--size:clamp(17px,2.35svh,24px);--small:clamp(13px,1.75svh,16px);min-height:0}
 .notes h4{min-height:0}.notes p{display:none}
 .name{display:flex;justify-content:center;color:#ffb579;text-transform:uppercase;letter-spacing:.09em;font:700 12px var(--h);gap:7px;margin-top:12px}
 .name i{font-style:normal;color:#acc4e6}
 .bar{display:flex;justify-content:space-between;padding-top:1.35svh;gap:3px;font-size:13px}
 .play{height:39px;min-width:90px;padding:0 10px;font-size:14px;gap:4px}.play svg{width:17px}
 .advance{gap:5px}.skip{font-size:13px;padding:7px 4px}.arrow{height:34px;width:34px}.arrow svg{width:17px}
 .illustrative{font-size:12px}.longnote,.illustrative svg{display:none}.shortnote{display:block}.shortnote small{display:block;font-size:11px;line-height:1.15;color:#a6c0e2}
}
@media(max-width:760px) and (min-height:530px) and (max-height:710px) {
 .head h2{font-size:clamp(17px,5.25vw,27px)}h2 span{display:inline}.track{--r:31px}.name{margin-top:7px;font-size:11px}
 .notes{--size:clamp(15px,4.5vw,18px)}.lane h3{font-size:14px}.wrap{padding:1.8svh 0 1.3svh;gap:1.35svh}
 .lane{gap:1px}.bar{padding-top:7px}.play,.arrow{height:34px}.arrow{width:34px}
}
@media(max-width:370px){.bar{font-size:12px}.advance{gap:5px}.skip{font-size:12px;padding:5px 3px}.play{min-width:70px;font-size:13px;padding:0 7px}.play svg{width:15px}.arrow{width:30px;height:30px}.track{--r:30px}.notes{--size:15px}.illustrative{font-size:11px}}
@media(max-width:760px) and (min-height:920px){.notes p{display:block;min-height:0;max-width:31em;line-height:1.28}.notes{--size:20px;--small:15px}}
@media(max-height:529px){
 .head h2,.step .label,.hint,.illustrative,.notes p{display:none}.name{display:flex;font:700 13px var(--h);color:var(--accent);justify-content:center}
 .name i{font-style:normal}.wrap{width:94%;grid-template-rows:auto auto minmax(0,1fr) auto;gap:5px;padding:6px 0}
 .track{--r:28px}.node svg{width:16px;height:16px}.comparison{padding-top:0;grid-template-columns:1fr 22px 1fr}.lane h3{font-size:14px;gap:4px}.lane{gap:3px}
 .notes{min-height:0;--size:15px}.notes h4{min-height:0}.divider b{width:22px;height:22px;font-size:10px}
 .bar{display:flex;justify-content:space-between;gap:3px;padding-top:5px;font-size:13px}.play,.arrow{height:32px;font-size:13px}.arrow{width:32px}
}
@media(max-height:330px),(max-width:509px) and (max-height:529px){
 .run{height:auto}.pin{position:relative;top:0;height:auto}.wrap{height:auto;gap:15px;padding:15px 0}.art{height:175px}.comparison{grid-template-columns:1fr;gap:14px}
 .divider{flex-direction:row;gap:7px}.divider:before,.divider:after{height:1px}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}.hours{transform:rotate(120deg)}}
.enlarge{display:none}
.details{width:min(92vw,540px);color:white;border:1px solid #526b91;border-radius:24px;background:linear-gradient(140deg,#17284a,#0e224b);padding:18px 18px 24px;max-height:92svh;overscroll-behavior:contain;box-shadow:0 20px 60px #0005}
.details::backdrop{background:#050f25e6}
.detail-top{display:flex;align-items:center;justify-content:space-between;font:700 17px var(--h);letter-spacing:-.03em}
.dismiss,.enlarge span{display:grid;place-items:center;border:1px solid #92afd666;border-radius:50%;width:36px;height:36px;background:#152a51}
.detail-visual{width:100%;margin:10px auto 18px;max-height:49svh}
.details h3{font:700 24px/1.16 var(--h);letter-spacing:-.04em;margin:0 0 10px}
.description{color:#dae4f8;font:400 16px/1.47 var(--b)}
@media(max-width:960px),(max-height:670px){
 .enlarge{display:flex;position:absolute;align-items:flex-end;justify-content:flex-end;inset:0;width:100%;height:100%;cursor:zoom-in;padding:0 2px 0 0}
 .enlarge span{width:30px;height:30px;color:#d2e7ff;background:#122443f5;border-color:#8eafe361}
 .enlarge:hover span{color:white;border-color:var(--accent)}
}
@media(max-height:529px) and (min-width:761px){
 .head{display:block}
}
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
  class DealCompare extends HTMLElement {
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
      root.innerHTML = `<style>${css}</style>
 <section class="run" aria-label="One illustrative property deal, with and without Pro Agent VA">
  <div class="pin"><div class="wrap">
    <div class="head">
      <h2>Same lead. <span>Two different outcomes.</span></h2>
      <div class="name"></div>
    </div>
    <nav class="track" aria-label="Compare deal stages">
      <div class="rail"><span class="progress"></span></div>
      ${stages.map(([name], i) => `<button type="button" class="step" aria-label="Step ${i + 1} of 7, ${name}" title="${name}"><span class="node">${ico(navIcons[i], 0, 0, 21)}</span><span class="label">${name}</span></button>`).join('')}
    </nav>
    <div class="comparison">
     ${[0, 1]
       .map(
         (i) => `${i ? '<div class="divider" aria-hidden="true"><b>VS</b></div>' : ''}
      <section class="lane ${i ? 'good' : 'bad'}">
       <h3><span class="signal">${ico(i ? 'check' : 'cross')}</span>${i ? 'With' : 'Without'} ProAgentVA</h3>
       <div class="art"><svg aria-hidden="true" viewBox="0 0 680 510" xmlns="http://www.w3.org/2000/svg" role="presentation">
        ${i ? '' : defs + extraDefs}
        <rect width="680" height="510" mask="url(#soft)" fill="url(#dots)"/>
        <g class="drawing"></g>
       </svg><button class="enlarge" type="button" aria-label="View details ${i ? 'with' : 'without'} ProAgentVA"><span>${ico('expand', 0, 0, 18)}</span></button></div>
       <div class="notes"></div>
      </section>`,
       )
       .join('')}
    </div>
    <div class="bar">
      <div class="tools"><button type="button" class="play"></button><span class="hint"><span class="scroll">${ico('mouse', 0, 0, 17)}</span> Scroll to compare</span></div>
      <div class="illustrative">${ico('pin', 0, 0, 17)}<span class="longnote">Example deal · 128 Maple St</span><span class="shortnote">Example deal<small>128 Maple St</small></span></div>
      <div class="advance">
       <button type="button" class="skip">Skip story</button>
       <button type="button" class="prev arrow" aria-label="Previous step">${ico('prev', 0, 0, 21)}</button>
       <button type="button" class="next arrow" aria-label="Next step">${ico('next', 0, 0, 21)}</button>
      </div>
    </div>
    <span aria-live="polite" aria-atomic="true" class="sr status"></span>
  </div></div>
  <dialog class="details" aria-labelledby="detail-title">
   <div class="detail-top"><strong class="detail-label"></strong><button class="dismiss" aria-label="Close details" type="button">${ico('cross', 0, 0, 21)}</button></div>
   <svg class="detail-visual" viewBox="0 0 680 510" role="presentation" aria-hidden="true"></svg>
   <h3 id="detail-title"></h3><p class="description"></p>
  </dialog>
 </section>`;
      this.abort = new AbortController();
      const on = (obj, type, fn) =>
        obj.addEventListener(type, fn, { passive: true, signal: this.abort.signal });
      const get = (x) => root.querySelector('.' + x);

      const dialog = get('details');
      root.querySelectorAll('.enlarge').forEach((button, j) =>
        on(button, 'click', () => {
          this.stop();
          const i = this.index,
            row = stages[i];
          get('detail-label').textContent = (j ? 'With' : 'Without') + ' ProAgentVA';
          get('detail-label').style.color = j ? '#69f0c5' : '#ff939c';
          root.getElementById('detail-title').textContent = row[j + 1];
          const more = j && i === 1 ? ' ' + descriptions[1].replace('The text reads ', '') : '';
          get('description').textContent = row[j + 3] + more;
          get('detail-visual').innerHTML = (j ? after : before)[i]().replaceAll('streetmap', 'detail-map');
          dialog.showModal();
        }),
      );
      on(get('dismiss'), 'click', () => dialog.close());
      on(dialog, 'click', (e) => {
        if (e.target === dialog) {
          const b = dialog.getBoundingClientRect();
          if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
            dialog.close();
        }
      });
      on(dialog, 'close', () => get('detail-visual').replaceChildren());
      this.label = get('name');
      this.notes = [...root.querySelectorAll('.notes')];
      this.drawings = [...root.querySelectorAll('.drawing')];
      this.status = get('status');
      this.prev = get('prev');
      this.next = get('next');
      this.longNote = get('longnote');
      this.shortNote = get('shortnote');
      on(this.prev, 'click', () => {
        this.stop();
        this.seek(Math.max(this.index - 1, 0));
      });
      on(this.next, 'click', () => {
        this.stop();
        this.seek(Math.min(this.index + 1, 6));
      });
      this.pin = get('pin');
      this.progress = get('progress');
      this.play = get('play');
      this.skip = get('skip');
      this.hint = get('hint');

      this.steps = Array.from(root.querySelectorAll('.step'));
      this.reduce = matchMedia('(prefers-reduced-motion:reduce)');
      this.steps.forEach((item, i) => {
        on(item, 'click', () => {
          this.stop();
          this.seek(i);
        });
        item.addEventListener(
          'keydown',
          (e) => {
            let k = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: 6 }[e.key];
            if (k == null) return;
            e.preventDefault();
            this.stop();
            k = clamp(k, 0, 6);
            this.steps[k].focus({ preventScroll: true });
            this.seek(k);
          },
          { signal: this.abort.signal },
        );
      });
      on(this.play, 'click', () => (this.playing ? this.stop() : this.playAll()));
      on(this.skip, 'click', () => {
        this.stop();
        this.leave();
      });
      const cancel = () => this.stop();
      for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown'])
        on(window, type, (e) => {
          if (this.playing && (type === 'wheel' || !e.composedPath().includes(this.play))) cancel();
        });
      on(document, 'visibilitychange', () => {
        if (document.hidden) this.stop();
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
          if (this.visible) this.queue();
          else this.stop();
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
      const { y, span } = this.metrics();
      this.compact = span < 2;
      const p = this.compact ? Math.max(0, this.index) : clamp((scrollY - y) / span) * 6;
      this.show(p);
    }
    show(p) {
      this.p = p;
      this.progress.style.transform = 'scaleX(' + p / 6 + ')';
      const i = Math.round(p);
      const drift = this.reduce.matches ? 0 : p - i;
      this.drawings.forEach((drawing, j) => {
        drawing.style.transform =
          'translateY(' +
          -16 * drift +
          'px) rotate(' +
          (j ? -0.7 : 0.7) * drift +
          'deg) scale(' +
          (1 - 0.018 * Math.abs(drift)) +
          ')';
      });
      if (i === this.index) return;
      this.index = i;
      this.steps.forEach((b, k) => {
        b.classList.toggle('past', k < i);
        if (k === i) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });
      const [name, left, right, a, b] = stages[i];
      this.label.innerHTML = '<i>0' + (i + 1) + ' / 07</i> ' + name;
      this.drawings.forEach((drawing, j) => {
        const title = j ? right : left;
        const body = j ? b : a;
        this.notes[j].innerHTML = '<div class="appear"><h4>' + title + '</h4><p>' + body + '</p></div>';
        drawing.innerHTML = (j ? after : before)[i]();
      });
      this.status.textContent =
        'Step ' +
        (i + 1) +
        ' of 7, ' +
        name +
        '. Without ProAgentVA. ' +
        a +
        ' With ProAgentVA. ' +
        b +
        ' ' +
        descriptions[i];
      this.prev.disabled = i === 0;
      this.next.disabled = i === 6;
      this.longNote.textContent =
        i === 6 ? 'Illustrative fees · Before expenses' : 'Example deal · 128 Maple St';
      this.shortNote.innerHTML =
        i === 6 ? 'Example fees<small>Before costs</small>' : 'Example deal<small>128 Maple St</small>';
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
      this.hint.style.visibility = this.playing || this.compact || done ? 'hidden' : 'visible';
    }
    seek(i) {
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
      cancelAnimationFrame(this.playFrame);
      this.playFrame = 0;
      this.controls();
    }
    // Use the same physical scroll positions for manual, automatic and keyboard navigation.
    playAll() {
      this.playing = true;
      this.controls();
      const base = this.index === 6 ? 0 : this.index;
      this.seek(base);
      let start = performance.now(),
        last = -1;
      const tick = (now) => {
        if (!this.playing) return;
        const elapsed = (now - start) / 4400,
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
  customElements.define(tag, DealCompare);
})();
