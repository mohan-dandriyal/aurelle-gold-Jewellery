/* ──────────────────────────────────────────────────────────────
 * Centralised types for src/data/template.json
 * Structure: common → categories.Aurelle.{templateComponents, sections}
 * ────────────────────────────────────────────────────────────── */

export interface ButtonLink {
  text: string;
  url: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface SectionIntro {
  subtitle?: string;
  title: string;
  description?: string;
}

/* ───────── common ───────── */

export interface GlobalUI {
  loading: string;
  notFound: string;
  skipToContent: string;
  demoBadge: string;
  themeToggle: ThemeToggleLabels;
}

export interface ThemeToggleLabels {
  toLight: string;
  toDark: string;
}

export interface SiteData {
  name: string;
  shortName: string;
  tagline: string;
  url: string;
  locale: string;
  description: string;
  ogImage: string;
  logo: string;
  logoPng: string;
}

export interface BusinessHour {
  id: string;
  days: string;
  time: string;
}

export interface ContactInfoData {
  notice: string;
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappDefaultText: string;
  email: string;
  address: string[];
  hours: BusinessHour[];
  map: {
    label: string;
    latitude: number;
    longitude: number;
    zoom: number;
  };
  form: {
    submitMethod: "whatsapp" | "email";
    emailSubject: string;
  };
}

export interface BreadcrumbPath {
  label: string;
  url?: string;
}

export type InnerHeroLayout = "split" | "cinematic" | "framed" | "minimal" | "centered";

export interface BreadcrumbData {
  title: string;
  subtitle?: string;
  description?: string;
  paths: BreadcrumbPath[];
  bgImage: string;
  bgAlt: string;
  layout: InnerHeroLayout;
}

export interface FooterLink {
  id: string;
  label: string;
  url: string;
}

export interface SocialLink {
  id: string;
  icon: "instagram" | "facebook" | "pinterest" | "youtube";
  label: string;
  url: string;
}

export interface FooterData {
  description: string;
  quickLinksTitle: string;
  quickLinks: FooterLink[];
  categoriesTitle: string;
  categories: FooterLink[];
  contactTitle: string;
  socialLinks: SocialLink[];
  copyright: string;
  credit: { prefix: string; label: string; url: string };
  legalLinks: { id: string; label: string; url: string }[];
  backToTopLabel: string;
}

/* ───────── header ───────── */

export interface MegaLink {
  id: string;
  label: string;
  url: string;
  description?: string;
  image?: string;
}

export interface NavLink {
  id: string;
  label: string;
  url?: string;
  type: "link" | "dropdown" | "mega";
  subLinks?: MegaLink[];
  featured?: {
    title: string;
    text: string;
    url: string;
    image: string;
    alt: string;
  };
}

export interface HeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLink[];
  enquireButton: ButtonLink;
  search: {
    title: string;
    placeholder: string;
    emptyText: string;
    suggestions: string[];
  };
  mobileMenuLabel: string;
}

/** Slim product record passed to the client-side search. */
export interface SearchItem {
  slug: string;
  name: string;
  typeLabel: string;
  image: string;
  imageAlt: string;
  keywords: string;
}

/* ───────── jewellery ───────── */

export type JewelleryType = "rings" | "earrings" | "necklaces" | "pendants" | "bracelets" | "bangles";

export interface JewelleryItem {
  slug: string;
  name: string;
  type: JewelleryType;
  typeLabel: string;
  subType: string;
  materials: string[];
  collections: string[];
  collectionLabel: string;
  tags: string[];
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  gallery: ImageAsset[];
  materialInfo: { label: string; value: string }[];
  designDetails: string[];
  care: string[];
}

export interface JewelleryDetailsData {
  labels: {
    category: string;
    collection: string;
    material: string;
    design: string;
    care: string;
    enquire: string;
    whatsapp: string;
    zoomHint: string;
    relatedSubtitle: string;
    relatedTitle: string;
    note: string;
  };
  items: JewelleryItem[];
}

/* ───────── sections ───────── */

export interface HeroSlide {
  id: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  button: ButtonLink;
}

