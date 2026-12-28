// Todos os dados do negócio ficam aqui, cada um com a fonte.
// Pesquisa feita em 26/12/2026. O que tem ⚠ falta a casa confirmar.

export const salao = {
  nome: 'Solange Espaço Beleza', // fonte: nome do perfil e logo
  subtitulo: 'Espaço Beleza', // fonte: logo
  fundacao: null, // ⚠ não achei o ano. Preenchido, aparece no rodapé ("desde ...")

  whatsapp: {
    numero: '5562981306282', // fonte: link da bio (abre.ai/solangeespacobeleza)
    exibicao: '(62) 98130-6282', // fonte: legendas dos posts
  },
  telefone: {
    numero: '556236426801', // fonte: bio e legendas
    exibicao: '(62) 3642-6801',
  },

  endereco: {
    titulo: 'Galeria T-61', // fonte: bio ("Galeria T61 - em frente ao Buena Vista")
    referencia: 'Em frente ao Buena Vista', // fonte: bio
    emFrente: 'em frente ao Buena Vista', // a mesma bio
    bairro: 'Setor Bueno', // fonte: guias da Rua T-61 (CEP 74223-170)
    cidade: 'Goiânia', // fonte: legendas e DDD
    uf: 'GO',
    // Busca só pela galeria: com o endereço completo, o Google Maps marca outro salão do mesmo prédio.
    // ⚠ guias da internet dão Rua T-61, 270, CEP 74223-170. A casa precisa confirmar e dizer a sala.
    buscaNoMapa: 'Galeria T-61, Setor Bueno, Goiânia - GO',
  },

  cuidado: 'Material esterilizado', // fonte: reel de 04/04/2023 ("Trabalhamos com material esterilizado e produtos de qualidade")
  // fonte: bio ("Terça a Sábado das 9h ás 18h")
  // ⚠ o perfil não tem post novo desde maio de 2023: confirmar se continua assim.
  horariosConfirmados: false,
  horarios: {
    dias: 'Terça a sábado',
    horas: 'das 9h às 18h',
    diasAbertos: [2, 3, 4, 5, 6], // 0 = domingo
    abre: '09:00',
    fecha: '18:00',
  },

  // Regras do painel, não da casa: de quanto em quanto tempo e até quando dá para pedir.
  agenda: { intervaloEmMinutos: 30, diasParaFrente: 30 }, // ⚠ combinar com a casa

  instagram: {
    usuario: 'solangeespacobeleza',
    link: 'https://www.instagram.com/solangeespacobeleza/',
  },
}

// Serviços e preços ("a partir de"), em reais. Fonte: destaque "Serviços" do Instagram, visto em 26/12/2026.
// Escova, escova modelada, baby liss e chapinha também estão no post de 31/01/2023; progressiva, no de 17/01/2023.
// ⚠ O destaque foi publicado no fim de 2022: a casa precisa confirmar os valores. Confirmados, troque para true e o aviso some do site.
export const precosConfirmados = false

