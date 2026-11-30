export type ScreenRoute =
  | 'splash'
  | 'login'
  | 'register'
  | 'how-it-works'
  | 'adopt'
  | 'pet-detail'
  | 'proposal-step-1'
  | 'proposal-step-2'
  | 'proposal-step-3'
  | 'proposal-success'
  | 'reviews'
  | 'readiness'
  | 'processes'
  | 'profile';

export type SpeciesCategory = 'todos' | 'cachorros' | 'gatos' | 'filhotes' | 'idosinhos';
export type PetSize = 'Pequeno' | 'Médio' | 'Grande';

export interface Pet {
  id: string;
  name: string;
  species: 'cachorro' | 'gato';
  ageGroup: 'filhote' | 'adulto' | 'idosinho';
  ageLabel: string;
  sex: 'Macho' | 'Fêmea';
  size: PetSize;
  weight: string;
  energy: string;
  compatibility: string;
  location: string;
  distanceKm: number;
  ngoId: string;
  ngoName: string;
  ngoIcon: string;
  ngoRating: number;
  ngoAdoptionsCount: number;
  waitingTime: string;
  status: string;
  vaccinated: boolean;
  neutered: boolean;
  microchipped: boolean;
  image: string;
  gallery: string[];
  badges: string[];
  temperament: string[];
  story: string[];
  traits: { icon: string; label: string }[];
  vetChecks: { title: string; subtitle: string }[];
  requirements: string[];
}

export interface NGO {
  id: string;
  name: string;
  city: string;
  rating: number;
  reviewsCount: number;
  adoptionsCount: number;
  icon: string;
  accentBg: string;
  accentText: string;
  description: string;
  verified: boolean;
}

export interface ReviewStory {
  id: string;
  authorTitle: string;
  petSubtitle: string;
  category: 'cachorro' | 'gato';
  rating: number;
  quote: string;
  ngoName: string;
  avatarUrl: string;
  photoUrl?: string;
  helpfulCount: number;
  hasPhoto: boolean;
}

export interface AdoptionDraft {
  petId: string;
  fullName: string;
  phone: string;
  neighborhood: string;
  city: string;
  housingType: 'casa_quintal' | 'apartamento_telas' | 'casa_aberta' | 'outro';
  otherPets: 'cao' | 'gato' | 'ambos' | 'nenhum';
  household: 'adultos_criancas' | 'apenas_adultos' | 'moro_sozinho';
  motivation: string;
  aloneTime: 'home_office' | '2_4_horas' | '4_6_horas' | 'mais_6_horas';
  walkRoutine: '1_vez' | '2_3_vezes' | 'mais_3_vezes';
  sleepSpot: 'dentro_quarto' | 'area_interna' | 'varanda_coberta';
  vetBudgetAgreed: boolean;
  emergencyNetworkAgreed: boolean;
  adaptationPlan: string;
  termsAccepted: boolean;
  whatsappAuthorized: boolean;
  updatedAt: string;
}

export interface AdoptionProposal {
  id: string;
  protocol: string;
  petId: string;
  petName: string;
  petImage: string;
  petMeta: string;
  ngoName: string;
  submittedAt: string;
  currentStep: number; // 1..4
  statusLabel: string;
  stepSubtitle: string;
  progressPercent: number;
  draft: AdoptionDraft;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  neighborhood: string;
  city: string;
  memberSince: string;
  avatarUrl: string;
  verified: boolean;
  questionnaireCompleted: boolean;
  readinessCompleted: boolean;
  adoptedPets: {
    id: string;
    name: string;
    sex: 'male' | 'female';
    breedAndAge: string;
    since: string;
    image: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ngo';
  text: string;
  time: string;
}
