import { filled } from '@/themes/model'
import type { CvDocument, Locale } from '@/types/cv'

const seeds = {
  tr: {
    target: {
      role: 'Ürün Yöneticisi',
      company: 'Harbor Labs',
      script: 'Faturalama ve onboarding. Keşif ile teslimatı aynı masada tutan biri.',
    },
    identity: {
      name: 'Aylin Kaya',
      headline: 'Ürün Yöneticisi',
      city: 'İstanbul',
      email: 'ad.soyad@email.com',
      phone: '+90 5xx xxx xx xx',
      linkedin: 'linkedin.com/in/ornek',
      website: 'ornek.com',
    },
    summary:
      'B2B ürün ekiplerinde altı yıllık deneyim. Keşif, yol haritası ve teslimatı aynı masada tutar. Son rolünde faturalama ve onboarding işlerini yönetti. Yeni ekipte ürün yöneticisi olarak benzer bir tempo arıyor.',
    experience: {
      title: 'Ürün Yöneticisi',
      employer: 'Harbor Labs',
      city: 'İstanbul',
      bullet: 'Müşteri başarı ekibinin kullandığı faturalama alanını keşif ve teslimatla yönetti.',
      bullet2: 'Kurulum adımlarını sadeleştirerek ilk hafta tamamlanma oranını yükseltti.',
    },
    education: {
      school: 'Boğaziçi Üniversitesi',
      degree: 'Lisans',
      field: 'İşletme',
    },
    skill: 'Keşif',
    cert: { name: 'PMC Sertifikası', year: '2023' },
    project: { name: 'Operasyon notu', description: 'Üç ekibin kullandığı keşif şablonu.' },
    language: { name: 'Türkçe', level: 'Ana dil' },
    publication: { title: 'Metrik toplantıya dönüştüğünde', venue: 'İç inceleme' },
    local: { dateOfBirth: '12.03.1996', military: 'Tamamlandı' },
  },
  en: {
    target: {
      role: 'Product Manager',
      company: 'Harbor Labs',
      script: 'Billing and onboarding. Someone who keeps discovery and delivery on the same table.',
    },
    identity: {
      name: 'Aylin Kaya',
      headline: 'Product Manager',
      city: 'Istanbul',
      email: 'name@email.com',
      phone: '+90 5xx xxx xx xx',
      linkedin: 'linkedin.com/in/example',
      website: 'example.com',
    },
    summary:
      'Six years in B2B product teams. Keeps discovery, roadmap, and delivery on one table. Last role owned billing and onboarding. Looking for the same pace as a product manager.',
    experience: {
      title: 'Product Manager',
      employer: 'Harbor Labs',
      city: 'Istanbul',
      bullet: 'Owned the billing surface used by customer success, from discovery through delivery.',
      bullet2: 'Simplified setup so more accounts finished the first week.',
    },
    education: {
      school: 'Boğaziçi University',
      degree: 'B.A.',
      field: 'Business',
    },
    skill: 'Discovery',
    cert: { name: 'PMC Certificate', year: '2023' },
    project: { name: 'Ops note', description: 'A discovery template used by three teams.' },
    language: { name: 'Turkish', level: 'Native' },
    publication: { title: 'When the metric became the meeting', venue: 'Internal review' },
    local: { dateOfBirth: '12.03.1996', military: 'Completed' },
  },
} as const

export function fieldSeeds(locale: Locale) {
  return seeds[locale]
}

export function isBlankDoc(doc: CvDocument, photo: string | null = null): boolean {
  if (photo) return false
  return !(
    filled(doc.identity.name) ||
    filled(doc.identity.headline) ||
    filled(doc.identity.city) ||
    filled(doc.identity.email) ||
    filled(doc.identity.phone) ||
    filled(doc.identity.linkedin) ||
    filled(doc.identity.website) ||
    filled(doc.summary) ||
    doc.experience.some((item) => filled(item.title) || filled(item.employer) || item.bullets.some(filled)) ||
    doc.education.some((item) => filled(item.school) || filled(item.degree) || filled(item.field)) ||
    doc.skills.some(filled) ||
    doc.certifications.some((item) => filled(item.name)) ||
    doc.projects.some((item) => filled(item.name) || filled(item.description)) ||
    doc.languages.some((item) => filled(item.name)) ||
    doc.publications.some((item) => filled(item.title)) ||
    filled(doc.localDetails.dateOfBirth) ||
    filled(doc.localDetails.military)
  )
}

