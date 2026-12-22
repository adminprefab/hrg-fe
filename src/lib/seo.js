import { planningGuides } from './planningGuides';
import { adminContact } from './contacts.js';
import { buildCollections } from './collectionData';
export const SITE_URL = 'https://www.hrgprefab.com';
const rows = [
  ['/build-package', 'Prefab Building Materials Packages for Contractors & Developers', 'Source panelized prefab building materials priced to your architectural plans. Review SIP options, specifications, delivery and contractor responsibilities with HRG.'],
  ['/', 'Prefab ADUs, Additions & Building Materials', 'Plan a backyard home, guest house, prefab ADU or addition with HRG Prefab. Compare materials and site costs, explore floor plans and preview your project in 3D.'],
  ['/about', 'About HRG Prefab & The Home Remodel Group', 'HRG Prefab is the prefab division of The Home Remodel Group. Learn about our panelized materials, project coordination and homeowner-hired contractor model.'],
  ['/services', 'Prefab ADU Design, Permits & Materials', 'Explore HRG services for detached ADUs and additions, from feasibility and design to permitting, prefab materials and installation coordination.'],
  ['/projects', 'Prefab ADU & Addition Projects', 'Explore HRG prefab project examples and design ideas for backyard living spaces and additions. Start planning what fits your property.'],
  ['/testimonials', 'Client Testimonials', 'Read client feedback about working with HRG Prefab and explore the next steps for your ADU or addition project.'],
  ['/contact', 'Contact HRG Prefab', `Talk with HRG about your property, prefab ADU plans, materials package or project scope. Call ${adminContact.phone} or send your project details.`],
  ['/see-what-fits', 'Check Your Property for a Prefab ADU', 'Share your property and project goals with HRG Prefab to review fit, site requirements and the next steps toward a project budget.'],
  ['/adu-models', '500 & 800 Sq Ft ADU Floor Plans', 'Compare HRG 500 and 800 square foot ADU plans, layouts and options. Review one- and two-bedroom starting points for your property.'],
  ['/compare-500-800', 'Compare 500 vs 800 Sq Ft ADU Plans', 'Compare the space, bedrooms and layout of HRG 500 and 800 square foot ADUs, then review your lot and budget with our team.'],
  ['/how-it-works', 'How a Prefab ADU Project Works', 'Understand the HRG prefab process, from property review and design through approvals, manufacturing, delivery and coordinated on-site assembly.'],
  ['/financing', 'Explore ADU & Addition Financing', 'Explore financing options for your ADU or home addition and connect with lending partners. Eligibility, approval and terms are determined by the lender.'],
  ['/collection', 'Prefab Homes, Cabins & Outdoor Kitchens', 'Explore HRG prefab floor plans, Apple Cabins, expandable containers and outdoor kitchens. Compare layouts and plan your project scope.'],
  ['/best-sellers', 'Popular Prefab ADU Floor Plans', 'Explore popular HRG prefab plans, compare sizes and layouts, and review materials pricing and project requirements.'],
  ['/finishes', 'Prefab Home Finish Selections', 'Explore HRG interior and exterior finishes, compare options and build a selection package for your prefab home or ADU.'],
  ['/pools', 'Prefab Pool Collection & Backyard Designs', 'Explore HRG pool models, dimensions, equipment and backyard design options. Request a quote for your selected pool and property.'],
  ['/why-hrg', 'Why Choose HRG Prefab', 'Learn about the HRG approach to prefab building materials, project planning and coordination for ADUs, additions and homes.'],
  ['/references', 'HRG Project References & Our Work', 'Explore prefab ADUs and backyard studios. HRG coordinates design, approvals, materials and delivery; owners hire licensed contractors for construction.'],
  ['/project-builder', 'Prefab Home, Addition & ADU Cost Calculator', 'Get a starting prefab budget by size and scope without sharing your email. Compare materials and delivery, permit coordination and contractor work separately.'],
  ['/faq', 'Prefab ADU Costs, Permits & Project FAQs', 'Get clear answers about prefab ADU materials pricing, permits, contractors, project timelines, financing and what fits on your property.'],
  ['/materials-warranty', 'Limited Materials Warranty', 'Read HRG Prefab’s materials warranty for delivery errors, factory defects and installation workmanship. Download the one-page warranty or find out how to make a claim.'],
  ['/privacy-policy', 'Privacy Policy', 'Read the HRG Prefab privacy policy and how information submitted through our website is handled.'],
  ['/terms-conditions', 'Terms & Conditions', 'Read the terms and conditions for using the HRG Prefab website and its project planning tools.'],
];
export const seoPages = Object.fromEntries(rows.map(([path, title, description]) => [path, { title: `${title} | HRG Prefab`, description }]));
seoPages['/guides'] = { title: 'Prefab ADU Planning Guides | HRG Prefab', description: 'Understand prefab ADU budgets, compare materials-only and coordinated scopes, and prepare for a property review with HRG Prefab.' };
for (const guide of planningGuides) seoPages[`/guides/${guide.slug}`] = { title: `${guide.title} | HRG Prefab`, description: guide.description };
for (const collection of Object.values(buildCollections)) {
  const path = `/collection/${collection.slug}`;
  seoPages[path] = { title: `${collection.name} Collection | HRG Prefab`, description: `${collection.tagline} Explore models, specifications and options with HRG Prefab.` };
  for (const model of collection.models) {
    const modelPath = `${path}/${model.slug}`;
    seoPages[modelPath] = {
      title: `${model.id ? model.id + ' ' : ''}${model.name} | HRG Prefab`,
      description: `Explore the ${model.name}${model.sf ? `, a ${model.sf.toLocaleString('en-US')} sq ft floor plan` : ''} in HRG's ${collection.name} collection. View specifications and discuss property fit and project scope.`,
      image: model.photo || model.img,
    };
    if (collection.buildable) seoPages[`${modelPath}/build`] = { title: `Configure ${model.id} Finishes | HRG Prefab`, description: `Choose finishes and options for the ${model.name} and review your planning estimate.`, canonicalPath: modelPath, noindex: true };
  }
}

