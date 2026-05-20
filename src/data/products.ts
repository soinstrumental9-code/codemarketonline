export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: 'plugin' | 'preset' | 'sample'
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Plugin X',
    image: '/placeholder.png',
    description:
      'Plugin X é uma ferramenta poderosa para edição profissional. Compatível com os principais softwares do mercado, ele oferece recursos avançados de processamento e automação para elevar sua produção a outro nível. Ideal para produtores, designers e criadores de conteúdo que buscam eficiência e qualidade.',
    shortDescription: 'Ferramenta poderosa para edição profissional.',
    price: 25,
    category: 'plugin',
  },
  {
    id: 2,
    name: 'Preset Photoshop',
    image: '/placeholder.png',
    description:
      'Transforme suas fotos em segundos com nosso pack de Presets para Photoshop. Com mais de 20 estilos únicos, você consegue efeitos cinematográficos, retratos vibrantes e paisagens deslumbrantes com apenas um clique. Compatível com Photoshop CC e versões superiores.',
    shortDescription: 'Transforme suas fotos em segundos com estilos únicos.',
    price: 15,
    category: 'preset',
  },
  {
    id: 3,
    name: 'Sample Afrobeat',
    image: '/placeholder.png',
    description:
      'Pacote de sons exclusivos de Afrobeat com batidas, loops, percussões e melodias prontas para usar nas suas produções. Inclui mais de 150 samples em alta qualidade (WAV 24-bit), prontos para qualquer DAW. Perfeito para produtores que buscam autenticidade e groove.',
    shortDescription: 'Pacote de sons exclusivos de Afrobeat para sua DAW.',
    price: 10,
    category: 'sample',
  },
  {
    id: 4,
    name: 'Plugin EQ Pro',
    image: '/placeholder.png',
    description:
      'Plugin EQ Pro é um equalizador paramétrico de alta precisão desenvolvido para mixagem e masterização profissional. Com interface intuitiva e algoritmos de fase linear, oferece controle total sobre o espectro sonoro. Compatível com VST3, AU e AAX.',
    shortDescription: 'Equalizador paramétrico profissional para mixagem.',
    price: 35,
    category: 'plugin',
  },
  {
    id: 5,
    name: 'Preset Lightroom Cinematics',
    image: '/placeholder.png',
    description:
      'Coleção premium de presets cinematográficos para Lightroom. Com 30 presets inspirados nos filmes mais icônicos de Hollywood, você consegue um look profissional para suas fotos com facilidade. Funciona em Lightroom Classic e Mobile.',
    shortDescription: 'Presets cinematográficos premium para Lightroom.',
    price: 20,
    category: 'preset',
  },
  {
    id: 6,
    name: 'Sample Pack Lo-Fi',
    image: '/placeholder.png',
    description:
      'Sample Pack Lo-Fi com batidas relaxantes, texturas de vinil e melodias nostálgicas. Mais de 200 samples cuidadosamente selecionados para criar beats Lo-Fi autênticos. Inclui loops de bateria, basslines e samples melódicos em WAV e MIDI.',
    shortDescription: 'Beats e texturas Lo-Fi para produções relaxantes.',
    price: 12,
    category: 'sample',
  },
]

export default products
