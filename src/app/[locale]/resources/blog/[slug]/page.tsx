import { setRequestLocale } from 'next-intl/server';
import { PagePlaceholder } from '@/components/PagePlaceholder';

type Params = Promise<{ locale: string; slug: string }>;

export default async function Page({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  return <PagePlaceholder titleKey="blogPost" path={`/resources/blog/${slug}`} />;
}
