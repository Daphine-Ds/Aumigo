import { AdoptionDraft, AdoptionProposal, NGO, Pet, ReviewStory, UserProfile } from '../types';

export const SPLASH_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDNUHywO0xWoomoDpDygteRo1VZ6W03pWvEs1B6lewryRw2sXYaxsvvjh5tpdj0Q7IkPCmEuaA13W5VyQZTOeFXO4m5xRowUVXLx2Wai_Rn9oqCDPfQa10Q-ouwD8kEvKc1Ejt76cR6g0b0gb0SW5Sh4rlRAN1Bc3qBH9gCw1yS6wYmVsY8fLVNWAQ6aO04BIFdQZobf0znkrBshcm7PkRl94SiOFfPCUZT72R56eg';

export const HOW_IT_WORKS_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBMr6iS978ka-fDEppsPUmUj5-oPqfo0qh5psb0HRDQp3V4f-8ZXj1Lx46XS91Jgo6yfSRJCZN2sMP0JKbQFZL8dp1BTonOLVDQ8ApjmRMnGr9wYcCVPBq8_S3OvktPpaXhNtdlYZbv_Ozro-uZGvC54Tz1s7v9j0nNHNNqB7f0qTxch5Aeg6KCYRXN1xMdNw7zVWVmOrqAj1Kc4jJvtR5-IL6JONMoMUQRMm6oWto';

export const READINESS_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuByk4rDYf7jK85Oke_tH1AWJk2jpvFX00c9OkiseYNqncmKS7gtn4WVBwSZtv4QbGQQe15YpDEJO4dsiHR9UOCb0SKNHwJ1wxna5dFfZbaQrtOTKkKyVLtWv9cXZtnX3gpJf5Q1TQbyL1LMq-xRTJQ30oTjrbQmWRMayE9bRMo7hl-p-zBZGDyv2D0M7em-SnkDoKHxXcfiD4fiiUMdLPYbSLzverVV4y4Z9xZE6vmzWaKgumjZHAqt';

export const MEL_PROPOSAL_THUMB =
  'https://lh3.googleusercontent.com/aida/ALJJyrB-nbU9XOe6GBbDlW9R1TAItO3ZKQEFqMJbf_kDwIKO-6J3Q75zYoZOfA5wZeBtkibPzOuo6aZh6H7l80a89u2hQN26fVWhfpSf_G-UEt8XAieC29bDSiGzwHEpDdnd9pyQnL2qGo7NcoMH6Rk6M-UR6t-WzSH4wlk9kMn4pR0gDn2E5LZqmGs-9ex0sVJAtw3zmC546EPQ8D2nXHHGDnsDPq3YeICtYhhpJTQ1CwzA';

export const NGOS: NGO[] = [
  {
    id: 'patinhas-de-luz',
    name: 'ONG Patinhas de Luz',
    city: 'São Paulo, SP',
    rating: 4.9,
    reviewsCount: 218,
    adoptionsCount: 430,
    icon: 'volunteer_activism',
    accentBg: 'bg-primary-fixed/50',
    accentText: 'text-primary',
    description:
      'Resgate, reabilitação e adoção responsável na Zona Sul e Oeste de São Paulo, com acompanhamento pós-adoção por 60 dias.',
    verified: true,
  },
  {
    id: 'focinhos-com-amor',
    name: 'Instituto Focinhos com Amor',
    city: 'Campinas, SP',
    rating: 5.0,
    reviewsCount: 185,
    adoptionsCount: 310,
    icon: 'favorite',
    accentBg: 'bg-secondary-fixed/50',
    accentText: 'text-secondary',
    description:
      'Especializada em felinos e cães de pequeno porte com protocolo completo de socialização e orientação sobre telas de proteção.',
    verified: true,
  },
  {
    id: 'patas-amigas',
    name: 'ONG Patas Amigas',
    city: 'São Paulo, SP',
    rating: 4.9,
    reviewsCount: 164,
    adoptionsCount: 280,
    icon: 'volunteer_activism',
    accentBg: 'bg-primary-fixed/40',
    accentText: 'text-primary',
    description:
      'Rede colaborativa de protetores independentes e lares temporários focada em cães adultos e de porte médio.',
    verified: true,
  },
  {
    id: 'amor-de-bicho',
    name: 'Abrigo Amor de Bicho',
    city: 'Santana, SP',
    rating: 4.8,
    reviewsCount: 142,
    adoptionsCount: 245,
    icon: 'verified',
    accentBg: 'bg-tertiary-fixed/50',
    accentText: 'text-tertiary',
    description:
      'Abrigo estruturado na Zona Norte com área de recreação e suporte comportamental gratuito para famílias adotantes.',
    verified: true,
  },
  {
    id: 'adote-esperanca',
    name: 'Rede Adote Esperança',
    city: 'Vila Mariana, SP',
    rating: 4.9,
    reviewsCount: 129,
    adoptionsCount: 195,
    icon: 'home_health',
    accentBg: 'bg-primary-fixed/40',
    accentText: 'text-primary',
    description:
      'Dedicada ao acolhimento de cães e gatos idosinhos e adultos que buscam um lar sereno e definitivo.',
    verified: true,
  },
];

