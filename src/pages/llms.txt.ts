import type { APIContext } from 'astro';
import { profile, href, homeSections, pageIntros } from '../config';
import { projects } from '../data/projects';
import { research } from '../data/research';
import { publishedWriting } from '../data/writing';

const ensurePeriod = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`);

export async function GET({ site }: APIContext) {
  const url = (path: string) => new URL(href(path), site).href;
  const posts = await publishedWriting();
  const writingSection = posts.length
    ? `\n## Writing\n\n${posts.map(post => `- [${post.data.title}](${url(`writing/${post.id}/`)}): ${post.data.description}`).join('\n')}\n`
    : '';

  const text = `# ${profile.name}

> ${profile.description}

## About

Software engineer particularly interested in Human-Computer Interaction (HCI) — how people use computers and how to design software around them — and Human-Agent-Computer Interaction (HACI), designing for the three relationships when AI agents are in the loop: human and computer, human and agent, and agent and computer.

Main side project is [Agentic Project Management (APM)](${projects[0].url}), an open-source framework for AI-assisted software engineering where multiple AI agents work together as a team in a spec-driven workflow, designed to preserve the user’s agency and authority over the software being built. Started during undergraduate studies, it became the subject of a BSc thesis presenting a reproducible methodology for evaluating frameworks of its kind and a case study with twelve developers.

Currently working with a team on a large-scale effort to replace legacy proprietary business software with a new application suite (sales, B2B ordering, and warehouse management), along with the infrastructure and tooling around it.

## Pages

- [Home](${url('')}): About, introduction, and contact details.
${homeSections.map(section => `- [${section.label}](${url(section.path)}): ${section.label} ${pageIntros[section.id]}`).join('\n')}

## Projects

${projects.map(project => `- [${project.name}](${project.url}): ${ensurePeriod(project.description)}${'website' in project ? ` [Website](${project.website}).` : ''}`).join('\n')}

## Research

- [${research.title}](${research.url}): ${research.description} Read the thesis on the [APM website](${research.website}).
${writingSection}
## Contact

- Email: ${profile.email}
- Discord: ${profile.discord}
- GitHub: ${profile.github}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
