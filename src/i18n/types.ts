export type Locale = 'pt' | 'es'

export type ImageCopy = {
  readonly src: string
  readonly alt: string
  readonly width: number
  readonly height: number
}

export type ServiceCopy = {
  readonly label: string
  readonly description: string
  readonly image: ImageCopy
}

export type StepCopy = {
  readonly title: string
  readonly text: string
}

export type ReasonCopy = {
  readonly strong: string
  readonly rest: string
}

export type FaqCopy = {
  readonly question: string
  readonly answer: string
}

export type HomeCopy = {
  readonly header: {
    readonly whatsappLabel: string
    readonly logoLabel: string
  }
  readonly hero: {
    readonly title: string
    readonly subtitle: string
    readonly secondaryCta: string
    readonly support: string
  }
  readonly services: {
    readonly id: string
    readonly title: string
    readonly items: readonly ServiceCopy[]
  }
  readonly steps: {
    readonly title: string
    readonly items: readonly StepCopy[]
  }
  readonly reasons: {
    readonly title: string
    readonly items: readonly ReasonCopy[]
  }
  readonly faq: {
    readonly title: string
    readonly items: readonly FaqCopy[]
  }
  readonly about: {
    readonly title: string
    readonly paragraphs: readonly string[]
    readonly image: ImageCopy
  }
  readonly contact: {
    readonly title: string
    readonly text: string
    readonly instagramLabel: string
    readonly whatsappLabel: string
  }
}

export type ChatCopy = {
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

export type SiteCopy = {
  readonly home: HomeCopy
  readonly chat: ChatCopy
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
    readonly license: string
    readonly licenseUpdated: string
    readonly contact: string
    readonly tagline: string
  }
  readonly site: SiteCopy
}
