import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CourseOverview from './components/CourseOverview';
import Features from './components/Features';
import Curriculum from './components/Curriculum';
import Instructors from './components/Instructors';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import ApplyCTA from './components/ApplyCTA';
import Footer from './components/Footer';
import SelfIntroGenerator from './components/SelfIntroGenerator';

export type TabId = 'overview' | 'curriculum' | 'instructors' | 'pricing' | 'faq' | 'selfintro';

export const TABS: { id: TabId; label: string; emoji: string }[] = [
  { id: 'overview',    label: '강좌소개',  emoji: '📚' },
  { id: 'curriculum',  label: '커리큘럼',  emoji: '📋' },
  { id: 'instructors', label: '교수진',    emoji: '👩‍🏫' },
  { id: 'pricing',     label: '수강료',    emoji: '💰' },
  { id: 'faq',         label: 'FAQ',       emoji: '❓' },
  { id: 'selfintro',   label: '자소서 체험', emoji: '✍️' },
];

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 히어로 배너 */}
      <Hero setActiveTab={setActiveTab} />

      {/* 탭 네비게이션 바 — 헤더 바로 아래 고정 */}
      <div id="tab-bar" className="sticky top-16 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex overflow-x-auto scrollbar-hide">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-6 py-4 text-sm font-bold whitespace-nowrap border-b-[3px] transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'border-brand-blue text-brand-blue'
                    : 'border-transparent text-gray-400 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="text-base">{tab.emoji}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 탭 컨텐츠 — key 변경 시 애니메이션 재실행 */}
      <div key={activeTab} className="animate-tab-enter min-h-[60vh]">
        {activeTab === 'overview' && (
          <>
            <CourseOverview />
            <Features />
          </>
        )}
        {activeTab === 'curriculum'  && <Curriculum />}
        {activeTab === 'instructors' && <Instructors />}
        {activeTab === 'pricing'     && <Pricing />}
        {activeTab === 'faq'         && <FAQ />}
        {activeTab === 'selfintro'   && <SelfIntroGenerator />}
      </div>

      {/* 하단 CTA + 푸터는 항상 표시 */}
      <ApplyCTA />
      <Footer />
    </div>
  );
}

export default App;
