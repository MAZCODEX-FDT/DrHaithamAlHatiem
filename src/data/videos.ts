import type { L } from './types'

/**
 * Dr. Haitham's reels and podcast clips (Egyptian Arabic, subtitles burned in), shown on
 * the matching service page. Files live in public/videos/: a 720p web copy of each 4K
 * original plus its cover as the poster. Add one by dropping `<file>.mp4` and `<file>.jpg`
 * there and listing it here.
 */
export interface Video {
  file: string
  title: L
}

export const intro: Video = {
  file: 'podcast-intro',
  title: { en: 'Meet Dr. Haitham AlHatiem', ar: 'تعرّف على دكتور هيثم الحطيم' },
}

/** Videos per service id */
export const serviceVideos: Record<string, Video[]> = {
  'svc-varicose': [
    { file: 'podcast-varicose-danger', title: { en: 'Are varicose veins dangerous, or only cosmetic?', ar: 'هل دوالي الرجلين خطر ولا مجرد شكل؟' } },
    { file: 'podcast-varicose-treatments', title: { en: 'Laser, surgery or injections: which suits you?', ar: 'الليزر ولا الجراحة ولا الحقن: إيه الأنسب ليك؟' } },
    { file: 'podcast-spider-veins', title: { en: 'Varicose veins or spider veins?', ar: 'الدوالي ولا العروق العنكبوتية؟' } },
    { file: 'reel-leg-ulcer', title: { en: 'A leg wound that keeps reopening', ar: 'جرح في الرجل بيقفل ويفتح تاني' } },
  ],
  'svc-arterial': [
    { file: 'podcast-leg-pain-walking', title: { en: 'Leg pain when walking that eases at rest', ar: 'ألم في الرجل وانت ماشي وبيروح لما تقف' } },
    { file: 'reel-cold-leg', title: { en: 'A suddenly cold, pale leg is an emergency', ar: 'رجلك بقت ساقعة وشاحبة فجأة؟ ده طوارئ' } },
  ],
  'svc-diabetic': [
    { file: 'podcast-diabetic-foot', title: { en: 'Protecting a diabetic foot from gangrene', ar: 'إزاي تحمي رجلك من القدم السكري والغرغرينا' } },
    { file: 'reel-diabetic-wound', title: { en: 'The wound you did not feel', ar: 'جرح في رجل مريض السكر ومحسّش بيه' } },
  ],
  'svc-dvt': [{ file: 'reel-dvt-travel', title: { en: 'A swollen, hot leg after a long trip', ar: 'رجلك ورمت وسخنت بعد سفرية طويلة؟' } }],
  'svc-aneurysm': [{ file: 'podcast-aortic-aneurysm', title: { en: 'Aortic aneurysm: the silent killer', ar: 'تمدد الشريان الأورطي: القاتل الصامت' } }],
}
