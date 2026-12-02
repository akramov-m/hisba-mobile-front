import { BlurView } from 'expo-blur'
import { router } from 'expo-router'
import type { BottomTabBarProps } from 'expo-router/js-tabs'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AccessibilityInfo, Animated, Easing, Pressable, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { BaseText } from '~/components/base'
import { LIQUID_DURATION_MS, TAB_BAR_HEIGHT, TAB_BAR_MARGIN } from '~/constants/common/layout'
import { TABS } from '~/constants/common/tabs'
import { LIQUID_COLORS } from '~/constants/common/theme'
import { SCANNER_PATH } from '~/constants/scanner'
import { useAuth } from '~/hooks/useAuth'
import { useTheme } from '~/hooks/useTheme'
import type { AuthUser } from '~/types/auth'
import type { TabBarSlotProps, TabDefinition } from '~/types/common'
import { hasRole } from '~/utils/auth'
import { cn } from '~/utils/cn'
import { ScanTabButton } from './ScanTabButton'

/** Fills the parent (for components NativeWind does not style through className, like BlurView) */
const FILL = { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 } as const

/** Inner padding of the glass bar; the drop is this much smaller than its slot on each side */
const BAR_PADDING = 6

/** A tab with `roles` is only for those roles; `hiddenForRoles` hides it from them (their own tab takes the place) */
function isTabVisible(tab: TabDefinition, user: AuthUser | null): boolean {
  if (tab.roles && !hasRole(user, tab.roles)) return false
  return !(tab.hiddenForRoles && hasRole(user, tab.hiddenForRoles))
}

/** Same curve as the web --hisba-liquid-ease: overshoots a little, then settles */
const LIQUID_EASE = Easing.bezier(0.34, 1.36, 0.64, 1)

/**
 * Floating "liquid glass" tab bar (web: the liquid tokens of main.css).
 * A blurred, see-through pill over the content; behind the active tab a colorless water drop (own blur, clear fill, rim,
 * gloss, shade) slides to the tapped tab and squashes/stretches like liquid. The round scanner button sits in the middle.
 */
