export type Lang = "en" | "fr" | "de" | "ar";

export interface Translations {
  common: {
    resume: string;
    experiences: string;
    workExperience: string;
    present: string;
    active: string;
    emailCopied: string;
    yearAbbr: string;
    monthAbbr: string;
    themeLighter: string;
    themeDarker: string;
    back: string;
  };
  about: {
    letsTalk: string;
    mailSubject: string;
    mailBody: string;
    facts: { basedIn: string; speaks: string; experience: string; currentlyAt: string; certifications: string };
    eyebrow: string;
    name: string;
    tagline: string;
    pills: { location: string; languages: string; experience: string };
    capabilities: Array<{ label: string; desc: string }>;
    expandStack: string;
    marqueeHint: string;
  };
  hero: {
    hi: string;
    line1a: string;
    line1b: string;
    line1c: string;
    words: string[];
    sub: string;
    subLink: string;
    internshipsAt: string;
    studyingAt: string;
    available: string;
    statement1: string;
    statement2: string;
  };
  contact: {
    resumeTile: string;
    projectsTileDesc: string;
    aiTileTitle: string;
    aiTileDesc: string;
    nvidiaTileDesc: string;
    experiencesTile: string;
    educationTitle: string;
    educationDegree: string;
    educationSchool: string;
    openToWork: string;
    availabilityDetails: string;
    eyebrow: string;
    heading: string;
    description: string;
    awardsTitle: string;
    awardsHint: string;
    nvidiaWarning: { title: string; description: string; cta: string };
  };
  timeline: {
    filterByType: string;
    moreBelow: string;
    roleTypes: Record<string, string>;
    companyTypes: Record<string, string>;
  };
  pages: {
    projects: string;
    qa: string;
    viewAll: string;
    qaCountFmt: string;
    chooseLanguage: string;
    home: string;
  };
  projects: {
    available: string;
    noDetails: string;
    types: Record<string, string>;
    repo: { private: string; public: string; privateHint: string; publicHint: string };
  };
  stack: {
    title: string;
    itemsFmt: string;
    toolsAndTech: string;
    levels: { expert: string; highlyAdvanced: string; advanced: string; intermediate: string };
    allLevels: string;
    reset: string;
    showLess: string;
    viewMore: string;
    usedInFmt: string;
    usageTitleFmt: string;
    usageExperiences: string;
    usageProjects: string;
    filterLabel: string;
    categories: {
      web: string;
      backend: string;
      databases: string;
      devops: string;
      ai: string;
      tools: string;
    };
  };
  featured: {
    title: string;
    caseStudy: string;
    allProjects: string;
    website: string;
    euOnlyTitle: string;
    euOnlyDescription: string;
    openSite: string;
    closeNotice: string;
    links: string;
    liveWebsite: string;
    euOnlyBadge: string;
    fullCaseStudy: string;
  };
  search: {
    placeholder: string;
    trigger: string;
    tryLabel: string;
    nothingFound: string;
    resultsFmt: string;
    lastSearchLabel: string;
    suggestionsLabel: string;
    types: { project: string; experience: string; page: string; skill: string };
  };
  project: {
    comeBack: string;
    tocTitle: string;
    tocCountFmt: string;
    tocHint: string;
    techKeywords: string;
    techCountFmt: string;
    overview: string;
    gallery: string;
    photosCountFmt: string;
    morePhotos: string;
    view: string;
    note: string;
    viewer: {
      aboutImage: string;
      hint: string;
      close: string;
      prev: string;
      next: string;
    };
    noScreenshots: string;
    notFound: string;
    notFoundHint: string;
    backToProjects: string;
    role: string;
    roles: Record<ProjectRole, string>;
  };
}

export type ProjectRole = "backendData" | "fullStack" | "fullStackEngineer" | "softwareEngineerIntern" | "softwareDeveloperIntern" | "claimsLead" | "accountsModuleLead";