export const PETS: Pet[] = [
  {
    id: 'thor',
    name: 'Thor',
    species: 'cachorro',
    ageGroup: 'adulto',
    ageLabel: '2 anos',
    sex: 'Macho',
    size: 'Médio',
    weight: '18 kg',
    energy: 'Moderada & Alegre',
    compatibility: 'Cães & crianças',
    location: 'São Paulo, SP',
    distanceKm: 3.2,
    ngoId: 'patas-amigas',
    ngoName: 'ONG Patas Amigas',
    ngoIcon: 'volunteer_activism',
    ngoRating: 4.9,
    ngoAdoptionsCount: 280,
    waitingTime: '2 semanas',
    status: 'Disponível para adoção',
    vaccinated: true,
    neutered: true,
    microchipped: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDDWVO6ZnnA44jL1DRZYmgxiJ6uDrqrtohaahbLIJjrmkvnKISltBWUQgLzHXcS1XEx6T5Cbk41gS9omBWESCHnEHnEx1gpestI1REPgieLnaXYfys6mvHrExn09OIjllb9SHMzEVIBqoCSleezdmBxEq-EVdwet3YTY2eyjqOHbW2g3ATnMHtEepUwPdTSdMrkFCVVPfb6Au4VFhWLrkm7LKYSDZWRMDC_n7eRVJycCSJ6hAX1ucIP',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDDWVO6ZnnA44jL1DRZYmgxiJ6uDrqrtohaahbLIJjrmkvnKISltBWUQgLzHXcS1XEx6T5Cbk41gS9omBWESCHnEHnEx1gpestI1REPgieLnaXYfys6mvHrExn09OIjllb9SHMzEVIBqoCSleezdmBxEq-EVdwet3YTY2eyjqOHbW2g3ATnMHtEepUwPdTSdMrkFCVVPfb6Au4VFhWLrkm7LKYSDZWRMDC_n7eRVJycCSJ6hAX1ucIP',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDQK0GLUWbb49RtDCcbSBI_JMLPmo_J2Km8ZrQo4OUUik4a9NkXHTl0G78U4DhIzXbJ3GENMheNIaAT-M9SdTjDuYU4PakA4CQQKTMX_ngb71q44cPJjvPedI1g91T1sveZe-yCNMf0T5LGU-caq9e7oaeQkAFoPdHVvS7aEaH5PU0kdMRXxs3zch6vPHH7stL0GUuy0h0OacnWIaQV-kvJeTq54HrApfhdVtR-O7pk9hLBDGeCiw_8',
      HOW_IT_WORKS_HERO_IMAGE,
    ],
    badges: ['Vacinado', 'Castrado', 'Porte Médio', 'Muito dócil'],
    temperament: ['Muito dócil', 'Calmo', 'Sociável'],
    story: [
      'Thor foi encontrado descansando na varanda de uma escola comunitária após se perder durante uma tempestade. Muito gentil desde o primeiro dia, conquistou todos os voluntários da ONG Patas Amigas.',
      'Adora tomar sol pela manhã, receber cafuné atrás das orelhas e caminhar no parque com guia peitoral. Convive pacificamente com outros cães e é muito cuidadoso perto de crianças.',
    ],
    traits: [
      { icon: 'sentiment_satisfied', label: 'Muito dócil' },
      { icon: 'directions_walk', label: 'Passeio tranquilo' },
      { icon: 'child_care', label: 'Carinhoso com crianças' },
      { icon: 'home', label: 'Adaptável a apartamento' },
    ],
    vetChecks: [
      { title: 'Castrado', subtitle: 'Procedimento realizado com recuperação completa' },
      { title: 'Vacinação Completa', subtitle: 'Polivalente V10 + Antirrábica em dia' },
      { title: 'Vermifugado & Antipulgas', subtitle: 'Protocolo preventivo mensal atualizado' },
      { title: 'Microchipado', subtitle: 'Registro ativo no banco nacional' },
    ],
    requirements: [
      'Ser maior de 21 anos com documento e comprovante de residência.',
      'Moradia segura com janelas teladas ou portões fechados.',
      'Disponibilidade para passeios diários e entrevista acolhedora.',
    ],
  },
  {
    id: 'mel',
    name: 'Mel',
    species: 'cachorro',
    ageGroup: 'adulto',
    ageLabel: '2 anos',
    sex: 'Fêmea',
    size: 'Médio',
    weight: '14 kg',
    energy: 'Calma & Dócil',
    compatibility: 'Cães, gatos & crianças',
    location: 'Pinheiros, SP',
    distanceKm: 1.8,
    ngoId: 'patinhas-de-luz',
    ngoName: 'ONG Patinhas de Luz',
    ngoIcon: 'home_health',
    ngoRating: 4.9,
    ngoAdoptionsCount: 320,
    waitingTime: '3 semanas',
    status: 'Pronta para Adoção',
    vaccinated: true,
    neutered: true,
    microchipped: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDB4Tx3szZNG6e6GT0BP3sdxA81JiALgf2ag_Ji1dTYyWzIiqzu732pM0ddd5C3dw-1txLwRyBAhnxxKsHZtSFPba_ghWlbTjzKpUzsg-vg6r8LPD-ThxiTwb6bsa9CIs5mLX8T8NJQq6Dodsl3KOwPdSl5Qs8x4C-FkMIGP0NKOVO2jHO-9WuSZnseE-KQoSYfyHD9fEvz40y22W-LnaFrW8BrjaV2PK3PiG9ZT3fQZsEDjgyYmVQZ',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDlLYgJv4f04TbPGoI3bxZhgZTRisTyO-xt9R4Arzy3d-w7b2IQx2cBMqUsjuqk8jn_3I375EeISoSqVY0CY1QLpxrH0HiHmdsV02ktFiVQwFwvrYbnvMgzHhZHQ9UWEWQWgXCR0_5UVzEfnsSL0UJGx7PSURVVazRzNQS_cMJ0MEqsmQifXK39oH-_z4-yJTspohzJWYQmyyu32kLyUHUCM_t31_UNetqlbpV_mQWX1dK46YQI1u4z',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDB4Tx3szZNG6e6GT0BP3sdxA81JiALgf2ag_Ji1dTYyWzIiqzu732pM0ddd5C3dw-1txLwRyBAhnxxKsHZtSFPba_ghWlbTjzKpUzsg-vg6r8LPD-ThxiTwb6bsa9CIs5mLX8T8NJQq6Dodsl3KOwPdSl5Qs8x4C-FkMIGP0NKOVO2jHO-9WuSZnseE-KQoSYfyHD9fEvz40y22W-LnaFrW8BrjaV2PK3PiG9ZT3fQZsEDjgyYmVQZ',
      MEL_PROPOSAL_THUMB,
      SPLASH_HERO_IMAGE,
    ],
    badges: ['Castrada', 'Porte Médio', 'Amiga de crianças', 'Super Carinhosa'],
    temperament: ['Super Carinhosa', 'Calma', 'Sociável'],
    story: [
      'A história da Mel é daquelas que tocam o coração de quem ama animais. Ela foi resgatada das ruas em um dia chuvoso, já em estágio avançado de prenhez, recebendo acolhimento e suporte veterinário imediato pela equipe voluntária da ONG Patinhas de Luz.',
      'Mel deu à luz quatro filhotinhos lindos e saudáveis que foram criados com muito zelo. Todos os bebês já foram adotados por lares responsáveis e amorosos, e agora chegou a tão esperada vez da mamãe Mel encontrar a sua própria família definitiva!',
      'Ela é extremamente dócil, carinhosa, silenciosa e amorosa. Seu passatempo favorito é passear suavemente na guia pela manhã e se deitar aos pés do sofá pedindo carinho na barriguinha. É muito educada e faz suas necessidades no tapete higiênico durante os passeios.',
    ],
    traits: [
      { icon: 'sentiment_satisfied', label: 'Super carinhosa' },
      { icon: 'volume_off', label: 'Latido raro / Calma' },
      { icon: 'directions_walk', label: 'Ótima em passeios na guia' },
      { icon: 'home', label: 'Ideal para casa ou apartamento' },
    ],
    vetChecks: [
      { title: 'Castrada', subtitle: 'Procedimento seguro e cicatrizado' },
      { title: 'Vacinação Completa', subtitle: 'Polivalente V10 + Antirrábica em dia' },
      { title: 'Vermifugada & Antipulgas', subtitle: 'Dose preventiva em dia' },
      { title: 'Microchipada', subtitle: 'Registro com chip internacional' },
      {
        title: 'Exames Negativos para Leishmaniose',
        subtitle: 'Teste sorológico recente e sorologia 4DX negativa',
      },
    ],
    requirements: [
      'Ser maior de 21 anos e apresentar documento com foto e comprovante de residência.',
      'Moradia segura sem rotas de fuga (janelas com telas de proteção em apartamentos ou muros altos).',
      'Concordância com o termo de adoção responsável e visita/entrevista prévia da ONG.',
    ],
  },
  {
    id: 'pipoca',
    name: 'Pipoca',
    species: 'cachorro',
    ageGroup: 'adulto',
    ageLabel: '3 anos',
    sex: 'Macho',
    size: 'Médio',
    weight: '13 kg',
    energy: 'Brincalhão & Ativo',
    compatibility: 'Cães & adultos ativos',
    location: 'Santana, SP',
    distanceKm: 5.7,
    ngoId: 'amor-de-bicho',
    ngoName: 'Abrigo Amor de Bicho',
    ngoIcon: 'verified',
    ngoRating: 4.8,
    ngoAdoptionsCount: 245,
    waitingTime: '1 mês',
    status: 'Disponível para adoção',
    vaccinated: true,
    neutered: true,
    microchipped: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDgpcvyOG80iWjEq8h6M6U8oATAm1BSIIv-L0hKdMRcHqLhD7Io3Mxq8C1BR8q-BdgF4dxRwh_D7V6g_FyXeJUpB0RmI5l6JydLE3BhLsAPuGTII3sn9dP0DQFs4chqjYuRJTjFHCH5T0Vaf2YueePbtIwumm7_Ad1mVW8bZdoBoEJAUuEuw1aGmB2Z0dP3TTPmy9HxyFv4IgXNaLG-bcg58NsXlYytsbCUrbfjFm2y0gtakBf0Ap1s',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDgpcvyOG80iWjEq8h6M6U8oATAm1BSIIv-L0hKdMRcHqLhD7Io3Mxq8C1BR8q-BdgF4dxRwh_D7V6g_FyXeJUpB0RmI5l6JydLE3BhLsAPuGTII3sn9dP0DQFs4chqjYuRJTjFHCH5T0Vaf2YueePbtIwumm7_Ad1mVW8bZdoBoEJAUuEuw1aGmB2Z0dP3TTPmy9HxyFv4IgXNaLG-bcg58NsXlYytsbCUrbfjFm2y0gtakBf0Ap1s',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDu6yJV8n1WalHMLnghV87ui87NdX6iS-kJ_mu8yOfi0QDarGCTrcWsli6p5LIZqWc16ZeedUKDQ_yLIw4fkZzpqMZ4K-OsJWpUP3fT58QQ1VptasDw8VyCEct5FEI-1qgFh9ILU8mk4l0f1XQF2kXk9Ju3qNJIWnVhFDs0cdmWo4uihPpRWvdj398gF8Slg7k5ukKl2aY1Ju28n_EuhZA7xCY4OD_jiJAmsAfQp-2nfMTE-fooy7WM',
    ],
    badges: ['Vacinado', 'Porte Médio', 'Ama passeios', 'Brincalhão'],
    temperament: ['Brincalhão', 'Sociável', 'Energético'],
    story: [
      'Pipoca é um cãozinho alegre e cheio de vida que adora correr na grama e buscar bolinhas. Foi resgatado em Santana e rapidamente aprendeu comandos básicos com os treinadores voluntários.',
      'Ele é perfeito para pessoas ou famílias que gostam de caminhadas matinais no parque e momentos divertidos ao ar livre.',
    ],
    traits: [
      { icon: 'directions_run', label: 'Ama passeios e corridas' },
      { icon: 'sports_baseball', label: 'Adora brinquedos' },
      { icon: 'pets', label: 'Sociável com cães' },
      { icon: 'school', label: 'Aprende truques rápido' },
    ],
    vetChecks: [
      { title: 'Vacinado', subtitle: 'V10 e Antirrábica atualizadas' },
      { title: 'Castrado', subtitle: 'Apto e saudável' },
      { title: 'Vermifugado', subtitle: 'Check-up veterinário semestral OK' },
    ],
    requirements: [
      'Rotina ativa com pelo menos 2 passeios diários.',
      'Ambiente sem fugas com portões seguros.',
      'Entrevista prévia com o Abrigo Amor de Bicho.',
    ],
  },
  {
    id: 'chico',
    name: 'Chico',
    species: 'cachorro',
    ageGroup: 'adulto',
    ageLabel: '4 anos',
    sex: 'Macho',
    size: 'Médio',
    weight: '16 kg',
    energy: 'Sereno & Companheiro',
    compatibility: 'Adultos, idosos & cães calmos',
    location: 'Vila Mariana, SP',
    distanceKm: 4.1,
    ngoId: 'adote-esperanca',
    ngoName: 'Rede Adote Esperança',
    ngoIcon: 'volunteer_activism',
    ngoRating: 4.9,
    ngoAdoptionsCount: 195,
    waitingTime: '5 semanas',
    status: 'Disponível para adoção',
    vaccinated: true,
    neutered: true,
    microchipped: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuChBnnuixwxWcm8mOqBUwGrgHUt1MrODa0WqNWg85dfbXKDrNDtbJWU7Pi3-M9astcTrmMXAQNiiDIOfYhFWbV-2O73h4_0p1wlWoOM53euPEbI7OLvRdLycqPHtaPVkayiFn9tfVPPCJbS_xVFz_1G1zh7i0OLeXZ2XKI7LCAKtZcYZRptXA7xyP43jR73oPqVzg6Jdl6-ijROFOBiHlE2hmqhrB4xh01pn58LaU01nYFBGOgz-VTl',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuChBnnuixwxWcm8mOqBUwGrgHUt1MrODa0WqNWg85dfbXKDrNDtbJWU7Pi3-M9astcTrmMXAQNiiDIOfYhFWbV-2O73h4_0p1wlWoOM53euPEbI7OLvRdLycqPHtaPVkayiFn9tfVPPCJbS_xVFz_1G1zh7i0OLeXZ2XKI7LCAKtZcYZRptXA7xyP43jR73oPqVzg6Jdl6-ijROFOBiHlE2hmqhrB4xh01pn58LaU01nYFBGOgz-VTl',
    ],
    badges: ['Vacinado', 'Castrado', 'Porte Médio', 'Protetor & Amoroso'],
    temperament: ['Calmo', 'Muito dócil', 'Companheiro'],
    story: [
      'Chico tem um olhar profundo e sereno que conquista à primeira vista. É aquele amigo fiel que acompanha você no home office e nunca sai do seu lado.',
      'Muito equilibrado e educado, faz amizades facilmente durante passeios tranquilos pelo bairro.',
    ],
    traits: [
      { icon: 'favorite', label: 'Protetor e amoroso' },
      { icon: 'volume_off', label: 'Silencioso em casa' },
      { icon: 'chair', label: 'Ótimo para home office' },
      { icon: 'verified_user', label: 'Obediente na guia' },
    ],
    vetChecks: [
      { title: 'Castrado', subtitle: 'Saúde plena atestada' },
      { title: 'Vacinação Completa', subtitle: 'Carteiras V10 e Antirrábica em dia' },
      { title: 'Exames de Rotina', subtitle: 'Hemograma e bioquímico normais' },
    ],
    requirements: [
      'Maior de 21 anos e moradia segura.',
      'Acompanhamento amigável de adaptação nos primeiros 60 dias.',
    ],
  },
  {
    id: 'luna',
    name: 'Luna',
    species: 'gato',
    ageGroup: 'adulto',
    ageLabel: '1 ano',
    sex: 'Fêmea',
    size: 'Pequeno',
    weight: '3.8 kg',
    energy: 'Afetuosa & Curiosa',
    compatibility: 'Apartamentos telados & outros gatos',
    location: 'Pinheiros, SP',
    distanceKm: 2.4,
    ngoId: 'focinhos-com-amor',
    ngoName: 'Instituto Focinhos com Amor',
    ngoIcon: 'favorite',
    ngoRating: 5.0,
    ngoAdoptionsCount: 310,
    waitingTime: '2 semanas',
    status: 'Disponível para adoção',
    vaccinated: true,
    neutered: true,
    microchipped: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCtdJEl3dgUDvQrkJRrszS0siTNnb15m8qCyHgJ2qhxetY58pgDgiipTwgbB5Q4pIghwr0DvZ19pV0XNpeamr9mkSMzMfJiLK8VIfT4bOnaIth_5VouBAKadj_U6Nky2czbzd6XJh2WVAeQ_2OMUwXQVagLUPzHFBf5lhGNxpexq8dns7zd18ylMjQxS3_bDFiN6EED_WbEBPwE6X2IU4XNcKUg_EsOaDjUHf3dqVjzDIcl_ZDNXNui',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCtdJEl3dgUDvQrkJRrszS0siTNnb15m8qCyHgJ2qhxetY58pgDgiipTwgbB5Q4pIghwr0DvZ19pV0XNpeamr9mkSMzMfJiLK8VIfT4bOnaIth_5VouBAKadj_U6Nky2czbzd6XJh2WVAeQ_2OMUwXQVagLUPzHFBf5lhGNxpexq8dns7zd18ylMjQxS3_bDFiN6EED_WbEBPwE6X2IU4XNcKUg_EsOaDjUHf3dqVjzDIcl_ZDNXNui',
    ],
    badges: ['Vacinada', 'Castrada', 'Porte Pequeno', 'FIV/FeLV Negativa'],
    temperament: ['Muito dócil', 'Calma', 'Carinhosa'],
    story: [
      'Luna é uma gatinha tigrada que ama mantas quentinhas e cochilos perto da janela ensolarada. Muito sociável, ronrona assim que recebe carinho no queixo.',
      'Está acostumada com caixa de areia e arranhadores, pronta para trazer paz e afeto para um apartamento seguro.',
    ],
    traits: [
      { icon: 'nights_stay', label: 'Ama cochilos no sofá' },
      { icon: 'verified', label: 'FIV/FeLV negativa' },
      { icon: 'clean_hands', label: 'Usa caixa de areia' },
      { icon: 'home', label: 'Ideal para apartamento' },
    ],
    vetChecks: [
      { title: 'Castrada', subtitle: 'Procedimento seguro e cicatrizado' },
      { title: 'Vacina Quádrupla Felina', subtitle: 'Doses e reforço anual completos' },
      { title: 'Teste FIV / FeLV', subtitle: 'Resultado negativo atestado em laudo' },
    ],
    requirements: [
      'Janelas e sacadas obrigatoriamente teladas antes da chegada.',
      'Compromisso com alimentação úmida e seca de qualidade.',
    ],
  },
  {
    id: 'pacoca-cat',
    name: 'Amora',
    species: 'gato',
    ageGroup: 'filhote',
    ageLabel: '7 meses',
    sex: 'Fêmea',
    size: 'Pequeno',
    weight: '2.9 kg',
    energy: 'Brincalhona & Dócil',
    compatibility: 'Gatos & crianças gentis',
    location: 'Vila Madalena, SP',
    distanceKm: 2.9,
    ngoId: 'focinhos-com-amor',
    ngoName: 'Instituto Focinhos com Amor',
    ngoIcon: 'favorite',
    ngoRating: 5.0,
    ngoAdoptionsCount: 310,
    waitingTime: '1 semana',
    status: 'Disponível para adoção',
    vaccinated: true,
    neutered: true,
    microchipped: false,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBXCd7imx7L8eCbiRzn_5IjbMenGKIvpr70EmDzSCtIitjOCiFbi1UHhjV7tS0IgvrFi59mQ12vz-xk_SjWEXmMGFRSHMy-KSOSKMr6B7agR2qp9j2po-WeXv9D1lkiPFmhjksuE4nIEYTdfosphkmdT4vZaSIq6kmjWSLQfICcV9HVuzVlE6pzWgdMhvnQeyoHc-6FxttSPeW5FlWtA5jsuBSByTVTwkABkec_CZSFx0j3wqOFVAd1',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBXCd7imx7L8eCbiRzn_5IjbMenGKIvpr70EmDzSCtIitjOCiFbi1UHhjV7tS0IgvrFi59mQ12vz-xk_SjWEXmMGFRSHMy-KSOSKMr6B7agR2qp9j2po-WeXv9D1lkiPFmhjksuE4nIEYTdfosphkmdT4vZaSIq6kmjWSLQfICcV9HVuzVlE6pzWgdMhvnQeyoHc-6FxttSPeW5FlWtA5jsuBSByTVTwkABkec_CZSFx0j3wqOFVAd1',
    ],
    badges: ['Filhote', 'Castrada', 'Porte Pequeno', 'Super Carinhosa'],
    temperament: ['Brincalhona', 'Muito dócil', 'Carinhosa'],
    story: [
      'Amora é uma jovem gatinha dourada super sociável que ama brincar com varinhas de penas e dormir enroladinha no colo.',
      'Já está vacinada, vermifugada e castrada, esperando uma família que aprecie a companhia amorosa de um felino.',
    ],
    traits: [
      { icon: 'toys', label: 'Ama brincar com bolinhas' },
      { icon: 'favorite', label: 'Ronrona facilmente' },
      { icon: 'clean_hands', label: 'Higiênica na caixa de areia' },
    ],
    vetChecks: [
      { title: 'Castrada', subtitle: 'Castração precoce segura' },
      { title: 'Vacinada V4 + Antirrábica', subtitle: 'Protocolo filhote concluído' },
      { title: 'FIV / FeLV Negativa', subtitle: 'Exame rápido negativo' },
    ],
    requirements: [
      'Telas de proteção instaladas em todas as janelas e basculantes.',
      'Caixa de transporte rígida para o dia da entrega.',
    ],
  },
  {
    id: 'bento',
    name: 'Bento',
    species: 'cachorro',
    ageGroup: 'filhote',
    ageLabel: '5 meses',
    sex: 'Macho',
    size: 'Pequeno',
    weight: '5.5 kg',
    energy: 'Curioso & Alegre',
    compatibility: 'Cães, gatos & crianças',
    location: 'Moema, SP',
    distanceKm: 6.4,
    ngoId: 'patinhas-de-luz',
    ngoName: 'ONG Patinhas de Luz',
    ngoIcon: 'volunteer_activism',
    ngoRating: 4.9,
    ngoAdoptionsCount: 320,
    waitingTime: '10 dias',
    status: 'Disponível para adoção',
    vaccinated: true,
    neutered: false,
    microchipped: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB3OiuciMjCGdqofjzb2kWtovXk6AEe3VBlu35zEro_7iUEezVYq5QykijDtiSKVxxrwP48P5Kh355ft3LKbZmugfQHrURx2KZCJVapXkWL_r-rsZZMxzT0ygxSj-4MCuuup4AQMPPuwyz_4qMicqDGS9w5jhh5rTWj1g6Hfgspcu40OUxbwxTZxHcS_0faeg1dEXdqVZc9-x0wPc93tnBuxP9C4kmukpIQDllr8rX0JnbjmwtsCWBX',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB3OiuciMjCGdqofjzb2kWtovXk6AEe3VBlu35zEro_7iUEezVYq5QykijDtiSKVxxrwP48P5Kh355ft3LKbZmugfQHrURx2KZCJVapXkWL_r-rsZZMxzT0ygxSj-4MCuuup4AQMPPuwyz_4qMicqDGS9w5jhh5rTWj1g6Hfgspcu40OUxbwxTZxHcS_0faeg1dEXdqVZc9-x0wPc93tnBuxP9C4kmukpIQDllr8rX0JnbjmwtsCWBX',
    ],
    badges: ['Filhote', 'Vacinado', 'Porte Pequeno', 'Brincalhão'],
    temperament: ['Brincalhão', 'Sociável', 'Curioso'],
    story: [
      'Bento é um filhote encantador de pelagem clarinha, muito esperto e cheio de energia boa. Já está aprendendo a usar o tapete higiênico com reforço positivo.',
      'A castração aos 6 meses já está garantida gratuitamente pela clínica parceira da ONG Patinhas de Luz.',
    ],
    traits: [
      { icon: 'child_care', label: 'Filhote sociável' },
      { icon: 'medical_services', label: 'Castração garantida pela ONG' },
      { icon: 'pets', label: 'Porte pequeno na fase adulta' },
    ],
    vetChecks: [
      { title: 'Protocolo Vacinal Filhote', subtitle: '3 doses V10 concluídas' },
      { title: 'Vermifugado', subtitle: 'Em dia' },
      { title: 'Vale-Castração Incluso', subtitle: 'Agendamento garantido aos 6 meses' },
    ],
    requirements: [
      'Compromisso de realizar a castração aos 6 meses (sem custo pela ONG).',
      'Tempo disponível para educação positiva de filhote.',
    ],
  },
  {
    id: 'fred',
    name: 'Fred',
    species: 'cachorro',
    ageGroup: 'idosinho',
    ageLabel: '8 anos',
    sex: 'Macho',
    size: 'Grande',
    weight: '26 kg',
    energy: 'Muito Calmo & Zen',
    compatibility: 'Todos os ambientes tranquilos',
    location: 'Perdizes, SP',
    distanceKm: 3.9,
    ngoId: 'adote-esperanca',
    ngoName: 'Rede Adote Esperança',
    ngoIcon: 'home_health',
    ngoRating: 4.9,
    ngoAdoptionsCount: 195,
    waitingTime: '2 meses',
    status: 'Disponível para adoção',
    vaccinated: true,
    neutered: true,
    microchipped: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDQK0GLUWbb49RtDCcbSBI_JMLPmo_J2Km8ZrQo4OUUik4a9NkXHTl0G78U4DhIzXbJ3GENMheNIaAT-M9SdTjDuYU4PakA4CQQKTMX_ngb71q44cPJjvPedI1g91T1sveZe-yCNMf0T5LGU-caq9e7oaeQkAFoPdHVvS7aEaH5PU0kdMRXxs3zch6vPHH7stL0GUuy0h0OacnWIaQV-kvJeTq54HrApfhdVtR-O7pk9hLBDGeCiw_8',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDQK0GLUWbb49RtDCcbSBI_JMLPmo_J2Km8ZrQo4OUUik4a9NkXHTl0G78U4DhIzXbJ3GENMheNIaAT-M9SdTjDuYU4PakA4CQQKTMX_ngb71q44cPJjvPedI1g91T1sveZe-yCNMf0T5LGU-caq9e7oaeQkAFoPdHVvS7aEaH5PU0kdMRXxs3zch6vPHH7stL0GUuy0h0OacnWIaQV-kvJeTq54HrApfhdVtR-O7pk9hLBDGeCiw_8',
    ],
    badges: ['Idosinho', 'Vacinado', 'Castrado', 'Porte Grande', 'Muito dócil'],
    temperament: ['Calmo', 'Muito dócil', 'Sábio'],
    story: [
      'Fred é um senhorzinho de coração gigante que adora caminhadas curtas e longos cochilos em colchonetes macios. Respeita todos os limites da casa e traz uma paz indescritível ao lar.',
      'Adotar um idosinho como o Fred é dar dignidade e amor verdadeiro a quem já tem um temperamento 100% formado e previsível.',
    ],
    traits: [
      { icon: 'spa', label: 'Temperamento zen e previsível' },
      { icon: 'favorite', label: 'Gratidão e carinho constantes' },
      { icon: 'directions_walk', label: 'Caminhadas leves de 20 min' },
    ],
    vetChecks: [
      { title: 'Check-up Sênior Completo', subtitle: 'Cardiológico e renal excelentes' },
      { title: 'Castrado & Vacinado', subtitle: 'Protocolo anual atualizado' },
      { title: 'Limpeza Dentária Realizada', subtitle: 'Saúde bucal em dia' },
    ],
    requirements: [
      'Ambiente sem escadas íngremes excessivas ou piso muito escorregadio.',
      'Muito amor para os anos dourados do Fred.',
    ],
  },
];