export function LiquidTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const { t } = useTranslation()
  const { scheme } = useTheme()
  const insets = useSafeAreaInsets()
  const { user } = useAuth()
  const liquid = LIQUID_COLORS[scheme]

  /** The routes this user sees, each with its tab definition, in bar order */
  const slots = state.routes.flatMap((route) => {
    const tab = TABS.find(item => item.name === route.name)
    return tab && isTabVisible(tab, user) ? [{ route, tab }] : []
  })

  const [slotWidth, setSlotWidth] = useState(0)
  const position = useRef(new Animated.Value(0)).current
  const stretch = useRef(new Animated.Value(1)).current
  const placed = useRef(false)

  const activeKey = state.routes[state.index]?.key
  const activeIndex = slots.findIndex(slot => slot.route.key === activeKey)
  // No drop on the scanner, or when the open tab is not in this user's bar (e.g. right after signing out)
  const showDrop = activeIndex >= 0 && !slots[activeIndex]?.tab.center

  useEffect(() => {
    if (!slotWidth || activeIndex < 0) return
    const target = activeIndex * slotWidth
    // First layout: put the drop in place without animating
    if (!placed.current) {
      placed.current = true
      position.setValue(target)
      return
    }
    AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      if (reduceMotion) {
        position.setValue(target)
        return
      }
      stretch.setValue(0)
      Animated.parallel([
        Animated.timing(position, { toValue: target, duration: LIQUID_DURATION_MS, easing: LIQUID_EASE, useNativeDriver: true }),
        Animated.timing(stretch, { toValue: 1, duration: LIQUID_DURATION_MS, easing: Easing.linear, useNativeDriver: true }),
      ]).start()
    })
  }, [activeIndex, slotWidth, position, stretch])

  return (
    <View
      pointerEvents="box-none"
      className="absolute inset-x-0 bottom-0"
      style={{ paddingHorizontal: TAB_BAR_MARGIN, paddingBottom: Math.max(insets.bottom, TAB_BAR_MARGIN) }}
    >
      <View
        className="overflow-visible rounded-[32px]"
        style={{ shadowColor: liquid.shadow, shadowOpacity: 1, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 12 }}
      >
        <View className="overflow-hidden rounded-[32px] border border-default" style={{ height: TAB_BAR_HEIGHT }}>
          <BlurView intensity={40} tint={scheme === 'dark' ? 'dark' : 'light'} style={FILL} />
          <View className="absolute inset-0" style={{ backgroundColor: liquid.glass }} />

          <View
            className="flex-1 flex-row"
            style={{ padding: BAR_PADDING }}
            onLayout={event => setSlotWidth((event.nativeEvent.layout.width - BAR_PADDING * 2) / slots.length)}
          >
            {slotWidth > 0 && showDrop
              ? (
                  <Animated.View
                    pointerEvents="none"
                    style={{
                      position: 'absolute',
                      overflow: 'hidden',
                      borderRadius: 26,
                      borderWidth: 1,
                      top: BAR_PADDING,
                      bottom: BAR_PADDING,
                      left: BAR_PADDING,
                      width: slotWidth,
                      borderColor: liquid.ring,
                      shadowColor: liquid.glow,
                      shadowOpacity: 1,
                      shadowRadius: 12,
                      shadowOffset: { width: 0, height: 6 },
                      transform: [
                        { translateX: position },
                        { scaleX: stretch.interpolate({ inputRange: [0, 0.3, 0.6, 1], outputRange: [1, 1.22, 0.94, 1] }) },
                        { scaleY: stretch.interpolate({ inputRange: [0, 0.3, 0.6, 1], outputRange: [1, 0.82, 1.06, 1] }) },
                      ],
                    }}
                  >
                    {/* Water drop: own blur (lens) → clear fill → soft shade below → gloss on top → bright rim line */}
                    <BlurView intensity={30} tint={scheme === 'dark' ? 'dark' : 'light'} style={FILL} />
                    <View style={[FILL, { backgroundColor: liquid.fill }]} />
                    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '40%', backgroundColor: liquid.shade }} />
                    <View style={{ position: 'absolute', top: 2, left: 8, right: 8, height: '46%', borderRadius: 20, backgroundColor: liquid.gloss }} />
                    <View className="absolute inset-x-5 top-0 h-px" style={{ backgroundColor: liquid.highlight }} />
                  </Animated.View>
                )
              : null}

            {slots.map(({ route, tab }, index) => {
              const label = t(tab.labelKey)

              // The round scanner button is drawn in the overlay below (it rises out of the clipped glass)
              if (tab.center) return <View key={route.key} className="flex-1" />

              const focused = index === activeIndex
              const onPress = () => {
                const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true })
                if (!focused && !event.defaultPrevented) navigateToTab(route.key)
              }
              const onLongPress = () => emitter.emit({ type: 'tabLongPress', target: route.key })

              return (
                <TabBarSlot
                  key={route.key}
                  label={descriptors[route.key]?.options.title ?? label}
                  icon={tab.icon}
                  focused={focused}
                  onPress={onPress}
                  onLongPress={onLongPress}
                />
              )
            })}
          </View>
        </View>

        <View pointerEvents="box-none" className="absolute inset-0 flex-row" style={{ padding: BAR_PADDING }}>
          {slots.map(({ route, tab }) => {
            return tab.center
              ? <ScanTabButton key={route.key} label={t(tab.labelKey)} onPress={() => router.push(SCANNER_PATH)} />
              : <View key={route.key} pointerEvents="none" className="flex-1" />
          })}
        </View>
      </View>
    </View>
  )
}

/** One tab: icon + label; the active one is primary and pops a little */
function TabBarSlot({ label, icon: Icon, focused, onPress, onLongPress }: TabBarSlotProps) {
  const { colors } = useTheme()
  const scale = useRef(new Animated.Value(focused ? 1.08 : 1)).current

  useEffect(() => {
    Animated.spring(scale, { toValue: focused ? 1.08 : 1, friction: 5, tension: 160, useNativeDriver: true }).start()
  }, [focused, scale])

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={label}
      className="flex-1 items-center justify-center gap-0.5"
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <Icon size={22} color={focused ? colors.primary : colors.textMuted} strokeWidth={focused ? 2.2 : 1.8} />
      </Animated.View>
      <BaseText
        variant="caption"
        numberOfLines={1}
        className={cn('text-[10px] leading-3', focused ? 'font-semibold text-primary' : 'font-medium text-muted')}
      >
        {label}
      </BaseText>
    </Pressable>
  )
}
