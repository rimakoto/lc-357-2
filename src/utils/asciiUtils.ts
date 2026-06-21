export const CHAR_SETS: Record<string, string> = {
  simple: ' .:ioVM@',
  standard: " .'^\`,\":;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$",
  blocks: ' ░▒▓█',
  numbers: ' 0123456789',
  ascii: ' .:-=+*#%@',
};

export const CHAR_SET_NAMES: Record<string, string> = {
  simple: '简单',
  standard: '标准',
  blocks: '方块',
  numbers: '数字',
  ascii: 'ASCII',
};

export interface AsciiCharData {
  char: string;
  r: number;
  g: number;
  b: number;
  brightness: number;
}

export interface AsciiResult {
  rows: AsciiCharData[][];
  text: string;
}

export const GRADIENT_PRESETS: Record<string, { name: string; start: string; end: string }> = {
  oceanCoral: { name: '深海珊瑚', start: '#0a2463', end: '#ff6b35' },
  aurora: { name: '极光', start: '#0d1b2a', end: '#00f5d4' },
  sunset: { name: '日落', start: '#3d0066', end: '#ff9e00' },
  neon: { name: '霓虹', start: '#0ff0fc', end: '#f72585' },
  forest: { name: '森林', start: '#1b4332', end: '#95d5b2' },
  lava: { name: '熔岩', start: '#2d0000', end: '#ff4800' },
  custom: { name: '自定义', start: '#000000', end: '#ffffff' },
};

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { r: 0, g: 0, b: 0 };
  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  };
}

export function interpolateColor(
  startHex: string,
  endHex: string,
  t: number
): { r: number; g: number; b: number } {
  const start = hexToRgb(startHex);
  const end = hexToRgb(endHex);
  return {
    r: Math.round(start.r + (end.r - start.r) * t),
    g: Math.round(start.g + (end.g - start.g) * t),
    b: Math.round(start.b + (end.b - start.b) * t),
  };
}

export function getVisibleChar(char: string): string {
  return char === ' ' ? '·' : char;
}

export function getGradientColor(
  brightness: number,
  gradientPreset: string,
  customStart?: string,
  customEnd?: string
): { r: number; g: number; b: number } {
  const preset = GRADIENT_PRESETS[gradientPreset] || GRADIENT_PRESETS.oceanCoral;
  const startHex = gradientPreset === 'custom' && customStart ? customStart : preset.start;
  const endHex = gradientPreset === 'custom' && customEnd ? customEnd : preset.end;
  const t = brightness / 255;
  return interpolateColor(startHex, endHex, t);
}

export function imageToAscii(
  image: HTMLImageElement,
  density: number,
  charSet: string,
  invert: boolean = false
): AsciiResult {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) return { rows: [], text: '' };

  const cols = Math.max(10, Math.floor(density * 2));
  const aspectRatio = image.height / image.width;
  const rows = Math.floor(cols * aspectRatio * 0.55);

  canvas.width = cols;
  canvas.height = rows;

  ctx.drawImage(image, 0, 0, cols, rows);

  const imageData = ctx.getImageData(0, 0, cols, rows);
  const pixels = imageData.data;

  const resultRows: AsciiCharData[][] = [];
  let asciiText = '';

  for (let y = 0; y < rows; y++) {
    const rowChars: AsciiCharData[] = [];
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];

      const gray = 0.299 * r + 0.587 * g + 0.114 * b;

      let charIndex = Math.floor((gray / 255) * (charSet.length - 1));
      if (invert) {
        charIndex = charSet.length - 1 - charIndex;
      }
      charIndex = Math.max(0, Math.min(charSet.length - 1, charIndex));

      const char = charSet[charIndex];
      rowChars.push({ char, r, g, b, brightness: gray });
      asciiText += char;
    }
    resultRows.push(rowChars);
    asciiText += '\n';
  }

  return { rows: resultRows, text: asciiText };
}

export function exportAsciiAsImage(
  asciiResult: AsciiResult,
  fontSize: number = 12,
  bgColor: string = '#0a0a0f',
  colorMode: 'none' | 'original' | 'gradient' = 'none',
  gradientPreset: string = 'oceanCoral',
  customGradientStart?: string,
  customGradientEnd?: string
): string {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) return '';

  const lines = asciiResult.text.split('\n');
  const maxLineLength = Math.max(...lines.map(line => line.length));

  ctx.font = `${fontSize}px monospace`;
  const charWidth = ctx.measureText('M').width;
  const lineHeight = fontSize * 1.2;

  canvas.width = maxLineLength * charWidth + 20;
  canvas.height = lines.length * lineHeight + 20;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = `${fontSize}px monospace`;
  ctx.textBaseline = 'top';

  if (colorMode === 'none') {
    ctx.fillStyle = '#00ff88';
    lines.forEach((line, index) => {
      ctx.fillText(line, 10, 10 + index * lineHeight);
    });
  } else {
    asciiResult.rows.forEach((row, y) => {
      row.forEach((charData, x) => {
        let r: number, g: number, b: number;
        if (colorMode === 'original') {
          r = charData.r;
          g = charData.g;
          b = charData.b;
        } else {
          const color = getGradientColor(
            charData.brightness,
            gradientPreset,
            customGradientStart,
            customGradientEnd
          );
          r = color.r;
          g = color.g;
          b = color.b;
        }
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillText(getVisibleChar(charData.char), 10 + x * charWidth, 10 + y * lineHeight);
      });
    });
  }

  return canvas.toDataURL('image/png');
}