export const REVIEWS: ReviewStory[] = [
  {
    id: 'rev-1',
    authorTitle: 'Mariana & Pipoca',
    petSubtitle: 'Vira-lata • Há 3 meses',
    category: 'cachorro',
    rating: 5,
    quote:
      '"O Pipoca transformou totalmente a nossa casa! O suporte da equipe da ONG Patinhas de Luz foi impecável desde a entrevista até o acompanhamento veterinário pós-adoção. Ele chegou um pouco tímido, mas hoje dorme aos meus pés e é puro chamego!"',
    ngoName: 'ONG Patinhas de Luz',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD1G0CvuCvlMK4o2vtnNBLXWFaXD6O-6Z1d5X2Yo5R-TVrad-63g0dpf9V3XsAZkLD77YrJCm2kqhT4ntdYsIXi1EIPO_4IZY2y0mycYCn1LhE6dEbcX-gp6KmYNmIs6x6yaBnlMvj1rrrH2WyV2_QzaBBadfrH932ecqxB9nDSs8kRt_fV6Iuszco3Ecvhi2ji6fbK3sUFhSlo_qENHqpVkOOIM56Cc0x4k3RonvjF080usaFy_Me3',
    photoUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDu6yJV8n1WalHMLnghV87ui87NdX6iS-kJ_mu8yOfi0QDarGCTrcWsli6p5LIZqWc16ZeedUKDQ_yLIw4fkZzpqMZ4K-OsJWpUP3fT58QQ1VptasDw8VyCEct5FEI-1qgFh9ILU8mk4l0f1XQF2kXk9Ju3qNJIWnVhFDs0cdmWo4uihPpRWvdj398gF8Slg7k5ukKl2aY1Ju28n_EuhZA7xCY4OD_jiJAmsAfQp-2nfMTE-fooy7WM',
    helpfulCount: 48,
    hasPhoto: true,
  },
  {
    id: 'rev-2',
    authorTitle: 'Carlos & Thor',
    petSubtitle: 'Golden Resgatado • Há 1 mês',
    category: 'cachorro',
    rating: 5,
    quote:
      '"Fiquei muito impressionado com a seriedade e transparência de todo o questionário no Aumigo. A resposta da ONG Amigos dos Animais foi super rápida e cuidadosa. O Thor é um doce de cachorro, já está adaptado à rotina de caminhadas e à nova família."',
    ngoName: 'Amigos dos Animais',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCc1EkgXeZwS12dlvHJdxFF-HdspP5D6sh4-_4GSn7zOaW8U8fBXY_-eM-m0XUHVMxhXQaq2X9w5YwW-tagjIlNeio2O_3_RWp7EgXpLdb4Gzcl-6IGY2JD4BPaYH2iO_10yIf4CAkTV1u0zkD3-Qz_Z14Z6c9uD-fXuZGSwNKaLrcEUhygA-84uup-F9l2kazRekhE-e7_H6ns4fG6XPhQpDlTbOnZsFv5PIEELzR3D4hVNNVuf_46',
    photoUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDQK0GLUWbb49RtDCcbSBI_JMLPmo_J2Km8ZrQo4OUUik4a9NkXHTl0G78U4DhIzXbJ3GENMheNIaAT-M9SdTjDuYU4PakA4CQQKTMX_ngb71q44cPJjvPedI1g91T1sveZe-yCNMf0T5LGU-caq9e7oaeQkAFoPdHVvS7aEaH5PU0kdMRXxs3zch6vPHH7stL0GUuy0h0OacnWIaQV-kvJeTq54HrApfhdVtR-O7pk9hLBDGeCiw_8',
    helpfulCount: 32,
    hasPhoto: true,
  },
  {
    id: 'rev-3',
    authorTitle: 'Juliana & Luna',
    petSubtitle: 'Gatinha Tigrada • Há 2 semanas',
    category: 'gato',
    rating: 5,
    quote:
      '"Primeira vez adotando um felino e recebi todas as orientações sobre redes de proteção e adaptação gradual. A Luna é carinhosa, ronrona sem parar e já virou dona do sofá! Processo acolhedor e feito com extremo amor."',
    ngoName: 'Instituto Focinhos com Amor',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCtjtZDVlh8mNcU9ynmRFoyV5KIU9V56zTCHTKZSWkgyo-Xg71hvkwIupbm58lKchwPSWvXgf3f3s9OXQe-YgNrvO_iphWHykekWmNH3Q6FLnEA0s81NVHSsRHsBBVjUuU22osfpPwuq2YCmAuTE24l59lQqTDhKmqVcoklPNO7RRDQfp64JNbiNKdZC8ev1OZDvkKG8kT07BlC5zoeUuppIQGc5R0IlaVESaOqD3DRDwlD2SHxIvwS',
    photoUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCtdJEl3dgUDvQrkJRrszS0siTNnb15m8qCyHgJ2qhxetY58pgDgiipTwgbB5Q4pIghwr0DvZ19pV0XNpeamr9mkSMzMfJiLK8VIfT4bOnaIth_5VouBAKadj_U6Nky2czbzd6XJh2WVAeQ_2OMUwXQVagLUPzHFBf5lhGNxpexq8dns7zd18ylMjQxS3_bDFiN6EED_WbEBPwE6X2IU4XNcKUg_EsOaDjUHf3dqVjzDIcl_ZDNXNui',
    helpfulCount: 19,
    hasPhoto: true,
  },
];

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: 'Mariana Souza Lima',
  email: 'mariana.lima@email.com',
  phone: '(11) 98452-1920',
  neighborhood: 'Pinheiros',
  city: 'São Paulo, SP',
  memberSince: 'Desde Fev/2023',
  avatarUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAuW6-_btOvQf1cbWNx9qemQkRI_n26hwJF3ftsgUiyWflIQVrYYhFMzjpp6CArcKLenfdQWGo091dZXnAlmpDqfYX7e3J7RcsWqwnGshJFoBZCth-VXZ_H-05wc2NR9k9mWpd1idAAXjGsF4Ug2L2szGS47PpIvKiWHNe7MkY9s5E_sUdFGt_o6XhLAA2iAIAuoWPhMFTUp2LSmcu-OjxrTWb6XPc52dKMndQ_Sb8e4OJfYtNvi-iT',
  verified: true,
  questionnaireCompleted: true,
  readinessCompleted: false,
  adoptedPets: [
    {
      id: 'adopted-pipoca',
      name: 'Pipoca',
      sex: 'male',
      breedAndAge: 'Vira-lata • 3 anos',
      since: 'Com Mariana desde 2023',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuB3OiuciMjCGdqofjzb2kWtovXk6AEe3VBlu35zEro_7iUEezVYq5QykijDtiSKVxxrwP48P5Kh355ft3LKbZmugfQHrURx2KZCJVapXkWL_r-rsZZMxzT0ygxSj-4MCuuup4AQMPPuwyz_4qMicqDGS9w5jhh5rTWj1g6Hfgspcu40OUxbwxTZxHcS_0faeg1dEXdqVZc9-x0wPc93tnBuxP9C4kmukpIQDllr8rX0JnbjmwtsCWBX',
    },
    {
      id: 'adopted-pacoca',
      name: 'Paçoca',
      sex: 'female',
      breedAndAge: 'Gato Comum • 2 anos',
      since: 'Com Mariana desde 2023',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBXCd7imx7L8eCbiRzn_5IjbMenGKIvpr70EmDzSCtIitjOCiFbi1UHhjV7tS0IgvrFi59mQ12vz-xk_SjWEXmMGFRSHMy-KSOSKMr6B7agR2qp9j2po-WeXv9D1lkiPFmhjksuE4nIEYTdfosphkmdT4vZaSIq6kmjWSLQfICcV9HVuzVlE6pzWgdMhvnQeyoHc-6FxttSPeW5FlWtA5jsuBSByTVTwkABkec_CZSFx0j3wqOFVAd1',
    },
  ],
};