export interface HeroSliderData {
  autoplayDelay: number;
  /** Optional second call-to-action shown on every slide (e.g. book a visit). */
  secondaryButton?: ButtonLink;
  slides: HeroSlide[];
}

export interface CategoryCardData {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  image: string;
  alt: string;
}

export interface CategoryGridData extends SectionIntro {
  layout: "six" | "four" | "three";
  items: CategoryCardData[];
}

export interface AboutIntroData extends SectionIntro {
  paragraphs: string[];
  images: { main: ImageAsset; secondary: ImageAsset };
  highlights?: { id: string; title: string; text: string }[];
  button?: ButtonLink;
  badge?: string;
  reverse?: boolean;
}

export interface BentoItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  size: "large" | "tall" | "wide" | "small";
  image: string;
  alt: string;
}

export interface CollectionsBentoData extends SectionIntro {
  items: BentoItem[];
  button?: ButtonLink;
}

export interface ProductSliderData extends SectionIntro {
  items: string[];
  button?: ButtonLink;
}

export interface CinematicBannerData extends SectionIntro {
  image: string;
  alt: string;
  button?: ButtonLink;
  align: "left" | "center" | "right";
  height: "tall" | "medium";
}

export interface EditorialItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  text: string;
  url: string;
}

export interface EditorialFeatureData extends SectionIntro {
  featured: Omit<EditorialItem, "id">;
  items: EditorialItem[];
  button?: ButtonLink;
  reverse?: boolean;
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  image?: string;
  alt?: string;
  points?: string[];
}

export interface ProcessStepsData extends SectionIntro {
  layout: "cards" | "alternating" | "numbered" | "timeline";
  steps: ProcessStep[];
  image?: ImageAsset;
  button?: ButtonLink;
}

export type IconName =
  | "gem"
  | "hammer"
  | "diamond"
  | "eye"
  | "users"
  | "gift"
  | "feather"
  | "crown"
  | "heart"
  | "droplets"
  | "package"
  | "ban"
  | "sparkles"
  | "sun"
  | "layers"
  | "shield";

export interface FeatureItem {
  id: string;
  icon: IconName;
  title: string;
  description: string;
}

export interface FeatureBlocksData extends SectionIntro {
  layout: "grid" | "split" | "list" | "compact";
  items: FeatureItem[];
  image?: ImageAsset;
  tone?: "avoid";
  button?: ButtonLink;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  orientation: "portrait" | "landscape";
}

export interface MasonryGalleryData extends SectionIntro {
  filters?: { id: string; label: string }[];
  images: GalleryImage[];
  button?: ButtonLink;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  jewellery: string;
  text: string;
  image: { src: string; alt: string };
}

export interface TestimonialsData extends SectionIntro {
  notice: string;
  limit?: number;
  button?: { label: string; url: string };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  label: string;
  items: FaqItem[];
}

export interface FaqSectionData extends SectionIntro {
  layout: "split" | "full";
  image?: ImageAsset;
  categories: FaqCategory[];
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  button?: ButtonLink;
}

export interface FormField {
  label: string;
  placeholder: string;
}

export interface ContactFormData {
  title: string;
  fields: {
    name: FormField;
    email: FormField;
    phone: FormField;
    interest: FormField;
    date: FormField;
    message: FormField;
  };
  interests: string[];
  consentText: string;
  submitText: { whatsapp: string; email: string };
  handoffText: { whatsapp: string; email: string };
  errors: {
    name: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
    consent: string;
  };
}

export interface ContactSectionData extends SectionIntro {
  image: ImageAsset;
  layout: "compact" | "full";
  showMap: boolean;
  showHours: boolean;
  defaultInterest?: string;
  form: ContactFormData;
}

export interface PhilosophyData extends SectionIntro {
  layout: "mission" | "quote" | "split";
  quote?: string;
  attribution?: string;
  items?: { id: string; title: string; text: string }[];
  image?: ImageAsset;
}