/** Full-page example. Only used when the draft has no real content. */
export function createPlaceholderDocument(source: CvDocument): CvDocument {
  const seed = fieldSeeds('tr')
  const on = source.sections
  return {
    version: 1,
    theme: source.theme,
    photoEnabled: source.photoEnabled,
    target: { country: 'TR', role: '', company: '', script: '' },
    identity: { ...seed.identity },
    summary: on.summary ? seed.summary : '',
    experience: on.experience ? [
      {
        id: 'ph-exp-1',
        title: seed.experience.title,
        employer: seed.experience.employer,
        city: seed.experience.city,
        start: '2022-03',
        end: '',
        current: true,
        bullets: [
          seed.experience.bullet,
          seed.experience.bullet2,
          'Çeyreklik deney programıyla deneme-ücretli geçişini ölçülebilir hale getirdi.',
        ],
      },
      {
        id: 'ph-exp-2',
        title: 'Ürün Yöneticisi Yardımcısı',
        employer: 'Sable',
        city: 'Berlin',
        start: '2019-08',
        end: '2022-02',
        current: false,
        bullets: [
          'Kayıt hunisini sahiplendi ve tasarımla boş durumu yeniden kurdu.',
          'Haftalık metrik toplantısını ekibin planlama kaynağı haline getirdi.',
          'Destek ve satışla ortak bir öncelik listesi çıkardı.',
        ],
      },
      {
        id: 'ph-exp-3',
        title: 'Ürün Analisti',
        employer: 'Kıyı',
        city: 'İstanbul',
        start: '2018-01',
        end: '2019-07',
        current: false,
        bullets: [
          'Kullanıcı görüşmelerini haftalık özetlere indirdi.',
          'Funnel kopuşlarını tek bir gösterge tablosunda topladı.',
          'İlk fiyat denemesinin metrik çerçevesini yazdı.',
        ],
      },
    ] : [],
    education: on.education
      ? [
          {
            id: 'ph-edu-1',
            school: seed.education.school,
            degree: seed.education.degree,
            field: seed.education.field,
            city: 'İstanbul',
            start: '2014-09',
            end: '2018-06',
            extras: '',
          },
          {
            id: 'ph-edu-2',
            school: 'İTÜ',
            degree: 'Yan dal',
            field: 'Endüstri Mühendisliği',
            city: 'İstanbul',
            start: '2016-09',
            end: '2018-06',
            extras: '',
          },
        ]
      : [],
    skills: on.skills
      ? ['Keşif', 'Yol haritası', 'SQL', 'Figma', 'A/B testi', 'Paydaş yönetimi', 'Analitik', 'Yazım']
      : [],
    certifications: on.certifications
      ? [
          { id: 'ph-cert-1', name: 'PMC Sertifikası', issuer: 'Pragmatic', year: '2023' },
          { id: 'ph-cert-2', name: 'Ürün analitiği', issuer: 'Reforge', year: '2022' },
        ]
      : [],
    projects: on.projects
      ? [
          {
            id: 'ph-proj-1',
            name: 'Operasyon notu',
            description: 'Üç ekibin kullandığı keşif şablonu.',
            link: '',
          },
          {
            id: 'ph-proj-2',
            name: 'Onboarding listesi',
            description: 'İlk gün görevlerini tek sayfada toplayan iç araç.',
            link: '',
          },
        ]
      : [],
    languages: on.languages
      ? [
          { id: 'ph-lang-1', name: 'Türkçe', level: 'Ana dil' },
          { id: 'ph-lang-2', name: 'İngilizce', level: 'İleri' },
          { id: 'ph-lang-3', name: 'Almanca', level: 'B1' },
          { id: 'ph-lang-4', name: 'Fransızca', level: 'A2' },
        ]
      : [],
    publications: on.publications
      ? [
          { id: 'ph-pub-1', title: 'Metrik toplantıya dönüştüğünde', venue: 'İç inceleme', year: '2024', link: '' },
          { id: 'ph-pub-2', title: 'Keşif notlarını paylaşmak', venue: 'Ekip günlüğü', year: '2023', link: '' },
        ]
      : [],
    localDetails: on.localDetails
      ? { dateOfBirth: seed.local.dateOfBirth, military: seed.local.military }
      : { dateOfBirth: '', military: '' },
    sections: { ...source.sections },
  }
}

export function resolvePreviewDocument(doc: CvDocument, photo: string | null = null): CvDocument {
  return isBlankDoc(doc, photo) ? createPlaceholderDocument(doc) : doc
}
