import { CheckCircle, Zap, Users, Clock } from 'lucide-react';
import { APPLY_URL, CONTACT, COURSE } from '../constants/config';

const includes = [
  '실시간 온라인 강의 6회 (총 15시간)',
  '복습 영상 제공',
  '프롬프트 모음집 + 전용 교재',
  '1:1 맞춤 피드백',
  '셋팅 클리닉 & 따라잡기 세션',
  '글로벌사이버대학교 공식 수료증',
];

const includeColors = [
  'text-sky-500',
  'text-violet-500',
  'text-amber-500',
  'text-emerald-500',
  'text-orange-500',
  'text-teal-500',
];

export default function Pricing() {
  const discountRate = Math.round((1 - COURSE.earlyBirdPrice / COURSE.regularPrice) * 100);
  const savedAmount = (COURSE.regularPrice - COURSE.earlyBirdPrice).toLocaleString();

  return (
    <section id="pricing" className="py-20 px-4 bg-gradient-to-br from-red-50 via-orange-50 to-amber-50">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-2">
          수강료 안내
        </h2>
        <p className="text-center text-gray-500 mb-3">지금 신청하면 최대 30% 절약!</p>
        <p className="text-center text-sm font-semibold text-teal-600 bg-teal-50 border border-teal-200 rounded-full px-5 py-2 inline-block w-full mb-10">
          🎓 글로벌사이버대학교 공식 수료증 및 자격증 준비중
        </p>

        {/* 메인 카드 */}
        <div className="rounded-4xl shadow-2xl overflow-hidden border-2 border-red-300">

          {/* 상단 — 강렬한 빨간 배너 */}
          <div className="bg-gradient-to-r from-red-600 to-red-500 px-8 py-5 relative overflow-hidden">
            {/* 배경 장식 원 */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-white bg-opacity-10 rounded-full" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white bg-opacity-10 rounded-full" />
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Zap className="w-7 h-7 text-yellow-300 fill-yellow-300" />
                <div>
                  <p className="text-white font-extrabold text-xl leading-none">얼리버드 특별 할인</p>
                  <p className="text-red-200 text-xs mt-0.5">마감 {COURSE.earlyBirdDeadline}까지만!</p>
                </div>
              </div>
              {/* 할인율 뱃지 */}
              <div className="flex-shrink-0 w-[72px] h-[72px] rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 border-4 border-yellow-200 shadow-xl flex flex-col items-center justify-center gap-0.5 ring-2 ring-yellow-400 ring-offset-1 ring-offset-red-500">
                <span className="text-2xl font-black text-red-700 leading-none tracking-tight">{discountRate}%</span>
                <span className="text-[11px] font-black text-red-600 leading-none tracking-[0.15em]">OFF</span>
              </div>
            </div>
          </div>

          {/* 가격 영역 */}
          <div className="bg-white px-4 sm:px-8 pt-7 pb-6">

            {/* 가격 비교 블록 */}
            <div className="flex items-end justify-center gap-2 sm:gap-4 mb-2">
              <div className="text-center">
                <p className="text-xs text-gray-400 font-semibold mb-0.5">정가</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-300 line-through whitespace-nowrap">
                  {COURSE.regularPrice.toLocaleString()}원
                </p>
              </div>
              <div className="text-red-500 font-black text-2xl sm:text-3xl leading-none pb-1">→</div>
              <div className="text-center">
                <p className="text-xs text-red-500 font-bold mb-0.5">얼리버드가</p>
                <p className="text-3xl sm:text-5xl font-extrabold text-red-600 leading-none whitespace-nowrap">
                  {COURSE.earlyBirdPrice.toLocaleString()}
                  <span className="text-xl sm:text-2xl ml-1">원</span>
                </p>
              </div>
            </div>

            {/* 절약 금액 강조 */}
            <div className="flex justify-center mb-6">
              <span className="bg-red-50 border border-red-200 text-red-600 font-bold text-sm px-4 py-1.5 rounded-full">
                💸 {savedAmount}원 절약!
              </span>
            </div>

            {/* 마감 카운트다운 경고 */}
            <div className="bg-red-600 text-white rounded-2xl px-5 py-3 mb-6 flex items-center gap-3">
              <Clock className="w-5 h-5 text-yellow-300 flex-shrink-0 animate-pulse" />
              <div>
                <p className="font-extrabold text-sm">⚡ 얼리버드 마감 임박!</p>
                <p className="text-red-200 text-xs">{COURSE.earlyBirdDeadline}까지 — 이후 정가 550,000원 적용</p>
              </div>
            </div>

            {/* 단체 할인 */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl px-5 py-3 mb-6 flex items-center gap-3">
              <Users className="w-5 h-5 text-emerald-500 flex-shrink-0" />
              <div>
                <p className="text-sm font-bold text-emerald-700">
                  단체 신청 (3인 이상){' '}
                  <span className="text-emerald-600 text-lg">{COURSE.groupPrice.toLocaleString()}원</span>
                </p>
                <p className="text-xs text-gray-500">단체 신청은 강의 문의 전화로 문의 주세요</p>
              </div>
            </div>

            {/* 구분선 */}
            <div className="border-t border-dashed border-red-100 mb-5" />

            {/* 포함 사항 */}
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">✅ 수강료에 모두 포함</p>
            <ul className="space-y-2.5 mb-7">
              {includes.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <CheckCircle className={`w-4 h-4 flex-shrink-0 ${includeColors[idx]}`} />
                  <span className="text-gray-700 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* 신청 버튼 — 빨간색으로 긴박감 */}
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="글로벌사이버대학교 평생교육원 수강신청 페이지로 이동"
              className="block w-full bg-gradient-to-r from-red-600 to-red-500 text-white font-extrabold text-center py-4 rounded-2xl text-lg hover:from-red-700 hover:to-red-600 transition-all duration-300 shadow-lg shadow-red-200 hover:shadow-xl hover:-translate-y-0.5"
            >
              🎓 지금 바로 얼리버드 신청하기 →
            </a>

            {/* 문의 안내 */}
            <p className="text-center text-gray-400 text-xs mt-4">
              📞 신청 문의:{' '}
              <a
                href={`tel:${CONTACT.registrar.phone.replace(/-/g, '')}`}
                className="font-semibold text-gray-600 hover:text-red-500 transition-colors"
              >
                평생교육원 {CONTACT.registrar.name} ({CONTACT.registrar.phone})
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
