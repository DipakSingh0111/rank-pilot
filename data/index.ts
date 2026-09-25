import rawData from './data.json';

export type SectionProps<T = unknown> = {
  data?: T;
  className?: string;
};

export type TopbarData = typeof rawData.categories.RankPilot.sections.Topbar.variants.RankPilotTopbar1;
export type HeaderData = typeof rawData.categories.RankPilot.sections.Header.variants.RankPilotHeader1;
export type HeroBannerData = typeof rawData.categories.RankPilot.sections.HeroBanner.variants.RankPilotHeroBanner1;
export type AboutUsData = typeof rawData.categories.RankPilot.sections.AboutUs.variants.RankPilotAboutUs1;
export type ServicesData = typeof rawData.categories.RankPilot.sections.Services.variants.RankPilotServices1;
export type FooterData = typeof rawData.categories.RankPilot.sections.Footer.variants.RankPilotFooter1;
export type HowItWorksData = typeof rawData.categories.RankPilot.sections.HowItWorks.variants.RankPilotHowItWorks1;
export type OurImpactData = typeof rawData.categories.RankPilot.sections.OurImpact.variants.RankPilotOurImpact1;
export type WhyChooseUsData = typeof rawData.categories.RankPilot.sections.WhyChooseUs.variants.RankPilotWhyChooseUs1;
export type TestimonialsData = typeof rawData.categories.RankPilot.sections.Testimonials.variants.RankPilotTestimonials1;
export type CtaBannerData = typeof rawData.categories.RankPilot.sections.CtaBanner.variants.RankPilotCtaBanner1;
export type BlogNewsData = typeof rawData.categories.RankPilot.sections.BlogNews.variants.RankPilotBlogNews1;
export type VisionMissionData = typeof rawData.categories.RankPilot.sections.VisionMission.variants.RankPilotVisionMission1;
export type ServicesPageData = typeof rawData.categories.RankPilot.sections.ServicesPage.variants.RankPilotServicesPage1;
export type ServiceDetailsData = typeof rawData.categories.RankPilot.sections.ServiceDetails.variants.RankPilotServiceDetails1;
export type PricingPageData = typeof rawData.categories.RankPilot.sections.PricingPage.variants.RankPilotPricingPage1;
export type TestimonialsPageData = typeof rawData.categories.RankPilot.sections.TestimonialsPage.variants.RankPilotTestimonialsPage1;
export type ProjectsPageData = typeof rawData.categories.RankPilot.sections.ProjectsPage.variants.RankPilotProjectsPage1;
export type ContactPageData = typeof rawData.categories.RankPilot.sections.ContactPage.variants.RankPilotContactPage1;
export type FaqPageData = typeof rawData.categories.RankPilot.sections.FaqPage.variants.RankPilotFaqPage1;
export type GetQuotePageData = typeof rawData.categories.RankPilot.sections.GetQuotePage.variants.RankPilotGetQuotePage1;
export type TermsPageData = typeof rawData.categories.RankPilot.sections.TermsPage.variants.RankPilotTermsPage1;
export type PrivacyPolicyPageData = typeof rawData.categories.RankPilot.sections.PrivacyPolicyPage.variants.RankPilotPrivacyPolicyPage1;
export type CookiePolicyPageData = typeof rawData.categories.RankPilot.sections.CookiePolicyPage.variants.RankPilotCookiePolicyPage1;
export type DisclaimerPageData = typeof rawData.categories.RankPilot.sections.DisclaimerPage.variants.RankPilotDisclaimerPage1;
export type SitemapPageData = typeof rawData.categories.RankPilot.sections.SitemapPage.variants.RankPilotSitemapPage1;
export type TeamPageData = typeof rawData.categories.RankPilot.sections.TeamPage.variants.RankPilotTeamPage1;
export type BlogDetailsData = typeof rawData.categories.RankPilot.sections.BlogDetails.variants.RankPilotBlogDetails1;
export type CaseStudiesPageData = typeof rawData.categories.RankPilot.sections.CaseStudiesPage.variants.RankPilotCaseStudiesPage1;
export type IndustriesPageData = typeof rawData.categories.RankPilot.sections.IndustriesPage.variants.RankPilotIndustriesPage1;
export type ClientsPageData = typeof rawData.categories.RankPilot.sections.ClientsPage.variants.RankPilotClientsPage1;