export function createInitialDraft(petId: string, user: UserProfile): AdoptionDraft {
  return {
    petId,
    fullName: user.name,
    phone: user.phone,
    neighborhood: user.neighborhood,
    city: user.city,
    housingType: 'casa_quintal',
    otherPets: 'cao',
    household: 'adultos_criancas',
    motivation: '',
    aloneTime: 'home_office',
    walkRoutine: '2_3_vezes',
    sleepSpot: 'dentro_quarto',
    vetBudgetAgreed: true,
    emergencyNetworkAgreed: true,
    adaptationPlan: '',
    termsAccepted: true,
    whatsappAuthorized: true,
    updatedAt: new Date().toISOString(),
  };
}

export const INITIAL_PROPOSALS: AdoptionProposal[] = [
  {
    id: 'prop-initial-mel',
    protocol: '#AUM-2024-8842',
    petId: 'mel',
    petName: 'Mel',
    petImage: MEL_PROPOSAL_THUMB,
    petMeta: 'Fêmea • 2 anos • Porte Médio',
    ngoName: 'ONG Patinhas de Luz',
    submittedAt: 'Hoje às 14:32',
    currentStep: 2,
    statusLabel: 'Em Análise pela ONG',
    stepSubtitle: 'Análise de questionário',
    progressPercent: 50,
    draft: createInitialDraft('mel', DEFAULT_USER_PROFILE),
  },
];

