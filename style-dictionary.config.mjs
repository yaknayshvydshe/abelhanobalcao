/**
 * Style Dictionary — tokens da Beeletronic.
 * A fonte é design/tokens.json; o destino é src/styles/tokens.css.
 * O Vite importa tokens.css no topo de global.css.
 */
export default {
  source: ['design/tokens.json'],
  platforms: {
    css: {
      transforms: ['name/kebab'],
      buildPath: 'src/styles/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: {
            selector: ':root',
            outputReferences: false
          }
        }
      ]
    }
  }
};