// Sem `preco`, o site mostra "consulte". Duração não é divulgada.
export const areas = [
  {
    id: 'cabelo',
    nome: 'Cabelo', // fonte: bio ("Cabeleireiro")
    // `foto` é a imagem grande da seção de preços (public/fotos/precos, uma por id). `foco` é a parte que fica quando ela é cortada.
    // ⚠ post de 11/04/2023, ampliada e sem o quadro da parede: pedir a original e a autorização.
    foto: { descricao: 'Cabelo castanho comprido com luzes douradas e ondas, visto de costas', foco: '50% 0' },
    // Quem tem `foto` pode aparecer na seção Cabelo; a escolha e a ordem estão em secoes/cabelo.js.
    // ⚠ as fotos são do Instagram da casa, com o fundo tirado e ampliadas: pedir as originais e a autorização.
    // ⚠ em hidratação falta uma foto do próprio serviço: por ora é a cliente das luzes, de frente e sem o rosto.
    servicos: [
      { id: 'corte', nome: 'Corte', preco: 80, descricao: 'Conte o comprimento que você quer.', foto: { imagem: 'servico-corte.webp', descricao: 'Cabelo na altura dos ombros com as pontas em movimento, visto de costas' } }, // post de 18/04/2023
      { id: 'escova', nome: 'Escova', preco: 40, descricao: 'Para quem tem a vida corrida.' }, // post de 31/01/2023
      { id: 'escova-modelada', nome: 'Escova modelada', preco: 60, descricao: 'Para estar sempre arrumada.' }, // post de 31/01/2023
      { id: 'baby-liss', nome: 'Baby liss', preco: 40, descricao: 'Para quem não dispensa uma balada.' }, // post de 31/01/2023
      { id: 'chapinha', nome: 'Chapinha', preco: 40, descricao: 'Na temperatura certa, com o fio protegido.', foto: { imagem: 'servico-chapinha.webp', descricao: 'Cabelo liso e comprido com luzes, visto de costas' } }, // post de 25/04/2023
      { id: 'hidratacao', nome: 'Hidratação', preco: 120, descricao: 'Para cabelo ressecado.', foto: { imagem: 'servico-hidratacao.webp', descricao: 'Ondas com luzes douradas caindo sobre os ombros, vistas de frente' } }, // reel de 04/05/2023; foto do post de 11/04/2023, só do pescoço para baixo
      { id: 'reconstrucao', nome: 'Reconstrução', preco: 180, descricao: 'Para fio danificado por química.', foto: { imagem: 'servico-reconstrucao.webp', descricao: 'Mechas molhadas sendo separadas com a mão' } }, // reel de 14/04/2023
      { id: 'progressiva', nome: 'Progressiva sem formol', preco: 200, descricao: 'Conte se o cabelo já tem química.' }, // post de 17/01/2023
      { id: 'coloracao', nome: 'Coloração', descricao: 'Pintura segura, com quem entende.', foto: { imagem: 'servico-coloracao.webp', descricao: 'Cabelo ruivo comprido com ondas nas pontas, visto de costas' } }, // post de 02/05/2023; ⚠ sem preço no destaque
      { id: 'luzes', nome: 'Luzes', descricao: 'Mande uma foto de referência.', foto: { imagem: 'servico-luzes.webp', descricao: 'Cabelo castanho comprido com luzes douradas e ondas, visto de costas' } }, // posts de 11/04 e 02/05/2023; ⚠ sem preço no destaque
    ],
  },
  {
    id: 'unhas',
    nome: 'Unhas', // fonte: bio ("Manicure")
    foto: { descricao: 'Mãos com unhas vermelhas e anéis dourados', foco: '50% 70%' }, // ⚠ post CqntUygMQaA: pedir a original e a autorização
    servicos: [
      { id: 'mao', nome: 'Mão', naMensagem: 'Unhas da mão', preco: 30, descricao: 'Você escolhe o formato.' }, // post de 16/05/2023
      { id: 'pe', nome: 'Pé', naMensagem: 'Unhas do pé', preco: 30, descricao: 'Dá para marcar junto com a mão.' }, // post de 28/04/2023 ("Faça mãos e pés regularmente")
    ],
    pacote: { nome: 'Mão e pé', servicos: ['mao', 'pe'], preco: 50 },
  },
  {
    id: 'sobrancelha',
    // ⚠ foto de banco gratuito (pexels.com/photo/3762664), do mesmo ensaio que a casa usou no post de 23/01/2023. Trocar por uma da casa.
    foto: { descricao: 'Escovinha penteando os fios de uma sobrancelha', foco: '50% 40%' },
    nome: 'Sobrancelha', // fonte: destaque "Serviços" e porta do salão (reel de 24/02/2023)
    servicos: [
      { id: 'sobrancelha', nome: 'Sobrancelha', preco: 30, descricao: 'Aspecto natural e desenho harmônico.' }, // post de 23/01/2023
      { id: 'buco', nome: 'Buço', preco: 30, descricao: 'Dá para marcar junto com a sobrancelha.' }, // reel de 15/03/2023 (promoção de buço e sobrancelha)
    ],
  },
]

