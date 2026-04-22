import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for:
  // - API routes, Next static, public files, favicon, and technical root files
  matcher: ['/((?!api|_next|_vercel|robots.txt|sitemap.xml|llms.txt|.*\\..*).*)'],
};
