const palettes = [
  { name: '静かな午後', colors: ['#DCE4D5', '#A9BA9D', '#687D63', '#E8C5A8', '#D98C6A'] },
  { name: '海辺の散歩', colors: ['#E3EEEF', '#AACCD2', '#507F8B', '#E4D9BB', '#C5AA81'] },
  { name: '花とコーヒー', colors: ['#F0DDD9', '#D7AAA8', '#9B6570', '#D8C7B4', '#675648'] },
  { name: 'レモンの休日', colors: ['#F3EAC1', '#E3CC64', '#A8B68A', '#577360', '#E8DDCB'] },
  { name: '夕暮れの余韻', colors: ['#E6DFEE', '#BDB0D0', '#7C7599', '#E6B6A9', '#BF7B78'] }
];
let current = 0;
const palette = document.querySelector('#palette');
const notice = document.querySelector('#notice');

function textColor(hex) {
  const rgb = hex.match(/[a-f\d]{2}/gi).map(value => {
    const channel = parseInt(value, 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722 > 0.179 ? '#151915' : '#FFFFFF';
}

function render() {
  const selected = palettes[current];
  document.querySelector('#palette-name').textContent = `${String(current + 1).padStart(2, '0')} — ${selected.name}`;
  palette.replaceChildren(...selected.colors.map((hex, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'swatch';
    button.style.backgroundColor = hex;
    button.style.color = textColor(hex);
    button.setAttribute('aria-label', `${hex} をコピー`);
    button.innerHTML = `<span class="number">0${index + 1}</span><span class="hex">${hex}<span class="copy-label">COPY HEX ↗</span></span>`;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(hex);
        notice.textContent = `${hex} をコピーしました。`;
      } catch {
        notice.textContent = `コピーできない場合は、こちらのコードを選択してください：${hex}`;
      }
    });
    return button;
  }));
}

document.querySelector('#shuffle').addEventListener('click', () => {
  current = (current + 1) % palettes.length;
  notice.textContent = '';
  render();
});
render();
