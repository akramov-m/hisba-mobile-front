import { useTranslation } from 'react-i18next'
import { Pressable, View } from 'react-native'
import { BaseAvatar, BaseProgress, BaseText } from '~/components/base'
import { DASHBOARD_MEDALS } from '~/constants/dashboard'
import type { DashboardMedalRank, DashboardRankingRowProps } from '~/types/dashboard'
import { cn } from '~/utils/cn'

function isMedal(rank: number): rank is DashboardMedalRank {
  return rank in DASHBOARD_MEDALS
}

/**
 * One marketplace of the ranking: rank badge, logo, name with the share bar, share % and discount.
 * Places 1–3 get a gold / silver / bronze row.
 */
export function DashboardRankingRow({ row, onSelect }: DashboardRankingRowProps) {
  const { t } = useTranslation()
  const medal = isMedal(row.rank) ? DASHBOARD_MEDALS[row.rank] : null

  return (
    <Pressable
      onPress={() => onSelect(row.siteId)}
      accessibilityRole="button"
      accessibilityLabel={`${row.rank}. ${row.label}, ${row.share}, ${t('dashboard.ranking.discountShort')} ${row.discount}`}
      className={cn(
        'flex-row items-center gap-3 rounded-xl border px-3 py-3 active:opacity-70',
        medal ? medal.row : 'border-default bg-muted',
        !row.active && 'opacity-60',
      )}
    >
      <View className={cn('size-7 items-center justify-center rounded-full', medal ? medal.badge : 'bg-accented')}>
        <BaseText variant="caption" className={cn('font-bold', medal ? 'text-white' : 'text-muted')}>{row.rank}</BaseText>
      </View>
      <BaseAvatar name={row.label} imageUrl={row.logoUrl} size="sm" square />
      <View className="min-w-0 flex-1 gap-1.5">
        <BaseText tone="highlighted" className="font-semibold" numberOfLines={1}>{row.label}</BaseText>
        <BaseProgress value={row.sharePercent} accessibilityLabel={t('dashboard.ranking.share')} />
      </View>
      <View className="w-16 items-end">
        <BaseText tone="highlighted" className="font-bold" style={{ fontVariant: ['tabular-nums'] }}>{row.share}</BaseText>
        <BaseText variant="caption" tone="muted" numberOfLines={1}>{row.discount}</BaseText>
      </View>
    </Pressable>
  )
}