// fonte: post de 16/05/2023, que liga cada formato a um jeito de ser.
// ⚠ As miniaturas (public/fotos/unhas/*-close.webp) e a rosé espelhada são fotos reais, mas de bancos gratuitos,
//   com licença para uso comercial. Trocar por fotos das unhas feitas na casa. Originais:
//   bailarina pexels.com/photo/36207029, oval pexels.com/photo/3557600,
//   quadrada unsplash.com/photos/vtQHwU4F13s, stiletto unsplash.com/photos/4aEkXAhkAVQ
export const formatosDeUnha = [
  { id: 'bailarina', nome: 'Bailarina', jeito: 'Clássica e delicada' },
  { id: 'oval', nome: 'Oval', jeito: 'Prática e discreta' },
  { id: 'quadrada', nome: 'Quadrada', jeito: 'Séria e determinada' },
  { id: 'stiletto', nome: 'Stiletto', jeito: 'Poderosa e confiante' },
]

// Cores e modelos de cada formato, com fotos do Instagram da casa (`codigo` é o do post).
// O formato e o nome da cor vêm do que se vê na foto. ⚠ Conferir com a casa.
// ⚠ A francesinha oval parece foto de banco de imagens: confirmar.
// ⚠ A azul-claro é a unha mais pontuda que a casa postou; está em stiletto, mas é quase uma amendoada.
// Sem `codigo` = foto ilustrativa, de banco de imagens. `foco` é a parte da foto que fica quando ela é cortada.
// Para pôr mais uma: a foto 4:5 em public/fotos/unhas/modelos (id-720.webp e id-1200.webp),
// a unha de perto em public/fotos/unhas/cores (id.webp, quadrada) e uma linha aqui.
export const unhas = [
  { id: 'bailarina-vinho', formato: 'bailarina', nome: 'Vinho', codigo: 'CR2AWw1t4Dm', descricao: 'Mãos com unhas compridas cor de vinho, afinadas e retas na ponta, e anéis dourados' },
  { id: 'bailarina-rosa-perolada', formato: 'bailarina', nome: 'Rosa perolada', codigo: 'CRJbh3etc3r', descricao: 'Mãos com unhas compridas em rosa de brilho perolado, afinadas e retas na ponta' },
  { id: 'bailarina-vermelha', formato: 'bailarina', nome: 'Vermelha', codigo: 'CqntUygMQaA', descricao: 'Mãos com unhas vermelhas, retas na ponta, e anéis dourados' },
  { id: 'bailarina-nude-com-brilho', formato: 'bailarina', nome: 'Nude com brilho', codigo: 'CUIbq_yJMom', descricao: 'Mãos com unhas bem compridas em nude, duas delas com brilho' },

  { id: 'oval-rosa-perolada', formato: 'oval', nome: 'Rosa perolada', codigo: 'CZhPNdquN0l', descricao: 'Mãos com unhas arredondadas em rosa de brilho perolado e um anel de pedra' },
  { id: 'oval-vermelha', formato: 'oval', nome: 'Vermelha', codigo: 'CpzxMCrDVX-', descricao: 'Mãos com unhas vermelhas compridas e arredondadas na ponta' },
  { id: 'oval-terracota', formato: 'oval', nome: 'Terracota', codigo: 'CZz_HCCOIcB', descricao: 'Mãos com unhas arredondadas em tom de terracota' },
  { id: 'oval-lilas-perolada', formato: 'oval', nome: 'Lilás perolada', codigo: 'CsTb479LL-B', descricao: 'Mãos com unhas curtas em lilás de brilho perolado e um anel prateado' },
  { id: 'oval-ameixa', formato: 'oval', nome: 'Ameixa', codigo: 'CXgR2E5uous', descricao: 'Mãos com unhas curtas cor de ameixa e uma aliança dourada', foco: '50% 0' },
  { id: 'oval-branquinho', formato: 'oval', nome: 'Branquinho', codigo: 'B1jTEXzBckQ', descricao: 'Mãos com unhas curtas pintadas de branquinho' },
  { id: 'oval-francesinha', formato: 'oval', nome: 'Francesinha', codigo: 'Crk84jZvrKv', descricao: 'Mãos com unhas claras e a pontinha branca, arredondada' },

  { id: 'quadrada-francesinha', formato: 'quadrada', nome: 'Francesinha', codigo: 'CYloX1RlQQT', descricao: 'Mãos com francesinha de ponta reta, algumas unhas com brilho, e um anel dourado' },
  { id: 'quadrada-nude', formato: 'quadrada', nome: 'Nude', codigo: 'B1jDExjh23k', descricao: 'Mãos com unhas curtas em nude rosado, de ponta reta' },
  { id: 'quadrada-preta', formato: 'quadrada', nome: 'Preta', codigo: 'B0ixVw3gYr2', descricao: 'Mãos com unhas curtas pretas, de ponta reta, sobre uma toalha' },
  { id: 'quadrada-pink-neon', formato: 'quadrada', nome: 'Pink neon', codigo: 'B5DMvF7HQ0k', descricao: 'Unhas curtas em pink neon, vistas de perto' },
  { id: 'quadrada-laranja-neon', formato: 'quadrada', nome: 'Laranja neon', codigo: 'B5Imq7OHDYZ', descricao: 'Mãos com unhas em laranja neon, de ponta reta' },
  { id: 'quadrada-azul-metalico', formato: 'quadrada', nome: 'Azul metálico', codigo: 'CZrbs5Iusvb', descricao: 'Mãos com unhas curtas em azul metálico e um anel de pedra' },
  { id: 'quadrada-cintilante', formato: 'quadrada', nome: 'Cintilante', codigo: 'CYCktbWJS4J', descricao: 'Mãos com unhas curtas de ponta reta, cobertas de brilho' },

  { id: 'stiletto-azul-claro', formato: 'stiletto', nome: 'Azul-claro', codigo: 'CZuGHMDuX2D', descricao: 'Mãos com unhas compridas em azul-claro, afinadas na ponta, e um anel de pedrinha' },
  { id: 'stiletto-rose-espelhada', formato: 'stiletto', nome: 'Rosé espelhada', descricao: 'Mãos sobre um cetim claro, com unhas compridas e pontudas em rosé, branco e madrepérola', foco: '50% 25%' },
]
export const linkDoPost = (codigo) => `https://www.instagram.com/p/${codigo}/`

