import type { ComponentType } from 'react'
import { template as partnerApplicationTemplate } from './partner-application'

export interface TemplateEntry {
  component: ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  displayName?: string
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail when set. */
  to?: string
}

/** Templates available to the app's server-side feature handlers. */
export const TEMPLATES: Record<string, TemplateEntry> = {
  'partner-application': partnerApplicationTemplate,
}