export interface CTAData extends SectionIntro {
  image?: string;
  imageAlt?: string;
  primaryButton: ButtonLink;
  whatsappText: string;
  whatsappLabel: string;
  layout: "image" | "minimal";
}

export interface TimelineItem {
  id: string;
  label: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}

export interface TimelineData extends SectionIntro {
  items: TimelineItem[];
}

export interface DirectoryItem {
  id: string;
  title: string;
  description: string;
  url: string;
  tags: string[];
  size: "tall" | "wide" | "small";
  image: string;
  alt: string;
}

export interface CollectionDirectoryData extends SectionIntro {
  filters: { id: string; label: string }[];
  items: DirectoryItem[];
}

export interface TypeShowcaseItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  products: string[];
  link?: string;
}

export interface TypeShowcaseData extends SectionIntro {
  layout: "tabs" | "alternating" | "cards" | "stacked";
  items: TypeShowcaseItem[];
}

export interface JewelleryShowcaseData extends SectionIntro {
  items: string[];
  filters?: { id: string; label: string }[];
  searchable?: boolean;
  columns: 3 | 4;
  limit?: number;
  layout?: "grid" | "editorial";
}

export interface InfoGuideItem {
  id: string;
  label: string;
  title: string;
  text: string;
  image?: string;
  alt?: string;
}

export interface InfoGuideData extends SectionIntro {
  layout: "cards" | "table" | "split" | "steps" | "media";
  items: InfoGuideItem[];
  image?: ImageAsset;
  table?: { caption: string; headers: string[]; rows: string[][] };
  note?: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  url?: string;
}

export interface LookbookData extends SectionIntro {
  items: LookbookItem[];
}

export interface NotFoundData {
  code: string;
  title: string;
  description: string;
  primaryButton: ButtonLink;
  secondaryButton: ButtonLink;
}

export interface PolicyContentData {
  description: string;
  sections: { id: string; heading: string; body: string }[];
  contactLink: { label: string; url: string };
}

/** Maps each section key in template.json to the data its variants hold. */
export interface SectionDataMap {
  Header: HeaderData;
  HeroSlider: HeroSliderData;
  CategoryGrid: CategoryGridData;
  AboutIntro: AboutIntroData;
  CollectionsBento: CollectionsBentoData;
  ProductSlider: ProductSliderData;
  CinematicBanner: CinematicBannerData;
  EditorialFeature: EditorialFeatureData;
  ProcessSteps: ProcessStepsData;
  FeatureBlocks: FeatureBlocksData;
  MasonryGallery: MasonryGalleryData;
  Testimonials: TestimonialsData;
  FaqSection: FaqSectionData;
  ContactSection: ContactSectionData;
  PolicyContent: PolicyContentData;
  Philosophy: PhilosophyData;
  CTASection: CTAData;
  Timeline: TimelineData;
  CollectionDirectory: CollectionDirectoryData;
  TypeShowcase: TypeShowcaseData;
  JewelleryShowcase: JewelleryShowcaseData;
  InfoGuide: InfoGuideData;
  Lookbook: LookbookData;
  JewelleryDetails: JewelleryDetailsData;
  NotFoundSection: NotFoundData;
}

export type SectionKey = keyof SectionDataMap;

export type SectionsData = {
  [K in SectionKey]: { variants: Record<string, SectionDataMap[K]> };
};

export interface PageComponentRef {
  key: SectionKey | "Breadcrumb";
  component: string;
}

export interface PageMeta {
  title: string;
  description: string;
  image: string;
}

export interface PageEntry {
  route: string;
  meta: PageMeta;
  components: PageComponentRef[];
}

export interface AurelleTemplateData {
  common: {
    globalUI: GlobalUI;
    site: SiteData;
    contact: ContactInfoData;
    breadcrumbs: Record<string, BreadcrumbData>;
    Footer: FooterData;
    testimonials: TestimonialItem[];
  };
  categories: {
    Aurelle: {
      templateComponents: {
        Aurelle: {
          shared: { Header: string; Footer: string };
          pages: Record<string, PageEntry>;
        };
      };
      sections: SectionsData;
    };
  };
}
