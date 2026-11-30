import React, { useState } from 'react';
import { ChatMessage, NGO, ReviewStory, UserProfile } from '../types';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ title, subtitle, onClose, children }) => (
  <div
    className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
    role="dialog"
    aria-modal="true"
  >
    <div className="w-full sm:max-w-lg bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl border border-outline-variant/40 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
      <div className="px-5 py-4 border-b border-outline-variant/30 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-on-surface">{title}</h3>
          {subtitle && <p className="text-xs text-outline mt-0.5">{subtitle}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container text-on-surface-variant transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>
      <div className="p-5 overflow-y-auto custom-scroll flex-1">{children}</div>
    </div>
  </div>
);

interface NgoChatModalProps {
  ngoName: string;
  petName?: string;
  onClose: () => void;
}

export const NgoChatModal: React.FC<NgoChatModalProps> = ({ ngoName, petName, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ngo',
      text: petName
        ? `Olá! Somos da equipe da ${ngoName}. Como podemos ajudar você com dúvidas sobre a adoção de ${petName}?`
        : `Olá! Bem-vindo ao canal de acolhimento da ${ngoName}. Qual é a sua dúvida sobre o processo de adoção?`,
      time: 'Agora',
    },
  ]);
  const [draft, setDraft] = useState('');

  const quickQuestions = petName
    ? [
        `Como é a rotina de ${petName} com outros animais?`,
        'Qual é o horário para visita presencial?',
        'Quais documentos preciso levar no encontro?',
      ]
    : [
        'Como funciona a entrevista de adoção?',
        'Preciso ter tela nas janelas antes da chegada?',
      ];

  const handleSend = (textToSend?: string) => {
    const content = (textToSend ?? draft).trim();
    if (!content) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: content,
      time: 'Agora',
    };

    const replyText = content.toLowerCase().includes('visita')
      ? 'As visitas são agendadas após a aprovação inicial da proposta, geralmente de quarta a domingo entre 10h e 17h!'
      : content.toLowerCase().includes('tela') || content.toLowerCase().includes('janela')
      ? 'Sim! Para segurança total, janelas e sacadas em apartamentos precisam estar teladas antes da chegada do pet.'
      : `Obrigado pela pergunta! Nossa equipe veterinária e de cuidadores já registrou sua mensagem sobre ${
          petName ?? 'adoção'
        }. Você também pode enviar a proposta formal para agilizar o contato por WhatsApp.`;

    const ngoReply: ChatMessage = {
      id: `n-${Date.now() + 1}`,
      sender: 'ngo',
      text: replyText,
      time: 'Agora',
    };

    setMessages((prev) => [...prev, userMsg, ngoReply]);
    if (!textToSend) setDraft('');
  };

  return (
    <ModalShell
      title={ngoName}
      subtitle={petName ? `Canal direto sobre ${petName}` : 'Atendimento acolhedor da ONG'}
      onClose={onClose}
    >
      <div className="space-y-4">
        <div className="space-y-3 max-h-64 overflow-y-auto custom-scroll pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-primary text-on-primary rounded-br-sm'
                    : 'bg-surface-container-low text-on-surface border border-outline-variant/30 rounded-bl-sm'
                }`}
              >
                <p>{msg.text}</p>
                <span className="block text-[10px] opacity-70 mt-1 text-right">{msg.time}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-outline-variant/20">
          {quickQuestions.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => handleSend(q)}
              className="text-xs px-3 py-1.5 rounded-full bg-primary-fixed/40 hover:bg-primary-fixed text-on-primary-fixed-variant font-medium transition-colors cursor-pointer text-left"
            >
              {q}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2 pt-1"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Escreva sua dúvida..."
            className="flex-1 h-11 px-4 rounded-full bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:border-primary outline-none"
          />
          <button
            type="submit"
            aria-label="Enviar mensagem"
            className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-lg">send</span>
          </button>
        </form>
      </div>
    </ModalShell>
  );
};

interface NgoProfileModalProps {
  ngo: NGO;
  onClose: () => void;
  onViewNgoPets: (ngoName: string) => void;
}

export const NgoProfileModal: React.FC<NgoProfileModalProps> = ({
  ngo,
  onClose,
  onViewNgoPets,
}) => (
  <ModalShell title={ngo.name} subtitle={`${ngo.city} · ONG Verificada Aumigo`} onClose={onClose}>
    <div className="space-y-4">
      <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30">
        <div className={`w-14 h-14 rounded-2xl ${ngo.accentBg} ${ngo.accentText} flex items-center justify-center shrink-0`}>
          <span className="material-symbols-outlined text-3xl">{ngo.icon}</span>
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-on-surface">{ngo.name}</span>
            <span className="material-symbols-outlined fill-icon text-primary text-base">verified</span>
          </div>
          <p className="text-xs text-outline mt-1 tabular-nums">
            Nota {ngo.rating.toFixed(1)} ({ngo.reviewsCount} avaliações) · {ngo.adoptionsCount} adoções realizadas
          </p>
        </div>
      </div>

      <p className="text-sm text-on-surface-variant leading-relaxed">{ngo.description}</p>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-2xl bg-surface-container-low border border-outline-variant/20">
          <span className="text-xs text-outline block">Tempo médio de resposta</span>
          <span className="text-sm font-bold text-primary">Até 48h úteis</span>
        </div>
        <div className="p-3 rounded-2xl bg-surface-container-low border border-outline-variant/20">
          <span className="text-xs text-outline block">Pós-adoção</span>
          <span className="text-sm font-bold text-primary">60 dias assistidos</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          onViewNgoPets(ngo.name);
          onClose();
        }}
        className="w-full h-12 rounded-full bg-primary text-on-primary font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary-container transition-colors cursor-pointer"
      >
        <span className="material-symbols-outlined text-lg">pets</span>
        <span>Ver pets desta ONG</span>
      </button>
    </div>
  </ModalShell>
);

interface WriteReviewModalProps {
  userName: string;
  avatarUrl: string;
  onClose: () => void;
  onSubmit: (review: ReviewStory) => void;
}

export const WriteReviewModal: React.FC<WriteReviewModalProps> = ({
  userName,
  avatarUrl,
  onClose,
  onSubmit,
}) => {
  const [petName, setPetName] = useState('');
  const [petBreed, setPetBreed] = useState('');
  const [category, setCategory] = useState<'cachorro' | 'gato'>('cachorro');
  const [ngoName, setNgoName] = useState('ONG Patinhas de Luz');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!petName.trim() || !quote.trim()) return;
    const firstName = userName.split(' ')[0] || 'Tutor';
    onSubmit({
      id: `rev-${Date.now()}`,
      authorTitle: `${firstName} & ${petName.trim()}`,
      petSubtitle: `${petBreed.trim() || (category === 'gato' ? 'Gato SRD' : 'Vira-lata')} • Agora`,
      category,
      rating,
      quote: `"${quote.trim()}"`,
      ngoName,
      avatarUrl,
      helpfulCount: 1,
      hasPhoto: false,
    });
    onClose();
  };

  return (
    <ModalShell
      title="Contar Minha História"
      subtitle="Inspire outras famílias a adotarem com responsabilidade"
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-on-surface" htmlFor="rev-pet-name">
              Nome do Pet
            </label>
            <input
              id="rev-pet-name"
              required
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              placeholder="Ex: Paçoca"
              className="w-full h-11 px-3.5 rounded-2xl bg-surface border border-outline-variant text-sm text-on-surface outline-none focus:border-primary"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-on-surface" htmlFor="rev-pet-breed">
              Tipo / Raça
            </label>
            <input
              id="rev-pet-breed"
              value={petBreed}
              onChange={(e) => setPetBreed(e.target.value)}
              placeholder="Ex: Vira-lata"
              className="w-full h-11 px-3.5 rounded-2xl bg-surface border border-outline-variant text-sm text-on-surface outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-on-surface block">Espécie</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCategory('cachorro')}
                className={`flex-1 h-10 rounded-xl text-xs font-semibold border cursor-pointer ${
                  category === 'cachorro'
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface border-outline-variant text-on-surface-variant'
                }`}
              >
                Cachorro
              </button>
              <button
                type="button"
                onClick={() => setCategory('gato')}
                className={`flex-1 h-10 rounded-xl text-xs font-semibold border cursor-pointer ${
                  category === 'gato'
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface border-outline-variant text-on-surface-variant'
                }`}
              >
                Gato
              </button>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-on-surface" htmlFor="rev-ngo">
              ONG Parceira
            </label>
            <select
              id="rev-ngo"
              value={ngoName}
              onChange={(e) => setNgoName(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-surface border border-outline-variant text-xs text-on-surface outline-none focus:border-primary"
            >
              <option>ONG Patinhas de Luz</option>
              <option>Instituto Focinhos com Amor</option>
              <option>ONG Patas Amigas</option>
              <option>Abrigo Amor de Bicho</option>
              <option>Rede Adote Esperança</option>
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-xs font-semibold text-on-surface block">Sua avaliação</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="p-1 cursor-pointer"
                aria-label={`${star} estrelas`}
              >
                <span
                  className={`material-symbols-outlined text-2xl ${
                    star <= rating ? 'fill-icon text-amber-500' : 'text-outline-variant'
                  }`}
                >
                  star
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-on-surface" htmlFor="rev-quote">
            Conte como foi a adaptação
          </label>
          <textarea
            id="rev-quote"
            required
            rows={4}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="Compartilhe como o pet chegou e transformou sua rotina..."
            className="w-full p-3.5 rounded-2xl bg-surface border border-outline-variant text-sm text-on-surface outline-none focus:border-primary resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full h-12 rounded-full bg-primary text-on-primary font-bold text-sm hover:bg-primary-container transition-colors cursor-pointer"
        >
          Publicar História
        </button>
      </form>
    </ModalShell>
  );
};

interface EditProfileModalProps {
  user: UserProfile;
  onClose: () => void;
  onSave: (updated: Partial<UserProfile>) => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({ user, onClose, onSave }) => {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [neighborhood, setNeighborhood] = useState(user.neighborhood);
  const [city, setCity] = useState(user.city);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, phone, neighborhood, city });
    onClose();
  };

  return (
    <ModalShell title="Editar Perfil" subtitle="Mantenha seus dados atualizados para as ONGs" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-on-surface" htmlFor="prof-name">
            Nome Completo
          </label>
          <input
            id="prof-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-11 px-3.5 rounded-2xl bg-surface border border-outline-variant text-sm text-on-surface outline-none focus:border-primary"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-on-surface" htmlFor="prof-phone">
            WhatsApp
          </label>
          <input
            id="prof-phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full h-11 px-3.5 rounded-2xl bg-surface border border-outline-variant text-sm text-on-surface outline-none focus:border-primary"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-on-surface" htmlFor="prof-neigh">
              Bairro
            </label>
            <input
              id="prof-neigh"
              required
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="w-full h-11 px-3.5 rounded-2xl bg-surface border border-outline-variant text-sm text-on-surface outline-none focus:border-primary"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-on-surface" htmlFor="prof-city">
              Cidade / UF
            </label>
            <input
              id="prof-city"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full h-11 px-3.5 rounded-2xl bg-surface border border-outline-variant text-sm text-on-surface outline-none focus:border-primary"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full h-12 rounded-full bg-primary text-on-primary font-bold text-sm hover:bg-primary-container transition-colors cursor-pointer"
        >
          Salvar Alterações
        </button>
      </form>
    </ModalShell>
  );
};

interface PreferencesModalProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onClose: () => void;
}

export const PreferencesModal: React.FC<PreferencesModalProps> = ({
  isDark,
  onToggleTheme,
  onClose,
}) => {
  const [notifyNewPets, setNotifyNewPets] = useState(true);
  const [notifyProcess, setNotifyProcess] = useState(true);

  return (
    <ModalShell
      title="Privacidade & Preferências"
      subtitle="Personalize aparência e alertas do Aumigo"
      onClose={onClose}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30">
          <div>
            <p className="text-sm font-bold text-on-surface">Aparência do Aplicativo</p>
            <p className="text-xs text-outline">Alternar entre Modo Claro e Modo Escuro</p>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
            <span>{isDark ? 'Claro' : 'Escuro'}</span>
          </button>
        </div>

        <label className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 cursor-pointer">
          <div>
            <p className="text-sm font-bold text-on-surface">Alertas de novos pets</p>
            <p className="text-xs text-outline">Notificar quando surgirem pets perto de você</p>
          </div>
          <input
            type="checkbox"
            checked={notifyNewPets}
            onChange={(e) => setNotifyNewPets(e.target.checked)}
            className="w-5 h-5 rounded text-primary focus:ring-primary"
          />
        </label>

        <label className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 cursor-pointer">
          <div>
            <p className="text-sm font-bold text-on-surface">Atualizações de processos</p>
            <p className="text-xs text-outline">Avisos sobre respostas das ONGs parceiras</p>
          </div>
          <input
            type="checkbox"
            checked={notifyProcess}
            onChange={(e) => setNotifyProcess(e.target.checked)}
            className="w-5 h-5 rounded text-primary focus:ring-primary"
          />
        </label>

        <button
          type="button"
          onClick={onClose}
          className="w-full h-11 rounded-full bg-surface-container text-on-surface font-semibold text-sm hover:bg-surface-container-high transition-colors cursor-pointer"
        >
          Concluir
        </button>
      </div>
    </ModalShell>
  );
};
