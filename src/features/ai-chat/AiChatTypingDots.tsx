import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Animated, Easing, View } from 'react-native'
import { useTheme } from '~/hooks/useTheme'

const DOTS = 3
const STEP_MS = 160

/** "AI is writing": three dots bouncing one after another */
export function AiChatTypingDots() {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const values = useRef(Array.from({ length: DOTS }, () => new Animated.Value(0))).current

  useEffect(() => {
    const loops = values.map((value, index) => Animated.loop(
      Animated.sequence([
        Animated.delay(index * STEP_MS),
        Animated.timing(value, { toValue: 1, duration: 300, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(value, { toValue: 0, duration: 300, easing: Easing.in(Easing.quad), useNativeDriver: true }),
        Animated.delay((DOTS - 1 - index) * STEP_MS),
      ]),
    ))
    loops.forEach(loop => loop.start())
    return () => loops.forEach(loop => loop.stop())
  }, [values])

  return (
    <View className="h-5 flex-row items-center gap-1" accessibilityRole="progressbar" accessibilityLabel={t('aiChat.thinking')}>
      {values.map((value, index) => (
        <Animated.View
          key={index}
          style={{
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: colors.textDimmed,
            opacity: value.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }),
            transform: [{ translateY: value.interpolate({ inputRange: [0, 1], outputRange: [0, -4] }) }],
          }}
        />
      ))}
    </View>
  )
}