export const site = {
  topbar: rawData.categories.RankPilot.sections.Topbar.variants.RankPilotTopbar1,
  header: rawData.categories.RankPilot.sections.Header.variants.RankPilotHeader1,
  heroBanner: rawData.categories.RankPilot.sections.HeroBanner.variants.RankPilotHeroBanner1,
  aboutUs: rawData.categories.RankPilot.sections.AboutUs.variants.RankPilotAboutUs1,
  services: rawData.categories.RankPilot.sections.Services.variants.RankPilotServices1,
  footer: rawData.categories.RankPilot.sections.Footer.variants.RankPilotFooter1,
  howItWorks: rawData.categories.RankPilot.sections.HowItWorks.variants.RankPilotHowItWorks1,
  ourImpact: rawData.categories.RankPilot.sections.OurImpact.variants.RankPilotOurImpact1,
  whyChooseUs: rawData.categories.RankPilot.sections.WhyChooseUs.variants.RankPilotWhyChooseUs1,
  testimonials: rawData.categories.RankPilot.sections.Testimonials.variants.RankPilotTestimonials1,
  ctaBanner: rawData.categories.RankPilot.sections.CtaBanner.variants.RankPilotCtaBanner1,
  blogNews: rawData.categories.RankPilot.sections.BlogNews.variants.RankPilotBlogNews1,
  visionMission: rawData.categories.RankPilot.sections.VisionMission.variants.RankPilotVisionMission1,
  servicesPage: rawData.categories.RankPilot.sections.ServicesPage.variants.RankPilotServicesPage1,
  serviceDetails: rawData.categories.RankPilot.sections.ServiceDetails.variants.RankPilotServiceDetails1,
  pricingPage: rawData.categories.RankPilot.sections.PricingPage.variants.RankPilotPricingPage1,
  testimonialsPage: rawData.categories.RankPilot.sections.TestimonialsPage.variants.RankPilotTestimonialsPage1,
  projectsPage: rawData.categories.RankPilot.sections.ProjectsPage.variants.RankPilotProjectsPage1,
  contactPage: rawData.categories.RankPilot.sections.ContactPage.variants.RankPilotContactPage1,
  faqPage: rawData.categories.RankPilot.sections.FaqPage.variants.RankPilotFaqPage1,
  getQuotePage: rawData.categories.RankPilot.sections.GetQuotePage.variants.RankPilotGetQuotePage1,
  termsPage: rawData.categories.RankPilot.sections.TermsPage.variants.RankPilotTermsPage1,
  privacyPolicyPage: rawData.categories.RankPilot.sections.PrivacyPolicyPage.variants.RankPilotPrivacyPolicyPage1,
  cookiePolicyPage: rawData.categories.RankPilot.sections.CookiePolicyPage.variants.RankPilotCookiePolicyPage1,
  disclaimerPage: rawData.categories.RankPilot.sections.DisclaimerPage.variants.RankPilotDisclaimerPage1,
  sitemapPage: rawData.categories.RankPilot.sections.SitemapPage.variants.RankPilotSitemapPage1,
  teamPage: rawData.categories.RankPilot.sections.TeamPage.variants.RankPilotTeamPage1,
  blogDetails: rawData.categories.RankPilot.sections.BlogDetails.variants.RankPilotBlogDetails1,
  caseStudiesPage: rawData.categories.RankPilot.sections.CaseStudiesPage.variants.RankPilotCaseStudiesPage1,
  industriesPage: rawData.categories.RankPilot.sections.IndustriesPage.variants.RankPilotIndustriesPage1,
  clientsPage: rawData.categories.RankPilot.sections.ClientsPage.variants.RankPilotClientsPage1,
};

export type Blog = BlogNewsData['blogs'][number];
export type Strategy = Blog['detailedContent']['strategies'][number];
export type Category = BlogDetailsData['categories'][number];
export type RecentPost = BlogDetailsData['recentPosts'][number];