// fonte: post de 07/02/2023, que liga cada sobrancelha a um jeito de ser.
// ⚠ As fotos (public/fotos/sobrancelhas, uma por id) são reais, mas de bancos gratuitos, com licença para uso comercial.
//   A "penteada" é do mesmo ensaio da foto que a casa usou no post de 23/01/2023. Trocar por fotos das clientes. Originais:
//   penteada pexels.com/photo/3762665, grossa pexels.com/photo/11972532, arqueada pexels.com/photo/6762717,
//   fina unsplash.com/photos/nt6KRD9im7A, reta unsplash.com/photos/GmoHIZ61eMo
export const tiposDeSobrancelha = [
  { id: 'penteada', nome: 'Penteada para cima', jeito: 'Confia nos próprios instintos' },
  { id: 'grossa', nome: 'Grossa', jeito: 'Firme e decidida' },
  { id: 'fina', nome: 'Fina', jeito: 'Delicada e gentil' },
  { id: 'reta', nome: 'Reta', jeito: 'Disciplinada e inteligente' },
  { id: 'arqueada', nome: 'Arqueada', jeito: 'Sexy e sonhadora' },
]

export const servicos = areas.flatMap((area) => area.servicos)

// ⚠ não há foto da fachada, mas o reel de 24/02/2023 (CpDKRvsOzt_) mostra a porta vermelha com o logo e o salão por dentro: pedir as originais.
