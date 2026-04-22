import { setRequestLocale } from 'next-intl/server';
import { PagePlaceholder } from '@/components/PagePlaceholder';

type Params = Promise<{ locale: string }>;

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PagePlaceholder titleKey="curriculum" path={`/resources/curriculum-templates}`} />;
}