export const HOW_IT_WORKS_STEPS = {
  1: {
    number: '01',
    title: 'Encontre seu companheiro',
    badge: 'Filtros Personalizados',
    badgeColor: 'bg-primary-fixed text-on-primary-fixed-variant',
    icon: 'search',
    description:
      'Busca inteligente com filtros de temperamento, porte, compatibilidade com outros pets e espaço ideal para o perfil da sua família.',
    highlights: [
      { icon: 'filter_list', text: 'Filtros por nível de energia e socialização' },
      { icon: 'location_on', text: 'Localização por proximidade do seu bairro' },
    ],
    tip: 'Dica: Dê uma chance para animais adultos e de pelagem mista, eles são pura lealdade.',
  },
  2: {
    number: '02',
    title: 'Conheça a história e saúde',
    badge: 'Transparência Total',
    badgeColor: 'bg-primary-fixed text-on-primary-fixed-variant',
    icon: 'health_and_safety',
    description:
      'Acesso integral aos laudos veterinários, carteira digital de vacinação, histórico de castração e relato detalhado do cuidador ou ONG.',
    highlights: [
      { icon: 'medical_services', text: 'Castração, vermífugo e vacinas comprovadas' },
      { icon: 'psychology', text: 'Relatório de temperamento pelo lar temporário' },
    ],
    tip: 'Dica: Você pode tirar dúvidas diretamente com o protetor responsável.',
  },
  3: {
    number: '03',
    title: 'Envie sua proposta',
    badge: 'Sem Burocracia Excessiva',
    badgeColor: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
    icon: 'description',
    description:
      'Preencha um formulário rápido e respeitoso contando sobre seu lar, sua rotina de passeios e os membros humanos e animais da casa.',
    highlights: [
      { icon: 'bolt', text: 'Formulário rápido em menos de 5 minutos' },
      { icon: 'lock', text: 'Dados protegidos sob sigilo com a ONG' },
    ],
    tip: 'Dica: Fotos do cantinho e das janelas com tela agilizam a aprovação.',
  },
  4: {
    number: '04',
    title: 'Entrevista e encontro',
    badge: 'O Começo da Amizade',
    badgeColor: 'bg-secondary-fixed text-on-secondary-fixed-variant',
    icon: 'handshake',
    description:
      'Bate-papo afetuoso com a ONG parceira e agendamento da visita para oficializar a nova história e levar o novo membro para casa.',
    highlights: [
      { icon: 'calendar_today', text: 'Visita presencial agendada com calma' },
      { icon: 'support_agent', text: 'Suporte pós-adoção pelos primeiros meses' },
    ],
    tip: 'Dica: Leve uma guia ou caixa de transporte adequada no dia do encontro!',
  },
} as const;

