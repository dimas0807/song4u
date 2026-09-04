/**
 * Song4U Website Feature Flags
 * 
 * MUSIC_ORDER_MODULE_ENABLED:
 * Set to `false` to COMPLETELY deactivate the "Музика на замовлення" module
 * across the entire application (UI, buttons, triggers, modals, navigation).
 * 
 * Set to `true` to re-enable the module and all its related interactive components.
 */
export const MUSIC_ORDER_MODULE_ENABLED = false;

export const FEATURE_FLAGS = {
  enableMusicOrder: MUSIC_ORDER_MODULE_ENABLED,
} as const;
