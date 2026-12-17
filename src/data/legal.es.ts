import { client } from '@/data/client'
import { legalUpdated } from '@/data/legalDate'
import { repositoryUrl } from '@/data/repo'
import type { LegalCopy } from '@/data/legal'

export const legalEs: LegalCopy = {
  title: 'Licencia y términos',
  updated: `Última actualización: ${legalUpdated.es}.`,
  intro:
    'El sitio Abelha no Balcão es operado por la marca Abelha no Balcão. Al usar el asistente, aceptas estos Términos de Uso, la Política de Privacidad y la Licencia MIT que aparecen abajo. Si no estás de acuerdo, no uses el servicio.',
  sections: [
    {
      title: '1. Términos de Uso',
      paragraphs: [
        'Abelha no Balcão es un asistente digital que responde preguntas por texto y voz y realiza búsquedas en la web.',
        'El servicio es informativo y experimental. No sustituye asesoramiento jurídico, financiero, médico, de seguridad ni ningún otro asesoramiento profesional. Los precios, la disponibilidad, los lugares, los enlaces y demás información deben confirmarse en la fuente.',
      ],
      list: [
        'Usa el servicio solo para fines lícitos y de acuerdo con la legislación brasileña y los términos de las APIs de terceros.',
        'No intentes eludir medidas de seguridad, sobrecargar la infraestructura, enviar contenido malicioso ni violar derechos de terceros.',
        'Las respuestas son generadas por inteligencia artificial y pueden contener errores, omisiones o información desactualizada. Abelha no garantiza exactitud, resultados ni disponibilidad continua.',
        'El sitio, la marca, el código y los contenidos propios pertenecen a Abelha no Balcão o a sus licenciantes. El código del sitio se distribuye bajo la licencia MIT descrita abajo.',
        `El servicio usa Google Gemini Live, Cloudflare, DuckDuckGo y OpenStreetMap. Las búsquedas usan solo DuckDuckGo; los mapas usan solo OpenStreetMap. El contacto se hace únicamente por correo electrónico: ${client.email}. El uso de esos servicios también está sujeto a los términos y políticas de sus proveedores.`,
        'Podemos modificar, suspender o descontinuar funcionalidades en cualquier momento. Podemos actualizar estos términos; la versión vigente se publicará en esta página.',
        'En la medida permitida por la ley, Abelha no Balcão no responde por daños indirectos, lucro cesante, pérdida de datos ni decisiones tomadas a partir de las respuestas. Nada de esto excluye los derechos del consumidor previstos en la legislación aplicable.',
        'Estos términos se rigen por las leyes brasileñas. Las controversias se resolverán en el fuero del domicilio del usuario consumidor, cuando corresponda.',
      ],
    },
    {
      title: '2. Privacidad y LGPD',
      paragraphs: [
        `El responsable de los datos es la marca Abelha no Balcão. El canal para privacidad y derechos LGPD es el correo ${client.email}.`,
        'Tratamos solo los datos necesarios para responder a las solicitudes y mantener el servicio seguro. Cuando usas la voz, el audio del micrófono se procesa en tiempo real por Gemini Live (Google) para generar la respuesta. Abelha no almacena grabaciones de audio.',
      ],
      list: [
        'Datos tratados: mensajes de texto e historial de la conversación en la sesión; audio del micrófono cuando se activa la voz; transcripciones mostradas en la sesión; consultas de búsqueda; ciudad aproximada obtenida por la IP cuando la búsqueda implica ubicación; datos técnicos de seguridad y operación, como dirección IP y user agent.',
        'Finalidades: responder preguntas, ejecutar búsquedas, mostrar la ciudad aproximada en el mapa, mantener la seguridad, prevenir abusos y cumplir obligaciones legales.',
        'Bases legales: consentimiento para audio; ejecución de la solicitud e interés legítimo para responder, estimar la ciudad aproximada y mantener la seguridad; cumplimiento de obligación legal cuando corresponda.',
        'Compartición: Google (Gemini Live/Gemini), Cloudflare, DuckDuckGo (búsquedas) y OpenStreetMap (mapas). No vendemos datos personales.',
        'Transferencia internacional: algunos proveedores pueden procesar datos fuera de Brasil, con base en sus términos y salvaguardas contractuales.',
        'Retención: Abelha no almacena grabaciones de audio. Los mensajes y las transcripciones permanecen en la sesión del navegador y no se graban en una base de datos de Abelha. Los proveedores pueden conservar registros técnicos durante el período necesario para la seguridad y las obligaciones legales.',
        'Derechos del titular: confirmación, acceso, corrección, anonimización, portabilidad, eliminación, información sobre compartición y revocación del consentimiento, conforme a la LGPD.',
        'Consentimiento y revocación: el micrófono solo se activa después del consentimiento en la pantalla de voz. Puedes terminar la voz en cualquier momento. La revocación no afecta el uso anterior. Para solicitar la eliminación de datos, usa el contacto de arriba.',
        'Seguridad: adoptamos medidas técnicas y organizativas razonables, pero ningún sistema es totalmente inmune a incidentes.',
        'Menores: el servicio no está dirigido a menores de 18 años. Los menores deben usarlo con el consentimiento y la supervisión de un responsable.',
        'Cookies y almacenamiento: usamos solo almacenamiento esencial para preferencias y funcionamiento del sitio; no usamos cookies de publicidad. Los servicios de terceros pueden usar sus propias cookies.',
        'Cambios: esta política puede actualizarse; la fecha de revisión se indicará en esta página.',
      ],
    },
  ],
  licenseTitle: '3. Licencia de Software (MIT)',
  licenseIntro:
    'El código del sitio es software libre distribuido bajo la MIT License. El texto completo está en el archivo LICENSE del repositorio y en opensource.org/license/mit. El código fuente está disponible en GitHub.',
  licenseText: `MIT License

Copyright (c) 2026 Abelha no Balcão

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`,
  licenseUrl: 'https://opensource.org/license/mit',
  licenseUrlLabel: 'Texto completo de la licencia MIT',
  sourceUrl: repositoryUrl,
  sourceLabel: 'Código fuente en GitHub',
  imageCreditsTitle: '4. Imágenes',
  imageCreditsText:
    'Los cards de servicios usan fotos de Wikimedia Commons, NegativeSpace, Pexels y Unsplash, recortadas, redimensionadas y convertidas a WebP. La foto del card Placas es de Benlisquare (CC BY-SA 4.0); la foto del card Carcasas es de Fotografía Lui Vlad (Licencia Unsplash). El router Starlink (Xynorath) usa CC BY-SA 3.0; la computadora (Cup of Couple) usa la Licencia Pexels; el portátil (NegativeSpace) y las demás imágenes están en dominio público o CC0. Créditos completos en el README del proyecto.',
  imageCreditsLinks: [
    { label: 'CC BY-SA 3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/' },
    { label: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    { label: 'Licencia Pexels', url: 'https://www.pexels.com/license/' },
    { label: 'Licencia Unsplash', url: 'https://unsplash.com/license' },
    { label: 'Créditos de las imágenes en GitHub', url: `${repositoryUrl}#imagens` },
  ],
  contactTitle: 'Contacto',
  contactBody: `Para privacidad, derechos LGPD o dudas sobre estos términos: ${client.email}.`,
  contactLabel: 'Enviar correo',
  contactUrl: `mailto:${client.email}`,
  close: 'Cerrar',
}
