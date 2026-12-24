import Head from 'next/head';
import { NAME, DESIGNATION, HEADLINE } from '../constants/constants';

export default function Seo({ page }) {
  const title = page ? `${page} | ${NAME}` : `${NAME} | ${DESIGNATION}`;
  return (
    <Head>
      <title>{title}</title>
      <meta name='description' content={HEADLINE} />
      <meta name='viewport' content='width=device-width, initial-scale=1' />
      <meta property='og:title' content={title} />
      <meta property='og:description' content={HEADLINE} />
      <meta property='og:type' content='website' />
      <link rel='icon' href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/favicon.ico`} />
    </Head>
  );
}