export function pageSeo(pathname) {
  const path = pathname.replace(/\/$/, '') || '/';
  const page = seoPages[path];
  return { ...(page || { title: 'Page Not Found | HRG Prefab', description: 'Find prefab ADU plans, materials and project information at HRG Prefab.', noindex: true }), path, url: SITE_URL + (page?.canonicalPath || path), image: page?.image || `${SITE_URL}/assets/hero.webp` };
}
export function structuredData(page) {
  const organization = { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'HRG Prefab', parentOrganization: { '@id': 'https://thehomeremodelgroup.com/#organization', '@type': 'Organization', name: 'The Home Remodel Group', url: 'https://thehomeremodelgroup.com/' }, url: `${SITE_URL}/`, logo: `${SITE_URL}/assets/hrg-wordmark.svg`, telephone: adminContact.tel, email: 'sales@hrgprefab.com' };
  const graph = [organization, { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'HRG Prefab', url: `${SITE_URL}/`, publisher: { '@id': organization['@id'] } }, { '@type': 'WebPage', '@id': `${page.url}#webpage`, url: page.url, name: page.title, description: page.description, isPartOf: { '@id': `${SITE_URL}/#website` } }];
  if (page.path !== '/' && !page.noindex) graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: page.title.replace(' | HRG Prefab', ''), item: page.url }] });
  if (page.path === '/build-package') graph.push({ '@type': 'Service', name: 'HRG Build Package', serviceType: 'Plan-based prefab building materials procurement', provider: { '@id': organization['@id'] }, url: page.url, description: page.description });
  const guide = planningGuides.find(g => page.path === `/guides/${g.slug}`);
  if (guide) graph.push({ '@type': 'Article', headline: guide.title, description: guide.description, mainEntityOfPage: { '@id': `${page.url}#webpage` }, author: { '@id': organization['@id'] }, publisher: { '@id': organization['@id'] }, datePublished: guide.datePublished || '2026-11-13', dateModified: guide.dateModified || '2026-11-13' });
  if (guide?.video) graph.push({ '@type': 'VideoObject', name: guide.video.label, description: guide.description, thumbnailUrl: SITE_URL + guide.video.poster, contentUrl: SITE_URL + guide.video.src, uploadDate: guide.datePublished, duration: guide.video.duration, publisher: { '@id': organization['@id'] } });
  return { '@context': 'https://schema.org', '@graph': graph };
}
export const robotsFor = page => page.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large';
