import { APPLY_URL } from '../constants/config';
import type { TabId } from '../App';

interface Props {
  setActiveTab: (tab: TabId) => void;
}

export default function Hero({ setActiveTab }: Props) {
  const scrollToTab = (tab: TabId) => {
    setActiveTab(tab);
    setTimeout(() => {
      document.getElementById('tab-bar')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <section className="relative bg-gradient-to-b from-brand-blue-dark to-brand-blue curved-bottom pt-28 pb-28 px-4">
      <div className="max-w-3xl mx-auto text-center text-white">

        {/* 상단 뱃지 */}
        <div className="inline-flex items-center gap-2 bg-white bg-opacity-20 border border-white border-opacity-40 text-white font-bold text-sm px-5 py-2 rounded-full mb-8 backdrop-blur-sm">
          <span>✨</span>
          <span>생성형 AI 활용 & 바이브코딩 2기</span>
        </div>

        {/* 메인 타이틀 — 2줄 구성, 균형 있게 */}
        <h1 className="font-extrabold leading-[1.15] tracking-tight mb-6">
          <span className="block text-3xl md:text-5xl lg:text-6xl mb-2">
            생성형 AI 활용 &amp;
          </span>
          <span className="block text-4xl md:text-6xl lg:text-7xl text-brand-yellow">
            바이브코딩
          </span>
          <span className="block text-2xl md:text-4xl lg:text-5xl mt-3 text-white text-opacity-95">
            마스터 과정 2기 모집!
          </span>
        </h1>

        {/* 서브 카피 */}
        <p className="text-lg md:text-xl text-blue-100 mb-10 font-medium">
          왕초보도 <strong className="text-white">6주</strong>면 나만의 앱을 직접 만든다
        </p>

        {/* 핵심 정보 Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 text-sm">
          <span className="bg-white bg-opacity-15 border border-white border-opacity-25 rounded-full px-4 py-2">
            📅 2026.6.23 ~ 8.4
          </span>
          <span className="bg-white bg-opacity-15 border border-white border-opacity-25 rounded-full px-4 py-2">
            ⏰ 매주 화요일 20:30
          </span>
          <span className="bg-white bg-opacity-15 border border-white border-opacity-25 rounded-full px-4 py-2">
            🎓 온라인 실시간
          </span>
        </div>

        {/* CTA 버튼 2개 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={APPLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="얼리버드 수강신청 페이지로 이동"
            className="bg-brand-yellow text-gray-900 font-extrabold text-lg px-8 py-4 rounded-full hover:bg-brand-yellow-dark transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            얼리버드 신청하기 (385,000원)
          </a>
          <button
            onClick={() => scrollToTab('curriculum')}
            className="border-2 border-white text-white font-bold text-lg px-8 py-4 rounded-full hover:bg-white hover:text-brand-blue transition-all duration-300"
          >
            커리큘럼 보기
          </button>
        </div>

        {/* 얼리버드 마감 안내 */}
        <p className="mt-7 text-blue-200 text-sm">
          ⚡ 얼리버드 마감: 2026.6.15.(월)까지 —
          정가 550,000원 → <strong className="text-brand-yellow">385,000원</strong>
        </p>
      </div>
    </section>
  );
}
