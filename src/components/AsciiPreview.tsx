import { useEffect, useMemo } from 'react';
import { useAsciiStore } from '@/store/useAsciiStore';
import { imageToAscii, CHAR_SETS, getGradientColor, getVisibleChar } from '@/utils/asciiUtils';
import { ImageOff } from 'lucide-react';

export default function AsciiPreview() {
  const image = useAsciiStore((state) => state.image);
  const asciiResult = useAsciiStore((state) => state.asciiResult);
  const density = useAsciiStore((state) => state.density);
  const charSetKey = useAsciiStore((state) => state.charSetKey);
  const invert = useAsciiStore((state) => state.invert);
  const fontSize = useAsciiStore((state) => state.fontSize);
  const colorMode = useAsciiStore((state) => state.colorMode);
  const gradientPreset = useAsciiStore((state) => state.gradientPreset);
  const customGradientStart = useAsciiStore((state) => state.customGradientStart);
  const customGradientEnd = useAsciiStore((state) => state.customGradientEnd);
  const setAsciiResult = useAsciiStore((state) => state.setAsciiResult);

  useEffect(() => {
    if (!image) return;

    const charSet = CHAR_SETS[charSetKey] || CHAR_SETS.standard;
    const result = imageToAscii(image, density, charSet, invert);
    setAsciiResult(result);
  }, [image, density, charSetKey, invert, setAsciiResult]);

  const coloredContent = useMemo(() => {
    if (colorMode === 'none' || !asciiResult.rows.length) return null;

    return asciiResult.rows.map((row, y) => {
      const spans = row.map((charData, x) => {
        let color: string;
        if (colorMode === 'original') {
          color = `rgb(${charData.r},${charData.g},${charData.b})`;
        } else {
          const c = getGradientColor(
            charData.brightness,
            gradientPreset,
            customGradientStart,
            customGradientEnd
          );
          color = `rgb(${c.r},${c.g},${c.b})`;
        }
        return (
          <span key={`${y}-${x}`} style={{ color }}>
            {getVisibleChar(charData.char)}
          </span>
        );
      });
      return (
        <div key={y}>
          {spans}
        </div>
      );
    });
  }, [asciiResult.rows, colorMode, gradientPreset, customGradientStart, customGradientEnd]);

  if (!image || !asciiResult.text) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-500">
        <ImageOff className="w-16 h-16 mb-4 opacity-50" />
        <p className="text-lg">请上传一张图片开始体验</p>
        <p className="text-sm mt-2">支持拖拽上传或点击选择文件</p>
      </div>
    );
  }

  const isGlow = colorMode === 'none';

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-auto bg-[#0a0a0f] rounded-lg p-4 border border-gray-800">
        {colorMode === 'none' ? (
          <pre
            className="font-mono whitespace-pre leading-[1.2] select-all"
            style={{
              fontSize: `${fontSize}px`,
              color: '#00ff88',
              textShadow: isGlow ? '0 0 5px rgba(0, 255, 136, 0.5)' : 'none',
            }}
          >
            {asciiResult.text}
          </pre>
        ) : (
          <div
            className="font-mono whitespace-pre leading-[1.2] select-all"
            style={{ fontSize: `${fontSize}px` }}
          >
            {coloredContent}
          </div>
        )}
      </div>
      <div className="mt-2 text-xs text-gray-500 flex justify-between">
        <span>字符数: {asciiResult.text.replace(/\n/g, '').length}</span>
        <span>行数: {asciiResult.text.split('\n').length - 1}</span>
      </div>
    </div>
  );
}
