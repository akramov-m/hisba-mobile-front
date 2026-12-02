import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Pressable } from 'react-native'
import { IconEye, IconEyeOff, IconLock } from '~/components/icons'
import { useTheme } from '~/hooks/useTheme'
import type { BasePasswordInputProps } from '~/types/base'
import { BaseInput } from './BaseInput'

/** BaseInput with a lock icon and a show/hide button */
export function BasePasswordInput(props: BasePasswordInputProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const [visible, setVisible] = useState(false)
  const ToggleIcon = visible ? IconEyeOff : IconEye

  return (
    <BaseInput
      {...props}
      icon={IconLock}
      secureTextEntry={!visible}
      autoCapitalize="none"
      trailing={(
        <Pressable
          onPress={() => setVisible(current => !current)}
          accessibilityRole="button"
          accessibilityLabel={visible ? t('auth.hidePassword') : t('auth.showPassword')}
          hitSlop={8}
          className="-mr-1 size-9 items-center justify-center rounded-md active:bg-elevated"
        >
          <ToggleIcon size={18} color={colors.textMuted} strokeWidth={1.8} />
        </Pressable>
      )}
    />
  )
}
