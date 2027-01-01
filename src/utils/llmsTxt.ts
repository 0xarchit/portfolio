import type { AllPortfolioData, BlogPost, Project } from '@/types/api';

export const SITE_URL = 'https://0xarchit.is-a.dev';

const clean = (value?: string | null): string => (value || '').replace(/`/g, '').trim();

const isHttpUrl = (value?: string | null): boolean => /^https?:\/\//i.test(clean(value));

const safeLabel = (value: string): string =>
  value.replace(/\s+/g, ' ').replace(/[[\]]/g, (match) => (match === '[' ? '(' : ')')).trim();

const markdownLink = (label: string, url: string): string =>
  `[${safeLabel(label) || 'Link'}](${url})`;

const absoluteUrl = (path: string): string => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

function projectPrimaryUrl(project: Project): string {
  const { demo, docs, github } = project.links || {};
  if (isHttpUrl(demo) && clean(demo) !== '#') return clean(demo);
  if (isHttpUrl(docs) && clean(docs) !== '#') return clean(docs);
  if (isHttpUrl(github) && clean(github) !== '#') return clean(github);
  return absoluteUrl('/#projects');
}

function appendProject(lines: string[], project: Project): void {
  const primaryUrl = projectPrimaryUrl(project);
  const tech = (project.tech || []).join(', ');

  lines.push(
    `- ${markdownLink(project.title, primaryUrl)} — ${clean(project.desc)}` +
      ` Role: ${clean(project.role) || 'Contributor'}.` +
      (tech ? ` Tech: ${tech}.` : '')
  );

  const links: string[] = [];
  if (isHttpUrl(project.links?.github)) links.push(`GitHub: ${clean(project.links?.github)}`);
  if (isHttpUrl(project.links?.docs) && clean(project.links?.docs) !== '#') {
    links.push(`Docs: ${clean(project.links?.docs)}`);
  }
  if (isHttpUrl(project.links?.demo) && clean(project.links?.demo) !== '#') {
    links.push(`Demo: ${clean(project.links?.demo)}`);
  }
  if (links.length > 0) lines.push(`  - ${links.join(' · ')}`);
}

export function buildLlmsTxt(
  data: AllPortfolioData | null | undefined,
  posts: BlogPost[] = []
): string {
  const about = data?.about;
  const fullName = [clean(about?.firstname), clean(about?.lastname)].filter(Boolean).join(' ');
  const name = fullName || 'Archit Jain';
  const username = clean(about?.username) || '0xarchit';
  const title = clean(about?.title) || 'Full-stack developer';
  const bio =
    clean(about?.bio) ||
    'Full-stack developer focused on accessible, human-centered products, developer tooling, AI systems, and security.';
  const links = about?.links || {};
  const projects = data?.projects || [];
  const skills = data?.skills || [];
  const certificates = data?.certificates;

  const lines: string[] = [];

  lines.push(`# ${name} (${username}) — ${title}`);
  lines.push('');
  lines.push(`> ${bio}`);
  lines.push('');
  lines.push(
    'This is an LLM-friendly Markdown summary of 0xArchit’s portfolio. Prefer the linked pages and JSON endpoints for the latest full content.'
  );
  lines.push('');

  lines.push('## Start here');
  lines.push(`- ${markdownLink('Home', SITE_URL + '/')}: Hero, profile summary, and site navigation.`);
  lines.push(`- ${markdownLink('About', SITE_URL + '/about')}: Background, focus areas, and detailed profile.`);
  lines.push(`- ${markdownLink('Projects', SITE_URL + '/#projects')}: Featured and archived projects.`);
  lines.push(`- ${markdownLink('Blog', SITE_URL + '/blog')}: Technical writing and project notes.`);
  lines.push(`- ${markdownLink('Certificates', SITE_URL + '/#certificates')}: Certifications and credentials.`);
  lines.push(`- ${markdownLink('Contact', SITE_URL + '/contact-us')}: Contact form and social profiles.`);
  if (isHttpUrl(links.resume)) {
    lines.push(`- ${markdownLink('Resume', clean(links.resume))}: Official PDF resume.`);
  }
  lines.push('');

  if (projects.length > 0) {
    lines.push('## Projects');
    for (const project of projects) appendProject(lines, project);
    lines.push('');
  }

  lines.push('## Blog posts');
  if (posts.length > 0) {
    for (const post of posts) {
      const date = post.date ? ` (${post.date})` : '';
      const tags = post.tags?.length ? ` Tags: ${post.tags.join(', ')}.` : '';
      const excerpt = clean(post.excerpt);
      lines.push(
        `- ${markdownLink(post.title, absoluteUrl(`/blog/${post.slug}`))}${date} — ${excerpt}${tags}`
      );
    }
  } else {
    lines.push(`- ${markdownLink('Blog archive', SITE_URL + '/blog')}: Read the latest articles.`);
  }
  lines.push('');

  if (skills.length > 0) {
    lines.push('## Skills');
    for (const category of skills) {
      lines.push(`- **${clean(category.name)}**: ${(category.skills || []).map(clean).join(', ')}`);
    }
    lines.push('');
  }

  if (certificates?.shown?.length) {
    lines.push('## Featured certificates');
    for (const certificate of certificates.shown) {
      lines.push(`- ${clean(certificate)}`);
    }
    lines.push('');
  }

  lines.push('## Contact and profiles');
  lines.push(`- ${markdownLink('Contact form', SITE_URL + '/contact-us')}: Send a message directly.`);
  if (isHttpUrl(links.email) || clean(links.email).startsWith('mailto:')) {
    lines.push(`- ${markdownLink('Email', clean(links.email))}: Direct email.`);
  }
  if (isHttpUrl(links.github)) lines.push(`- ${markdownLink('GitHub', clean(links.github))}: Code and open-source work.`);
  if (isHttpUrl(links.linkedin)) lines.push(`- ${markdownLink('LinkedIn', clean(links.linkedin))}: Professional profile.`);
  if (isHttpUrl(links.twitter)) lines.push(`- ${markdownLink('X / Twitter', clean(links.twitter))}: Updates and posts.`);
  if (isHttpUrl(links.leetcode)) lines.push(`- ${markdownLink('LeetCode', clean(links.leetcode))}: Coding practice.`);
  if (isHttpUrl(links.peerlist)) lines.push(`- ${markdownLink('Peerlist', clean(links.peerlist))}: Professional graph.`);
  lines.push('');

  lines.push('## Agent resources');
  lines.push(`- ${markdownLink('llms.txt', SITE_URL + '/llms.txt')}: This Markdown guide.`);
  lines.push(`- ${markdownLink('ARD catalog', SITE_URL + '/.well-known/ard.json')}: Agentic Resource Discovery manifest.`);
  lines.push(`- ${markdownLink('AI catalog', SITE_URL + '/.well-known/ai-catalog.json')}: Same ARD manifest at the legacy AI catalog path.`);
  lines.push(`- ${markdownLink('Portfolio JSON API', SITE_URL + '/api/portfolio')}: Structured about, projects, skills, and certificate data.`);
  lines.push('');

  return lines.join('\n');
}
