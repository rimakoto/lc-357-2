import { useAsciiStore } from '@/store/useAsciiStore';
import { CHAR_SETS, CHAR_SET_NAMES, GRADIENT_PRESETS } from '@/utils/asciiUtils';
import { GripVertical, FlipVertical2, Palette, Pipette } from 'lucide-react';

const COLOR_MODES = [
  { key: 'none', label: '经典绿' },
  { key: 'original', label: '原色' },
  { key: 'gradient', label: '渐变' },
] as const;

export default function ControlPanel() {
  const density = useAsciiStore((state) => state.density);
  const charSetKey = useAsciiStore((state) => state.charSetKey);
  const invert = useAsciiStore((state) => state.invert);
  const colorMode = useAsciiStore((state) => state.colorMode);
  const gradientPreset = useAsciiStore((state) => state.gradientPreset);
  const customGradientStart = useAsciiStore((state) => state.customGradientStart);
  const customGradientEnd = useAsciiStore((state) => state.customGradientEnd);
  const setDensity = useAsciiStore((state) => state.setDensity);
  const setCharSetKey = useAsciiStore((state) => state.setCharSetKey);
  const setInvert = useAsciiStore((state) => state.setInvert);
  const setColorMode = useAsciiStore((state) => state.setColorMode);
  const setGradientPreset = useAsciiStore((state) => state.setGradientPreset);
  const setCustomGradientStart = useAsciiStore((state) => state.setCustomGradientStart);
  const setCustomGradientEnd = useAsciiStore((state) => state.setCustomGradientEnd);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
            <GripVertical className="w-4 h-4 text-emerald-400" />
            字符密度
          </label>
          <span className="text-sm text-emerald-400 font-mono font-bold">
            {density}
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="200"
          value={density}
          onChange={(e) => setDensity(Number(e.target.value))}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>粗糙</span>
          <span>细腻</span>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-300 mb-3 block">
          字符集
        </label>
        <div className="grid grid-cols-3 gap-2">
          {Object.keys(CHAR_SETS).map((key) => (
            <button
              key={key}
              onClick={() => setCharSetKey(key)}
              className={`
                py-2 px-3 rounded-lg text-sm font-medium
                transition-all duration-200
                ${charSetKey === key
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                  : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600 hover:text-gray-300'
                }
              `}
            >
              {CHAR_SET_NAMES[key]}
            </button>
          ))}
        </div>
        <div className="mt-3 p-3 bg-gray-800/50 rounded-lg font-mono text-xs text-gray-400 overflow-x-auto whitespace-nowrap">
          {CHAR_SETS[charSetKey].trim() || '(空)'}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-300 mb-3 block">
          显示效果
        </label>
        <button
          onClick={() => setInvert(!invert)}
          className={`
            w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg
            transition-all duration-200 font-medium text-sm
            ${invert
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
              : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
            }
          `}
        >
          <FlipVertical2 className="w-4 h-4" />
          {invert ? '反转：开' : '反转：关'}
        </button>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
          <Palette className="w-4 h-4 text-emerald-400" />
          色彩模式
        </label>
        <div className="grid grid-cols-3 gap-2">
          {COLOR_MODES.map((mode) => (
            <button
              key={mode.key}
              onClick={() => setColorMode(mode.key)}
              className={`
                py-2 px-3 rounded-lg text-sm font-medium
                transition-all duration-200
                ${colorMode === mode.key
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                  : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600 hover:text-gray-300'
                }
              `}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {colorMode === 'gradient' && (
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">
            渐变方案
          </label>
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(GRADIENT_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                onClick={() => setGradientPreset(key)}
                className={`
                  py-2 px-2 rounded-lg text-xs font-medium
                  transition-all duration-200 flex flex-col items-center gap-1.5
                  ${gradientPreset === key
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                    : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600 hover:text-gray-300'
                  }
                `}
              >
                <div
                  className="w-full h-3 rounded-full"
                  style={{
                    background: `linear-gradient(to right, ${preset.start}, ${preset.end})`,
                  }}
                />
                <span>{preset.name}</span>
              </button>
            ))}
          </div>

          {gradientPreset === 'custom' && (
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3">
                <Pipette className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <div className="flex-1 flex items-center gap-2">
                  <label className="text-xs text-gray-500 w-12">起始色</label>
                  <input
                    type="color"
                    value={customGradientStart}
                    onChange={(e) => setCustomGradientStart(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border border-gray-600"
                  />
                  <span className="text-xs text-gray-400 font-mono">{customGradientStart}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Pipette className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <div className="flex-1 flex items-center gap-2">
                  <label className="text-xs text-gray-500 w-12">结束色</label>
                  <input
                    type="color"
                    value={customGradientEnd}
                    onChange={(e) => setCustomGradientEnd(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border border-gray-600"
                  />
                  <span className="text-xs text-gray-400 font-mono">{customGradientEnd}</span>
                </div>
              </div>
              <div
                className="w-full h-4 rounded-full"
                style={{
                  background: `linear-gradient(to right, ${customGradientStart}, ${customGradientEnd})`,
                }}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
