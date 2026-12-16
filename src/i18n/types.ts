export type Locale = 'pt' | 'es'

export type ImageCopy = {
  readonly src: string
  readonly alt: string
  readonly width: number
  readonly height: number
}

export type PieceCopy = ImageCopy & {
  readonly label: string
}

export type AdvantageCopy = ImageCopy & {
  readonly text: string
}

export type SiteCopy = {
  readonly chat: {
    readonly upcycling: {
      readonly heroTitle: string
      readonly heroTagline: string
      readonly heroCta: string
      readonly piecesTitle: string
      readonly pieces: readonly PieceCopy[]
      readonly serviceTitle: string
      readonly service: string
      readonly conceptTitle: string
      readonly concept: string
      readonly advantagesTitle: string
      readonly advantages: readonly AdvantageCopy[]
      readonly faqTitle: string
      readonly faq: readonly { readonly question: string; readonly answer: string }[]
      readonly contactTitle: string
      readonly contactText: string
      readonly instagramLabel: string
      readonly emailLabel: string
    }
    readonly placeholder: string
    readonly send: string
    readonly voice: string
    readonly voiceTitle: string
    readonly voiceHint: string
    readonly voiceConnecting: string
    readonly voiceListening: string
    readonly voiceSpeaking: string
    readonly voiceError: string
    readonly voiceStop: string
    readonly voiceTranscript: string
    readonly you: string
    readonly chatError: string
    readonly chatLoading: string
    readonly searching: string
    readonly locating: string
    readonly sources: string
    readonly openMap: string
    readonly voiceConsentTitle: string
    readonly voiceConsentBody: string
    readonly voiceConsentNote: string
    readonly voiceConsentLegal: string
    readonly voiceConsentCancel: string
    readonly voiceConsentContinue: string
  }
}

export type Dict = {
  readonly locale: Locale
  readonly htmlLang: string
  readonly skip: string
  readonly nav: {
    readonly home: string
  }
  readonly lang: {
    readonly pt: string
    readonly es: string
  }
  readonly footer: {
    readonly links: string
    readonly license: string
    readonly nav: string
    readonly contact: string
    readonly tagline: string
    readonly repo: string
  }
  readonly site: SiteCopy
}
