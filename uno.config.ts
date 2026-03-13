import { fonts, rules, shortcuts, theme } from '@alvarosabu/ui'
import type {
  Preset,
} from 'unocss'
import {
  defineConfig,
  presetTypography,
  presetWebFonts,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  theme,
  shortcuts,
  rules,
  presets: [
    presetWebFonts(fonts) as unknown as Preset,
    presetTypography() as unknown as Preset,
  ],
  transformers: [transformerDirectives(), transformerVariantGroup()],
})
