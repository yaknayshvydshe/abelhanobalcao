const SEARCH_INTENT =
  /(^|[^\p{L}])(pesquis(e|ar|em)|bus(c(a|ar|e|en)|qu(e|em))|procur(e|ar|em)|consult(a|e|ar|en)|investig(a|ar|ue|uen|o)|indag(a|ar|ue|uen|o)|quanto\s+(custa|est[aá]|sai|fica|vale)|qual\s+(é\s+)?o\s+pre[cç]o|pre[cç]o\s+(do|da|de)|valor\s+(do|da|de)|cu[aá]nto\s+(cuesta|sale|vale|est[aá])|precio\s+(del|de|la)|quem\s+(é|eh|foi|são|eram)|qui[eé]n\s+(es|fue|son|fueron)|(?:site|s[ií]tio|website|sitio\s+web)\s*(?:e|ou|y|o|,|\/|\+)?\s*(?:as\s+|las\s+)?(?:redes?\s+sociais?|redes\s+sociales)|(?:redes?\s+sociais?|redes\s+sociales)\s*(?:e|ou|y|o|,|\/|\+)?\s*(?:o\s+|el\s+)?(?:site|s[ií]tio|website|sitio\s+web)|search|look\s+up)(?=[^\p{L}]|$)/iu

export function looksLikeSearch(text: string): boolean {
  return SEARCH_INTENT.test(text.normalize('NFC'))
}
