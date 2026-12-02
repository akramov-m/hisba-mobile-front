import { useTranslation } from 'react-i18next'
import { ScrollView, View } from 'react-native'
import { BaseChip, BaseSegmented, BaseText } from '~/components/base'
import { FAKE_DISCOUNT_STATUS_OPTIONS, FAKE_DISCOUNT_TYPE_OPTIONS } from '~/constants/fake-discounts'
import type { FakeDiscountsFiltersProps } from '~/types/fake-discounts'

/** List header: status (new / reviewed / all), marketplace chips with logos, type chips, total count */
export function FakeDiscountsFilters({
  status,
  onStatusChange,
  siteId,
  onSiteChange,
  siteChips,
  type,
  onTypeChange,
  countLabel,
}: FakeDiscountsFiltersProps) {
  const { t } = useTranslation()

  return (
    <View className="gap-3 pb-1">
      <BaseSegmented
        value={status}
        onChange={onStatusChange}
        accessibilityLabel={t('fakeDiscounts.filters.status')}
        options={FAKE_DISCOUNT_STATUS_OPTIONS.map(option => ({ value: option.value, label: t(option.labelKey) }))}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-4" contentContainerClassName="gap-2 px-4">
        {siteChips.map(chip => (
          <BaseChip key={chip.value} label={chip.label} imageUrl={chip.logoUrl} selected={chip.value === siteId} onPress={() => onSiteChange(chip.value)} />
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-4" contentContainerClassName="gap-2 px-4">
        {FAKE_DISCOUNT_TYPE_OPTIONS.map(option => (
          <BaseChip key={option.value} label={t(option.labelKey)} selected={option.value === type} onPress={() => onTypeChange(option.value)} />
        ))}
      </ScrollView>

      {countLabel ? <BaseText variant="overline" tone="muted" className="mt-1">{countLabel}</BaseText> : null}
    </View>
  )
}
