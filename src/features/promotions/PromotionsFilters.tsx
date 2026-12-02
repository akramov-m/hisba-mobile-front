import { useTranslation } from 'react-i18next'
import { ScrollView, View } from 'react-native'
import { BaseChip, BaseSearchInput, BaseText } from '~/components/base'
import { PROMOTIONS_DISCOUNT_OPTIONS, PROMOTIONS_SORT_OPTIONS } from '~/constants/promotions'
import type { PromotionsFiltersProps } from '~/types/promotions'

/** List header: search, marketplace chips (with logos), discount + sort chips, total count */
export function PromotionsFilters({
  search,
  onSearch,
  siteId,
  onSiteChange,
  siteChips,
  minDiscount,
  onDiscountChange,
  sort,
  onSortChange,
  countLabel,
}: PromotionsFiltersProps) {
  const { t } = useTranslation()

  return (
    <View className="gap-3 pb-1">
      <BaseText tone="muted">{t('promotions.description')}</BaseText>
      <BaseSearchInput value={search} onChangeText={onSearch} placeholder={t('promotions.searchPlaceholder')} />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-4" contentContainerClassName="gap-2 px-4">
        {siteChips.map(chip => (
          <BaseChip key={chip.value} label={chip.label} imageUrl={chip.logoUrl} selected={chip.value === siteId} onPress={() => onSiteChange(chip.value)} />
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-4" contentContainerClassName="items-center gap-2 px-4">
        {PROMOTIONS_SORT_OPTIONS.map(option => (
          <BaseChip key={option.value} label={t(option.labelKey)} selected={option.value === sort} onPress={() => onSortChange(option.value)} />
        ))}
        <View className="mx-1 h-5 w-px bg-accented" />
        {PROMOTIONS_DISCOUNT_OPTIONS.map(option => (
          <BaseChip key={option.value} label={t(option.labelKey)} selected={option.value === minDiscount} onPress={() => onDiscountChange(option.value)} />
        ))}
      </ScrollView>

      {countLabel ? <BaseText variant="overline" tone="muted" className="mt-1">{countLabel}</BaseText> : null}
    </View>
  )
}
