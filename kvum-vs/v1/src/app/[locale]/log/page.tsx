import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';

const LOG_CONTENT: Record<Locale, { title: string; description: string }> = {
  ko: {
    title: 'KVUM 활동 기록',
    description: 'KVUM이 참여한 행사와 협업, 팀 활동을 이곳에 기록할 예정이에요.',
  },
  en: {
    title: 'KVUM Activity Log',
    description: 'This is where we’ll share the events KVUM has taken part in, our collaborations, and what the team has been up to.',
  },
  ja: {
    title: 'KVUMの活動記録',
    description: 'KVUMが参加したイベントやコラボレーション、チームの活動をここに記録していきます。',
  },
  zh: {
    title: 'KVUM 活动记录',
    description: '我们将在这里记录 KVUM 参与的活动、合作项目和团队动态。',
  },
};

async function getLogContent() {
  const locale = await getLocale();
  return LOG_CONTENT[hasLocale(routing.locales, locale) ? locale : routing.defaultLocale];
}

export async function generateMetadata(): Promise<Metadata> {
  return getLogContent();
}

export default async function Page() {
  const { title, description } = await getLogContent();

  return (
    <main className="log-page">
      <div className="container">
        <section className="log-card" aria-labelledby="log-title">
          <p className="log-card__status" lang="en">COMING SOON</p>
          <h1 className="log-card__title" id="log-title">{title}</h1>
          <p className="log-card__description">{description}</p>
        </section>
      </div>
    </main>
  );
}
