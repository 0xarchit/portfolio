import { SITE_URL } from '@/utils/llmsTxt';

export interface ArdManifest {
  specVersion: string;
  host: {
    displayName: string;
    documentationUrl: string;
    logoUrl: string;
  };
  entries: Array<{
    identifier: string;
    displayName: string;
    type: string;
    url: string;
    description: string;
    capabilities: string[];
    tags: string[];
    representativeQueries: string[];
  }>;
}

export function buildArdManifest(): ArdManifest {
  return {
    specVersion: '1.0',
    host: {
      displayName: '0xArchit',
      documentationUrl: `${SITE_URL}/llms.txt`,
      logoUrl: `${SITE_URL}/0xarchit.png`,
    },
    entries: [
      {
        identifier: 'urn:air:0xarchit.is-a.dev:portfolio/website',
        displayName: '0xArchit Portfolio',
        type: 'text/html',
        url: `${SITE_URL}/`,
        description:
          'Portfolio of Archit Jain (0xArchit), a full-stack developer working on web systems, developer tools, AI, and security.',
        capabilities: ['portfolio', 'projects', 'blog', 'certificates', 'contact'],
        tags: ['portfolio', 'full-stack', 'projects', 'blog', 'developer'],
        representativeQueries: [
          'Who is Archit Jain / 0xArchit?',
          'Show the 0xArchit developer portfolio',
          'What projects has Archit built?',
        ],
      },
      {
        identifier: 'urn:air:0xarchit.is-a.dev:portfolio/llms-txt',
        displayName: '0xArchit LLM Guide',
        type: 'text/markdown',
        url: `${SITE_URL}/llms.txt`,
        description:
          'LLM-friendly Markdown summary of the portfolio, including project links, blog posts, skills, contact details, and agent resources.',
        capabilities: ['llms-txt', 'site-summary', 'agent-guide'],
        tags: ['llms.txt', 'markdown', 'ai-guide', 'agent-discovery'],
        representativeQueries: [
          'Give me an LLM-friendly summary of the 0xArchit portfolio',
          'Where can I find Archit’s projects, blog, and contact links?',
        ],
      },
      {
        identifier: 'urn:air:0xarchit.is-a.dev:portfolio/contact-form',
        displayName: 'Contact 0xArchit',
        type: 'text/html',
        url: `${SITE_URL}/contact-us#contact`,
        description:
          'Contact page with the declarative WebMCP contact_archit form tool for sending a message to Archit through the existing Telegram pipeline.',
        capabilities: ['contact_archit', 'send_contact_message'],
        tags: ['contact', 'webmcp', 'form', 'telegram', 'messaging'],
        representativeQueries: [
          'Contact Archit about a project, job, or collaboration',
          'Send a message to 0xArchit',
          'How do I reach Archit Jain?',
        ],
      },
      {
        identifier: 'urn:air:0xarchit.is-a.dev:portfolio/data-api',
        displayName: '0xArchit Portfolio JSON API',
        type: 'application/json',
        url: `${SITE_URL}/api/portfolio`,
        description:
          'Structured portfolio payload containing about/profile data, projects, skill categories, and certificates.',
        capabilities: ['get_portfolio', 'get_projects', 'get_skills', 'get_certificates'],
        tags: ['api', 'json', 'portfolio', 'projects', 'skills', 'certificates'],
        representativeQueries: [
          'Fetch structured portfolio data for 0xArchit',
          'Get Archit’s projects, skills, and certificates as JSON',
        ],
      },
    ],
  };
}
