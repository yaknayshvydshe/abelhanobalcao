export type LegalSection = {
  title: string
  paragraphs: string[]
  list?: string[]
}

export type LegalCopy = {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
  licenseTitle: string
  licenseIntro: string
  licenseText: string
  licenseUrl: string
  licenseUrlLabel: string
  sourceUrl: string
  sourceLabel: string
  imageCreditsTitle: string
  imageCreditsText: string
  imageCreditsLinks: { label: string; url: string }[]
  contactTitle: string
  contactBody: string
  contactLabel: string
  contactUrl: string
  close: string
}
