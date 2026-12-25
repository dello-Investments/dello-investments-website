// One exhaustive dictionary per locale. Record<Locale, SiteDict> makes a
// missing translation a compile error, the fix for the copy drift that
// happens when each locale is a hand-edited page tree.
export type Locale = "en" | "es";

export interface SiteDict {
  langName: string;
  nav: {
    about: string;
    howItWorks: string;
    situations: string;
    faq: string;
    contact: string;
    getOffer: string;
    languageLabel: string;
  };
  hero: {
    titleLead: string;
    titleAccent: string;
    titleTail: string;
    // One short line. The phone number in it becomes a tap-to-call link.
    subtitle: string;
    bullets: string[];
    trustLine: string;
    imageAlt: string;
    // Heading and line over the short lead form in the hero.
    formTitle: string;
    formSubtitle: string;
  };
  stats: { value: number; suffix: string; label: string }[];
  certs: {
    label: string;
    items: { img: string; alt: string; name: string }[];
    // License credentials rendered as text chips beside the badge images; no
    // badge graphics exist for these and none are needed.
    licenses: { name: string; number: string }[];
  };
  // The trust section: the seller's worry as a question, then how Dello
  // answers it (open math, licenses, no late price cuts). Keeps the "story"
  // key because the admin's team photo reads story.imageAlt.
  story: {
    label: string;
    title: string;
    intro: string;
    points: { title: string; body: string }[];
    licenseLookup: { label: string; href: string };
    aboutLine: string;
    imageAlt: string;
  };
  process: {
    label: string;
    title: string;
    steps: { title: string; body: string }[];
  };
  situations: {
    label: string;
    title: string;
    items: { title: string; body: string }[];
    // Links to the three category money pages and the situations index.
    // Their anchor text is part of the internal linking plan, keep it.
    moreLabel: string;
    links: { label: string; href: string }[];
  };
  neighborhoods: {
    label: string;
    title: string;
    body: string;
    body2: string;
    areas: string[];
    imageAlt: string;
  };
  faq: {
    label: string;
    title: string;
    items: { q: string; a: string }[];
  };
  cta: {
    title: string;
    body: string;
    call: string;
    form: string;
  };
  contactPage: {
    label: string;
    title: string;
    subtitle: string;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    addressField: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    offerTitle: string;
    offerSubtitle: string;
    errorGeneric: string;
    required: string;
    invalidEmail: string;
    directLabel: string;
    orCall: string;
  };
  step2: {
    inviteTitle: string;
    inviteBody: string;
    inviteYes: string;
    inviteNo: string;
    notThere: string;
    sendLink: string;
    linkSent: string;
    linkFailed: string;
    noThanksBody: string;
    progress: string;
    title: string;
    qType: string;
    types: string[];
    qBedsBaths: string;
    beds: string;
    baths: string;
    qCondition: string;
    conditions: string[];
    qOccupancy: string;
    occupancies: string[];
    qListed: string;
    qWholesaler: string;
    yesNo: string[];
    qBasement: string;
    basements: string[];
    qTimeline: string;
    timelines: string[];
    qBestTime: string;
    bestTimes: string[];
    qNotes: string;
    notesPlaceholder: string;
    photosTitle: string;
    dontClean: string;
    helpfulLabel: string;
    helpful: string;
    phoneFine: string;
    upload: string;
    uploading: string;
    photoCount: string;
    tooMany: string;
    badFile: string;
    uploadFailed: string;
    textLabel: string;
    textBody: string;
    videoCall: string;
    noPhotosOk: string;
    submit: string;
    submitting: string;
    sendFailed: string;
    doneTitle: string;
    doneBody1: string;
    doneBody2: string;
    laterTitle: string;
    laterBody: string;
    laterExpired: string;
    laterDoneTitle: string;
    laterDoneBody: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    contactLabel: string;
    hours: string;
    certsLine: string;
    rights: string;
  };
}
