export type Project = {
  readonly slug: string
  readonly title: string
  readonly year: string
  readonly stack: readonly string[]
  readonly live?: string
  readonly repo?: string
}