export const FAQS = [
  {
    id: 'faq-1',
    question: 'Existe alguma taxa para adotar pelo Aumigo?',
    answer:
      'Não! A adoção através do Aumigo é 100% gratuita. Todas as ONGs parceiras disponibilizam os animais já vacinados, vermifugados e castrados (ou com vale-castração garantido para filhotes).',
  },
  {
    id: 'faq-2',
    question: 'Quanto tempo demora a aprovação da proposta?',
    answer:
      'A equipe da ONG responde em até 48 horas úteis pelo aplicativo e via WhatsApp. Após a conversa inicial, é agendada uma visita presencial para vocês se conhecerem.',
  },
  {
    id: 'faq-3',
    question: 'Moro em apartamento, posso adotar um cão ou gato?',
    answer:
      'Sim! Muitos cães de porte pequeno e médio — como a Mel e o Thor — se adaptam perfeitamente a apartamentos, desde que haja rotina de passeios. Para gatos, exigimos janelas e sacadas com redes de proteção.',
  },
  {
    id: 'faq-4',
    question: 'Como funciona o acompanhamento pós-adoção?',
    answer:
      'Durante os primeiros 60 dias, a ONG parceira e nossos veterinários orientadores ficam disponíveis para tirar dúvidas sobre adaptação, alimentação e comportamento.',
  },
];

