import type { TypedLocale } from 'payload'

import { getCachedGlobal } from '@/lib/globals'

export type Availability = { text: string; icon: string }

/** Empty strings when the global cannot be read, so callers can fall back. */
export async function getAvailability(locale: string): Promise<Availability> {
  try {
    const settings = await getCachedGlobal('homepage-settings', 1, locale as TypedLocale)()

    return {
      text: settings.availability?.trim() ?? '',
      icon: settings.availabilityIcon?.trim() ?? '',
    }
  } catch (error) {
    console.error('[availability] Failed to fetch homepage-settings:', {
      error: error instanceof Error ? error.message : error,
      locale,
    })

    return { text: '', icon: '' }
  }
}
