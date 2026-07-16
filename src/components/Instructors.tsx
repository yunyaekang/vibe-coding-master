import { instructors } from '../data/instructors';
import InstructorCard from './InstructorCard';
import type { CardTheme } from './InstructorCard';

// 교수진 카드별 파스텔 테마 정의
const themes: CardTheme[] = [
  {
    bg: 'from-indigo-50 to-blue-100',
    topBar: 'bg-indigo-400',
    photoBg: 'bg-indigo-500',
    nameColor: 'text-indigo-700',
    roleColor: 'text-indigo-400',
    bulletColor: 'text-indigo-400',
    badgeBg: 'bg-indigo-100',
    badgeText: 'text-indigo-600',
  },
  {
    bg: 'from-violet-50 to-purple-100',
    topBar: 'bg-violet-400',
    photoBg: 'bg-violet-500',
    nameColor: 'text-violet-700',
    roleColor: 'text-violet-400',
    bulletColor: 'text-violet-400',
    badgeBg: 'bg-violet-100',
    badgeText: 'text-violet-600',
  },
  {
    bg: 'from-emerald-50 to-teal-100',
    topBar: 'bg-teal-400',
    photoBg: 'bg-teal-500',
    nameColor: 'text-teal-700',
    roleColor: 'text-teal-500',
    bulletColor: 'text-teal-400',
    badgeBg: 'bg-teal-100',
    badgeText: 'text-teal-600',
  },
];

export default function Instructors() {
  return (
    <section id="instructors" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-3">
          교수진
        </h2>
        <p className="text-center text-gray-500 mb-3">각 분야 최고의 전문가가 함께합니다</p>
        <div className="mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {instructors.map((instructor, idx) => (
            <InstructorCard
              key={instructor.id}
              instructor={instructor}
              theme={themes[idx % themes.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
