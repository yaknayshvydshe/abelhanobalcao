import { client } from '@/data/client'
import { legalUpdated } from '@/data/legalDate'
import { repositoryUrl } from '@/data/repo'
import type { LegalCopy } from '@/data/legal'

export const legalPt: LegalCopy = {
  title: 'Licença e termos',
  updated: `Última atualização: ${legalUpdated.pt}.`,
  intro:
    'O site Abelha no Balcão é operado pela marca Abelha no Balcão. Ao usar o assistente, você concorda com estes Termos de Uso, com a Política de Privacidade e com a Licença MIT abaixo. Se não concordar, não use o serviço.',
  sections: [
    {
      title: '1. Termos de Uso',
      paragraphs: [
        'A Abelha no Balcão é um assistente digital que responde perguntas por texto e voz e realiza buscas na web.',
        'O serviço é informativo e experimental. Não substitui aconselhamento jurídico, financeiro, médico, de segurança ou qualquer outro aconselhamento profissional. Preços, disponibilidade, locais, links e demais informações devem ser confirmados na fonte.',
      ],
      list: [
        'Use o serviço apenas para fins lícitos e de acordo com a legislação brasileira e os termos das APIs de terceiros.',
        'Não tente burlar medidas de segurança, sobrecarregar a infraestrutura, enviar conteúdo malicioso ou violar direitos de terceiros.',
        'As respostas são geradas por inteligência artificial e podem conter erros, omissões ou informações desatualizadas. A Abelha não garante exatidão, resultado ou disponibilidade contínua.',
        'O site, a marca, o código e os conteúdos próprios pertencem à Abelha no Balcão ou a seus licenciantes. O código do site é disponibilizado sob a licença MIT descrita abaixo.',
        `O serviço usa Google Gemini Live, Cloudflare, DuckDuckGo e OpenStreetMap. As buscas usam somente o DuckDuckGo; os mapas usam somente o OpenStreetMap. O contato é feito apenas por e-mail: ${client.email}. O uso desses serviços também está sujeito aos termos e políticas dos respectivos fornecedores.`,
        'Podemos alterar, suspender ou descontinuar funcionalidades a qualquer momento. Podemos atualizar estes termos; a versão vigente será publicada nesta página.',
        'Na medida permitida pela lei, a Abelha no Balcão não responde por danos indiretos, lucros cessantes, perda de dados ou decisões tomadas com base nas respostas. Nada aqui exclui direitos do consumidor previstos na legislação aplicável.',
        'Estes termos são regidos pelas leis brasileiras. Eventuais controvérsias serão resolvidas no foro do domicílio do usuário consumidor, quando aplicável.',
      ],
    },
    {
      title: '2. Privacidade e LGPD',
      paragraphs: [
        `O controlador dos dados é a marca Abelha no Balcão. O canal para privacidade e direitos LGPD é o e-mail ${client.email}.`,
        'Tratamos apenas os dados necessários para responder às solicitações e manter o serviço seguro. Quando você usa a voz, o áudio do microfone é processado em tempo real pelo Gemini Live (Google) para gerar a resposta. A Abelha não armazena gravações de áudio.',
      ],
      list: [
        'Dados tratados: mensagens de texto e histórico da conversa na sessão; áudio do microfone quando a voz é ativada; transcrições exibidas na sessão; consultas de busca; cidade aproximada obtida pelo IP quando a busca envolve localização; dados técnicos de segurança e operação, como endereço IP e user agent.',
        'Finalidades: responder perguntas, executar buscas, mostrar a cidade aproximada no mapa, manter a segurança, prevenir abuso e cumprir obrigações legais.',
        'Bases legais: consentimento para áudio; execução da solicitação e legítimo interesse para responder, estimar a cidade aproximada e manter a segurança; cumprimento de obrigação legal quando aplicável.',
        'Compartilhamento: Google (Gemini Live/Gemini), Cloudflare, DuckDuckGo (buscas) e OpenStreetMap (mapas). Não vendemos dados pessoais.',
        'Transferência internacional: alguns fornecedores podem processar dados fora do Brasil, com base em seus termos e salvaguardas contratuais.',
        'Retenção: a Abelha não armazena gravações de áudio. Mensagens e transcrições ficam na sessão do navegador e não são gravadas em banco de dados pela Abelha. Logs técnicos podem ser mantidos pelos provedores pelo período necessário à segurança e às obrigações legais.',
        'Direitos do titular: confirmação, acesso, correção, anonimização, portabilidade, eliminação, informação sobre compartilhamento e revogação do consentimento, nos termos da LGPD.',
        'Consentimento e revogação: o microfone só é ativado após o consentimento na tela de voz. Você pode encerrar a voz a qualquer momento. A revogação não afeta o uso anterior. Para solicitar a remoção de dados, use o contato acima.',
        'Segurança: adotamos medidas técnicas e organizacionais razoáveis, mas nenhum sistema é totalmente imune a incidentes.',
        'Menores: o serviço não é direcionado a menores de 18 anos. Menores devem usar com consentimento e supervisão de responsável.',
        'Cookies e armazenamento: usamos apenas armazenamento essencial para preferências e funcionamento do site; não usamos cookies de publicidade. Serviços de terceiros podem usar seus próprios cookies.',
        'Alterações: esta política pode ser atualizada; a data de revisão será indicada nesta página.',
      ],
    },
  ],
  licenseTitle: '3. Licença de Software (MIT)',
  licenseIntro:
    'O código do site é software livre distribuído sob a MIT License. O texto completo está no arquivo LICENSE do repositório e em opensource.org/license/mit. O código-fonte está disponível no GitHub.',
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
  licenseUrlLabel: 'Texto completo da licença MIT',
  sourceUrl: repositoryUrl,
  sourceLabel: 'Código-fonte no GitHub',
  imageCreditsTitle: '4. Imagens',
  imageCreditsText:
    'Os cards de serviços usam fotos do Wikimedia Commons, do NegativeSpace, do Pexels e do Unsplash, recortadas, redimensionadas e convertidas para WebP. A foto do card Placas é de Benlisquare (CC BY-SA 4.0); a foto do card Carcaças é de Fotografia Lui Vlad (Licença Unsplash). O roteador Starlink (Xynorath) usa CC BY-SA 3.0; o computador (Cup of Couple) usa a Licença Pexels; o notebook (NegativeSpace) e as demais imagens estão em domínio público ou CC0. Créditos completos no README do projeto.',
  imageCreditsLinks: [
    { label: 'CC BY-SA 3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/' },
    { label: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    { label: 'Licença Pexels', url: 'https://www.pexels.com/license/' },
    { label: 'Licença Unsplash', url: 'https://unsplash.com/license' },
    { label: 'Créditos das imagens no GitHub', url: `${repositoryUrl}#imagens` },
  ],
  contactTitle: 'Contato',
  contactBody: `Para privacidade, direitos LGPD ou dúvidas sobre estes termos: ${client.email}.`,
  contactLabel: 'Enviar e-mail',
  contactUrl: `mailto:${client.email}`,
  close: 'Fechar',
}
