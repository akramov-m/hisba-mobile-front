/** Joins class names, skipping falsy ones: cn('p-4', active && 'bg-primary/10') */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}
