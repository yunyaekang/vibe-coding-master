import { useState, useEffect } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';
import { APPLY_URL } from '../constants/config';
import type { TabId } from '../App';
import { TABS } from '../App';

interface Props {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
}

export default function Header({ activeTab, setActiveTab }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 스크롤 전: 흰 글씨 (파란 히어로 위), 스크롤 후: 진한 글씨 (흰 배경 위)
  const navTextClass = scrolled ? 'text-gray-700' : 'text-white';
  const logoTextClass = scrolled ? 'text-brand-blue-dark' : 'text-white';

  const handleTabClick = (id: TabId) => {
    setActiveTab(id);
    setMenuOpen(false);
    // 탭바 위치로 부드럽게 스크롤
    setTimeout(() => {
      const tabBar = document.getElementById('tab-bar');
      tabBar?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* 로고 */}
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 font-bold transition-colors ${logoTextClass}`}
          >
            <GraduationCap className="w-7 h-7 flex-shrink-0" />
            <span className="text-sm sm:text-base leading-tight text-left">
              글로벌사이버대학교<br className="sm:hidden" />
              <span className="hidden sm:inline"> </span>평생교육원
            </span>
          </button>

          {/* 데스크탑 탭 메뉴 */}
          <nav className="hidden md:flex items-center gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white text-brand-blue shadow'
                    : `${navTextClass} hover:bg-white hover:bg-opacity-20`
                }`}
              >
                {tab.label}
              </button>
            ))}
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="수강신청 페이지로 이동"
              className="ml-2 bg-brand-yellow text-gray-900 font-bold px-4 py-2 rounded-full text-sm hover:bg-brand-yellow-dark transition-colors"
            >
              📞 수강신청
            </a>
          </nav>

          {/* 모바일 햄버거 버튼 */}
          <button
            className={`md:hidden p-2 ${navTextClass}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="메뉴 열기/닫기"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 모바일 드롭다운 메뉴 */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`flex items-center gap-2 text-sm font-semibold py-3 px-3 rounded-xl text-left transition-colors ${
                  activeTab === tab.id
                    ? 'bg-brand-blue-light text-brand-blue'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span>{tab.emoji}</span>
                {tab.label}
              </button>
            ))}
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-yellow text-gray-900 font-bold px-4 py-3 rounded-full text-sm text-center mt-2"
            >
              📞 수강신청
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
