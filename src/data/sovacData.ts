export const WHATSAPP_NUMBER_INTL = '393887729140';
export const PHONE_DISPLAY = '388 772 9140';
export const PHONE_HREF = 'tel:+393887729140';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER_INTL}`;
export const WHATSAPP_LIBRETTO_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
  'Buongiorno SOVAC+, vorrei verificare disponibilità e prezzo di un ricambio. Allego la foto del libretto.'
)}`;
export const WHATSAPP_OFFICINA_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
  'Buongiorno SOVAC+, siamo un’officina e vorremmo informazioni su sconti riservati, listini e consegne in zona.'
)}`;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Ricambi', href: '#ricambi' },
  { label: 'Officine', href: '#officine' },
  { label: 'Galleria', href: '#galleria' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Dove siamo', href: '#dove-siamo' },
  { label: 'Contatti', href: '#contatti' },
];

export interface TrustStat {
  value: string;
  label: string;
}

export const TRUST_STATS: TrustStat[] = [
  { value: "Anni '70", label: 'Il nome SOVAC sul territorio' },
  { value: 'Dal 2008', label: 'Gestione attuale consolidata' },
  { value: '2 Piani', label: 'Magazzino ricambi strutturato' },
  { value: '~3 al giorno', label: 'Consegne alle officine' },
  { value: '1 giorno lav.', label: 'Reperimento ricambi su ordine' },
];

export interface CategoryItem {
  id: string;
  title: string;
  subtitle: string;
  details: string;
  brands: string[];
  iconName:
    | 'filter'
    | 'disc'
    | 'battery'
    | 'droplet'
    | 'cog'
    | 'wind'
    | 'lightbulb'
    | 'wipe'
    | 'truck'
    | 'sparkles';
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'filtri',
    title: 'Filtri',
    subtitle: 'Olio, aria, abitacolo e carburante',
    details: 'Tagliandi completi per motori benzina, diesel, GPL e ibridi.',
    brands: ['MANN-FILTER', 'WIX', 'Bosch'],
    iconName: 'filter',
  },
  {
    id: 'freni',
    title: 'Freni',
    subtitle: 'Dischi, pastiglie, ganasce e tubazioni',
    details: 'Impianti frenanti completi per guida urbana e carico commerciale.',
    brands: ['Brembo', 'Bosch', 'Valeo'],
    iconName: 'disc',
  },
  {
    id: 'batterie',
    title: 'Batterie',
    subtitle: 'Avviamento standard, EFB e AGM Start&Stop',
    details: 'Ampia gamma pronta a magazzino per auto e furgoni.',
    brands: ['EXIDE', 'Bosch'],
    iconName: 'battery',
  },
  {
    id: 'oli-additivi',
    title: 'Oli e additivi',
    subtitle: 'Lubrificanti motore, cambio e fluidi tecnici',
    details: 'Specifiche costruttore aggiornate, antigelo e additivi.',
    brands: ['Castrol', 'febi bilstein'],
    iconName: 'droplet',
  },
  {
    id: 'distribuzione',
    title: 'Distribuzione',
    subtitle: 'Kit cinghie, catene, tendicinghia e pompe acqua',
    details: 'Componenti di precisione per interventi programmati in officina.',
    brands: ['INA', 'SKF', 'Continental', 'LuK'],
    iconName: 'cog',
  },
  {
    id: 'climatizzazione',
    title: 'Climatizzazione',
    subtitle: 'Compressori, condensatori, essiccatori e valvole',
    details: 'Ricambi A/C verificati su telaio per tenuta ed efficienza.',
    brands: ['Valeo', 'Bosch', 'febi bilstein'],
    iconName: 'wind',
  },
  {
    id: 'lampade-led',
    title: 'Lampade LED',
    subtitle: 'Illuminazione omologata, alogene e segnalazione',
    details: 'Lampade principali, fendinebbia e luci di servizio.',
    brands: ['OSRAM', 'Bosch', 'Valeo'],
    iconName: 'lightbulb',
  },
  {
    id: 'spazzole',
    title: 'Spazzole tergicristallo',
    subtitle: 'Anteriori, posteriori e kit specifici attacco dedicato',
    details: 'Visibilità costante con attacchi esatti per modello.',
    brands: ['Bosch', 'Valeo'],
    iconName: 'wipe',
  },
  {
    id: 'veicoli-commerciali',
    title: 'Veicoli commerciali (Ducato)',
    subtitle: 'Fornitura dedicata Fiat Ducato e furgoni leggeri',
    details: 'Meccanica, freni, filtri e componenti sottoposti a uso intenso.',
    brands: ['SACHS', 'LuK', 'SKF', 'Brembo', 'MANN-FILTER'],
    iconName: 'truck',
  },
  {
    id: 'accessori',
    title: 'Accessori',
    subtitle: 'Coprivolanti, profumi, teli copriauto e pomelli',
    details: 'Soluzioni pratiche per cura, protezione e comfort in abitacolo.',
    brands: ['OSRAM', 'Bosch', 'febi bilstein'],
    iconName: 'sparkles',
  },
];

export const ONLINE_RISKS: string[] = [
  'Codice errato per varianti di telaio, mese di produzione o allestimento',
  'Giorni di attesa tra spedizioni bloccate, corrieri e consegne posticipate',
  'Resi complessi a carico del cliente, rimborsi lenti e auto ferma in attesa',
  'Nessun ricambista reale che verifichi la compatibilità prima dell’acquisto',
];

export const SOVAC_ADVANTAGES: string[] = [
  'Identificazione esatta dal libretto di circolazione prima ancora di muoverti da casa',
  'Ritiro immediato al banco a Brembate (BG) in giornata o consegna diretta in officina',
  'Parcheggio privato da ~10 posti vicino all’ingresso e posti anche di fronte per caricare subito',
  'Consulenza diretta al banco con ricambisti esperti su auto, Fiat Ducato e veicoli commerciali',
];

export const BRANDS: string[] = [
  'MANN-FILTER',
  'Brembo',
  'Bosch',
  'Valeo',
  'SKF',
  'Continental',
  'WIX',
  'SACHS',
  'LuK',
  'INA',
  'febi bilstein',
  'OSRAM',
  'Castrol',
  'EXIDE',
];

export interface GalleryItem {
  id: string;
  kind: 'photo' | 'schematic';
  src?: string;
  schematicType?: 'ducato' | 'accessories';
  alt: string;
  caption: string;
  category: string;
  span?: 'wide' | 'tall' | 'standard';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'magazzino-due-piani',
    kind: 'photo',
    src: '/src/assets/images/warehouse_two_floors_1796984975488.jpg',
    alt: 'Corsia centrale del magazzino ricambi su due piani con operatore visto di spalle',
    caption: 'Magazzino organizzato su due piani per la gestione rapida dei codici ad alta rotazione.',
    category: 'Magazzino',
    span: 'wide',
  },
  {
    id: 'consegna-banco',
    kind: 'photo',
    src: '/src/assets/images/counter_handover_1796984975125.jpg',
    alt: 'Mani al banco durante la consegna di un ricambio imballato e filtro olio',
    caption: 'Verifica dal libretto e consegna diretta al banco senza attese inutili.',
    category: 'Banco ricambi',
    span: 'standard',
  },
  {
    id: 'freni-filtri-distribuzione',
    kind: 'photo',
    src: '/src/assets/images/parts_filters_brakes_1796984973566.jpg',
    alt: 'Dettaglio tecnico di disco freno ventilato, pastiglie, filtro e kit cinghia distribuzione',
    caption: 'Dischi freno, pastiglie, filtrazione e distribuzione selezionati per il primo impianto.',
    category: 'Ricambi',
    span: 'standard',
  },
  {
    id: 'scaffali-batterie-oli',
    kind: 'photo',
    src: '/src/assets/images/shelves_batteries_oils_1796984974265.jpg',
    alt: 'Scaffalature ordinate con batterie avviamento e taniche di olio motore',
    caption: 'Corsie dedicate a batterie avviamento, Start&Stop e lubrificanti certificati.',
    category: 'Scaffalature',
    span: 'standard',
  },
  {
    id: 'furgone-consegne',
    kind: 'photo',
    src: '/src/assets/images/delivery_van_ducato_1796984975915.jpg',
    alt: 'Operatore visto di spalle mentre carica scatole di ricambi sul furgone per le consegne',
    caption: 'Servizio di consegna giornaliero per le officine: circa 3 giri al giorno sul territorio.',
    category: 'Consegne',
    span: 'wide',
  },
  {
    id: 'sede-parcheggio',
    kind: 'photo',
    src: '/src/assets/images/warehouse_parking_exterior_1796984974750.jpg',
    alt: 'Esterno della sede moderna con parcheggio privato antistante',
    caption: 'Nuova sede con parcheggio privato vicino all’ingresso (circa 10 posti) e area antistante.',
    category: 'Sede e parcheggio',
    span: 'standard',
  },
  {
    id: 'veicoli-commerciali-plate',
    kind: 'schematic',
    schematicType: 'ducato',
    alt: 'Schema tecnico ricambi dedicati a Fiat Ducato e veicoli commerciali leggeri',
    caption: 'Fornitura dedicata a Fiat Ducato e veicoli commerciali leggeri per flotte e officine.',
    category: 'Veicoli commerciali',
    span: 'standard',
  },
  {
    id: 'illuminazione-accessori-plate',
    kind: 'schematic',
    schematicType: 'accessories',
    alt: 'Tavola tecnica lampade LED, spazzole tergicristallo e accessori abitacolo',
    caption: 'Lampade LED, spazzole tergicristallo e accessori per abitacolo sempre disponibili.',
    category: 'Accessori',
    span: 'standard',
  },
];

export interface TimelineStep {
  period: string;
  title: string;
  description: string;
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    period: "Anni '60",
    title: 'Le origini nel settore',
    description: 'Nascono le prime attività legate alla fornitura di ricambi meccanici sul territorio.',
  },
  {
    period: "Anni '70",
    title: 'Nasce il nome SOVAC',
    description: 'Il marchio si consolida come punto di riferimento per meccanici e automobilisti.',
  },
  {
    period: '2008',
    title: 'La gestione attuale',
    description: 'Nuova spinta organizzativa, ampliamento dei cataloghi aftermarket e focus sulle officine.',
  },
  {
    period: 'Oggi',
    title: 'Nuova sede e 2 piani di stock',
    description: 'Magazzino moderno su due livelli con parcheggio dedicato per ritiri rapidi in sede.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Cosa succede se un ricambio non è subito disponibile a magazzino?',
    answer:
      'Grazie alla nostra rete di distribuzione diretta, reperiamo la quasi totalità dei ricambi non presenti a scaffale entro 1 giorno lavorativo, avvisandoti non appena il pezzo arriva al banco o inserendolo nel giro di consegna.',
  },
  {
    question: 'Come devo inviare la foto del libretto su WhatsApp?',
    answer:
      'Scatta una foto nitida e ben illuminata della facciata del libretto di circolazione dove sono visibili targa, numero di telaio (E) e codice motore (P.5), quindi inviala su WhatsApp al 388 772 9140 indicando di quale ricambio hai bisogno.',
  },
  {
    question: 'Effettuate consegne giornaliere per le autofficine e avete sconti dedicati?',
    answer:
      'Sì. Le autofficine possono accedere a sconti particolari e condizioni commerciali riservate, con circa 3 giri di consegna al giorno tra Brembate (BG), provincia di Milano e provincia di Monza e Brianza.',
  },
  {
    question: 'Che differenza c’è tra ricambi aftermarket di primo impianto e originali?',
    answer:
      'Circa il 90% dei nostri ricambi è aftermarket di qualità equivalente al primo impianto (prodotti dagli stessi costruttori che forniscono le case auto), garantendo identiche prestazioni a un prezzo più conveniente. Gestiamo i ricambi originali solo nei rari casi in cui non esista alternativa equivalente.',
  },
  {
    question: 'Trattate ricambi per Fiat Ducato e veicoli commerciali leggeri?',
    answer:
      'Sì. Abbiamo una forte disponibilità dedicata ai veicoli commerciali leggeri e in particolare a Fiat Ducato: freni, filtri, frizioni, distribuzione, batterie e componentistica sottoposta a lavoro intenso.',
  },
  {
    question: 'Effettuate anche il montaggio dei ricambi o riparazioni?',
    answer:
      'No. SOVAC+ s.r.l. si occupa esclusivamente della vendita di ricambi e accessori per auto e veicoli commerciali leggeri. Se sei un privato e cerchi un installatore, lavoriamo ogni giorno con le officine del territorio.',
  },
];
