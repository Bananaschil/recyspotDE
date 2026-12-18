import { SITE_URL } from '../config.mjs';

// Everything is open. The AI search crawlers are named so nobody "tidies" them away later:
// OAI-SearchBot decides whether ChatGPT search can cite us; Bingbot feeds ChatGPT and Copilot.
const bots = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'DuckAssistBot', 'meta-externalagent'];

export const GET = () =>
  new Response(
    ['User-agent: *', 'Allow: /', '', ...bots.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']), `Sitemap: ${new URL('/sitemap-index.xml', SITE_URL)}`, ''].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
