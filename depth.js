// Figures 3 and 8. Each split contains SR then SPL. Rows follow the HTML table.
(() => {
  const data = [
    [
      [[38.8,40.6,38.2,40.5], [38.7,38.1,37.2,36.0], [41.0,47.5,59.2,61.6]],
      [[19.5,19.6,18.5,20.5], [19.7,17.5,16.8,15.8], [19.3,23.8,31.7,35.5]]
    ],
    [
      [[41.0,40.4,41.5,41.2], [41.3,40.0,37.5,36.5], [41.5,48.4,65.0,72.6]],
      [[21.0,21.5,20.8,21.3], [20.8,20.5,19.1,18.0], [21.0,24.5,32.0,35.3]]
    ],
    [
      [[43.1,44.3,43.5,44.2], [43.5,42.0,39.7,39.1], [44.5,51.5,61.3,68.0]],
      [[21.0,22.5,22.0,21.5], [21.5,20.0,17.8,17.2], [22.2,25.7,31.0,37.0]]
    ],
    [
      [[72.9,74.3,73.5,73.8], [72.5,70.2,66.2,63.0], [73.3,74.6,78.8,79.7]],
      [[37.5,36.7,38.0,36.5], [36.8,34.9,32.1,31.4], [34.2,34.7,36.0,36.7]]
    ]
  ];
  const root = document.querySelector('#depth');
  const split = root.querySelector('#split');
  const metric = root.querySelector('#metric');
  const plot = root.querySelector('#plot');
  const rows = [...root.querySelectorAll('tbody tr')];
  const colors = ['#657688', '#b35326', '#1269a6'];
  const style = ['9 5', '1 5', 'none'];
  function draw() {
    const values = data[split.selectedIndex][metric.selectedIndex];
    const width = Math.max(280, plot.clientWidth);
    const height = width < 500 ? 180 : 224;
    const left = 54, right = width - 28;
    const x = i => left + i * (right - left) / 3;
    const lo = Math.floor(Math.min(...values.flat()) / 5) * 5;
    const hi = Math.ceil(Math.max(...values.flat()) / 5) * 5;
    const y = v => 26 + (hi - v) / (hi - lo) * (height - 38);
    let drawing = '';
    for (let tick = lo; tick <= hi; tick += hi - lo > 25 ? 10 : 5) {
      drawing += '<path stroke="#d7e0e8" d="M40 ' + y(tick) + 'H' + (width-6) + '"/>' +
        '<text x="34" y="' + (y(tick)+4) + '" text-anchor="end">' + tick + '%</text>';
    }
    ['1','2–5','6–15','16+'].forEach((name,i) => {
      drawing += '<text x="' + x(i) + '" y="' + (height+12) + '">' + name + '</text>';
    });
    values.forEach((series,j) => {
      const points = series.map((v,i) => x(i) + ',' + y(v)).join(' ');
      drawing += '<polyline fill="none" stroke="' + colors[j] + '" stroke-linecap="round" stroke-linejoin="round" stroke-width="' +
        (j === 2 ? 3.5 : 2.5) + '" stroke-dasharray="' + style[j] + '" points="' + points + '"/>';
      series.forEach((v,i) => {
        rows[j].cells[i+1].textContent = v.toFixed(1);
        drawing += '<circle fill="' + colors[j] + '" cx="' + x(i) + '" cy="' + y(v) + '" r="' + (j === 2 ? 4.8 : 3.5) + '"/>';
        if (j === 2) {
          const dy = v < Math.max(values[0][i],values[1][i]) && v-lo > 1 ? 20 : -12;
          drawing += '<text fill="' + colors[j] + '" font-weight="650" x="' + x(i) + '" y="' +
            (y(v)+dy) + '">' + v.toFixed(1) + '</text>';
        }
      });
    });
    plot.innerHTML = '<svg viewBox="0 0 ' + width + ' ' + (height+22) +
      '" text-anchor="middle" font-size="13" fill="#526475" aria-hidden="true">' + drawing + '</svg>';
    const title = metric.value + ' by goal position on ' + split.value;
    root.querySelector('figcaption').textContent = title;
    root.querySelector('table').setAttribute('aria-label', title);
  }
  root.querySelector('.options').hidden = false;
  split.addEventListener('change', draw);
  metric.addEventListener('change', draw);
  window.addEventListener('resize', draw);
  draw();
})();