export const HOUSING_LABELS: Record<AdoptionDraft['housingType'], string> = {
  casa_quintal: 'Casa com quintal seguro, murado e sem rotas de fuga',
  apartamento_telas: 'Apartamento com telas de proteção em janelas e sacadas',
  casa_aberta: 'Casa sem quintal fechado (passeios diários com guia)',
  outro: 'Outro tipo de acomodação (sítio, chácara ou lar temporário)',
};

export const OTHER_PETS_LABELS: Record<AdoptionDraft['otherPets'], string> = {
  cao: '1 cão sociável e dócil',
  gato: '1 ou mais felinos',
  ambos: 'Lar multiespécie (cão e gato)',
  nenhum: 'Sem outros pets no lar',
};

export const HOUSEHOLD_LABELS: Record<AdoptionDraft['household'], string> = {
  adultos_criancas: 'Família com adultos e crianças',
  apenas_adultos: 'Apenas adultos no lar',
  moro_sozinho: 'Moro sozinho(a)',
};

export const ALONE_TIME_LABELS: Record<AdoptionDraft['aloneTime'], string> = {
  home_office: 'Home office frequente (< 2h sozinha)',
  '2_4_horas': '2 a 4 horas sozinha por dia',
  '4_6_horas': '4 a 6 horas sozinha por dia',
  mais_6_horas: 'Mais de 6 horas por dia',
};

export const WALK_ROUTINE_LABELS: Record<AdoptionDraft['walkRoutine'], string> = {
  '1_vez': 'Passeios 1x ao dia (30 min)',
  '2_3_vezes': 'Passeios 2 a 3x ao dia',
  mais_3_vezes: 'Mais de 3x ao dia / Quintal livre',
};
