export type Locale = 'pt' | 'en'

export type ProjectCopy = {
  readonly kind: string
  readonly summary: string
  readonly role: string
  readonly highlights: readonly string[]
  readonly archived?: string
}

export type Dict = {
  readonly locale: Locale
  readonly htmlLang: string
  readonly meta: {
    readonly title: string
    readonly description: string
  }
  readonly skip: string
  readonly nav: {
    readonly home: string
  }
  readonly lang: {
    readonly pt: string
    readonly en: string
  }
  readonly hero: {
    readonly title: string
    readonly accent: string
    readonly lead: string
  }
  readonly metrics: readonly { readonly value: string; readonly label: string }[]
  readonly work: {
    readonly eyebrow: string
    readonly title: string
    readonly lead: string
    readonly live: string
    readonly repo: string
    readonly roleLabel: string
    readonly stackLabel: string
  }
  readonly case: {
    readonly eyebrow: string
    readonly title: string
    readonly lead: string
    readonly diagram: string
    readonly caption: string
    readonly decisions: readonly { readonly title: string; readonly body: string }[]
    readonly foot: string
  }
  readonly footer: {
    readonly badge: string
    readonly links: string
  }
  readonly projects: Readonly<Record<string, ProjectCopy>>
}
