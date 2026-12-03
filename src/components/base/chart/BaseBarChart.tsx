import { useState } from 'react'
import { Pressable, View } from 'react-native'
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg'
import { useTheme } from '~/hooks/useTheme'
import type { BaseBarChartProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseText } from '../text/BaseText'

/** Room above the top grid line, so the highest bar / line point is not cut */
const PLOT_TOP = 8

/** Width of each side axis (labels) */
const AXIS_WIDTH = 44

/** Smallest "round" number ≥ value (1, 2, 2.5, 5 × 10ⁿ), so the half line is a round number too */
function niceMax(value: number): number {
  if (value <= 0) return 1
  const magnitude = 10 ** Math.floor(Math.log10(value))
  const step = [1, 2, 2.5, 5, 10].find(factor => factor * magnitude >= value) ?? 10
  return step * magnitude
}

/**
 * Bars + trend line on two axes (web: BaseBarChart), drawn with react-native-svg (no chart library).
 * Left axis = bars, right axis = line. Tap a bar to select it; the screen shows the selected point's values.
 */
export function BaseBarChart({
  points,
  selectedIndex,
  onSelect,
  formatBar,
  formatLine,
  formatX,
  accessibilityLabel,
  height = 180,
  className,
}: BaseBarChartProps) {
  const { colors } = useTheme()
  const [width, setWidth] = useState(0)

  const count = points.length
  const plotHeight = height - PLOT_TOP
  const slot = count ? width / count : 0
  const barWidth = Math.max(1.5, slot * 0.62)
  const barMax = niceMax(Math.max(0, ...points.map(point => point.bar ?? 0)))
  const lineMax = niceMax(Math.max(0, ...points.map(point => point.line ?? 0)))
  const barColor = colors.chart[0] ?? colors.primary
  const lineColor = colors.chart[1] ?? colors.warning

  const yOf = (value: number, max: number) => PLOT_TOP + plotHeight * (1 - value / max)
  const centerOf = (index: number) => index * slot + slot / 2

  const linePoints = points
    .map((point, index) => (point.line === null ? null : { x: centerOf(index), y: yOf(point.line, lineMax) }))
    .filter((point): point is { x: number, y: number } => point !== null)
  const linePath = linePoints.map((point, index) => `${index ? 'L' : 'M'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ')

  const selected = points[selectedIndex]
  const middleIndex = Math.floor((count - 1) / 2)
  const xLabels = count > 2 ? [0, middleIndex, count - 1] : points.map((_, index) => index)

  function select(index: number) {
    onSelect(Math.min(count - 1, Math.max(0, index)))
  }

  function axisLabels(max: number, format: (value: number) => string, align: 'left' | 'right') {
    return [1, 0.5, 0].map(fraction => (
      <BaseText
        key={fraction}
        variant="caption"
        tone="dimmed"
        numberOfLines={1}
        className={cn('absolute inset-x-0 text-[10px] leading-3', align === 'right' ? 'text-right' : 'text-left')}
        style={{ top: yOf(max * fraction, max) - 6, fontVariant: ['tabular-nums'] }}
      >
        {format(max * fraction)}
      </BaseText>
    ))
  }

  return (
    <View
      className={cn('gap-2', className)}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={selected ? { text: formatX(selected) } : undefined}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={event => select(selectedIndex + (event.nativeEvent.actionName === 'increment' ? 1 : -1))}
    >
      <View className="flex-row">
        <View style={{ width: AXIS_WIDTH, height }} className="pr-1.5">{axisLabels(barMax, formatBar, 'right')}</View>

        <View className="flex-1" style={{ height }} onLayout={event => setWidth(event.nativeEvent.layout.width)}>
          {width > 0
            ? (
                <Svg width={width} height={height}>
                  {[1, 0.5, 0].map(fraction => (
                    <Line
                      key={fraction}
                      x1={0}
                      x2={width}
                      y1={yOf(barMax * fraction, barMax)}
                      y2={yOf(barMax * fraction, barMax)}
                      stroke={colors.border}
                      strokeWidth={1}
                      strokeDasharray={fraction ? '3 4' : undefined}
                    />
                  ))}
                  {selected ? <Line x1={centerOf(selectedIndex)} x2={centerOf(selectedIndex)} y1={PLOT_TOP} y2={height} stroke={colors.textDimmed} strokeWidth={1} /> : null}
                  {points.map((point, index) => {
                    if (!point.bar) return null
                    const top = yOf(point.bar, barMax)
                    return (
                      <Rect
                        key={point.key}
                        x={index * slot + (slot - barWidth) / 2}
                        y={top}
                        width={barWidth}
                        height={height - top}
                        rx={Math.min(3, barWidth / 2)}
                        fill={barColor}
                        opacity={index === selectedIndex ? 1 : 0.4}
                      />
                    )
                  })}
                  {linePoints.length > 1
                    ? <Path d={linePath} stroke={lineColor} strokeWidth={2.5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
                    : null}
                  {selected?.line !== null && selected?.line !== undefined
                    ? <Circle cx={centerOf(selectedIndex)} cy={yOf(selected.line, lineMax)} r={4.5} fill={colors.panel} stroke={lineColor} strokeWidth={2.5} />
                    : null}
                </Svg>
              )
            : null}
          <Pressable
            className="absolute inset-0"
            onPress={event => slot && select(Math.floor(event.nativeEvent.locationX / slot))}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
        </View>

        <View style={{ width: AXIS_WIDTH, height }} className="pl-1.5">{axisLabels(lineMax, formatLine, 'left')}</View>
      </View>

      <View className="flex-row" style={{ paddingHorizontal: AXIS_WIDTH }}>
        <View className="h-4 flex-1">
          {width > 0
            ? xLabels.map((index, position) => {
                const point = points[index]
                if (!point) return null
                const edge = position === 0 ? 'left' : position === xLabels.length - 1 ? 'right' : 'center'
                return (
                  <BaseText
                    key={point.key}
                    variant="caption"
                    tone="dimmed"
                    numberOfLines={1}
                    className="absolute text-[10px] leading-4"
                    style={edge === 'left' ? { left: 0 } : edge === 'right' ? { right: 0 } : { left: centerOf(index) - 30, width: 60, textAlign: 'center' }}
                  >
                    {formatX(point)}
                  </BaseText>
                )
              })
            : null}
        </View>
      </View>
    </View>
  )
}
