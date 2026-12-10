const PLACE =
  /\b(restaurantes?|restaurants?|museus?|museos?|museums?|supermercados?|supermarkets?|mercados?|farmacias?|pharmacies?|hospitais?|hospitales?|hospitals?|hoteis?|hoteles?|hotels?|cafes?|cafeterias?|padarias?|panaderias?|bares?|bars?|pizzarias?|pizzerias?|academias?|gimnasios?|gyms?|parques?|parks?|cinemas?|cines?|shoppings?|malls?|lojas?|tiendas?|stores?)\b/

const PROXIMITY =
  /\b(perto de mim|proxim[oa]s? de mim|aqui perto|por perto|perto daqui|nas proximidades|near me|nearby|cerca de mi|cerca de aqui|cercan[oa]s?)\b/

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export function looksLikeNearby(text: string): boolean {
  const value = normalize(text)
  return PLACE.test(value) && PROXIMITY.test(value)
}
