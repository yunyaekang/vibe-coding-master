import { APPLY_URL, CONTACT } from '../constants/config';

export default function ApplyCTA() {
  return (
    <section className="py-20 px-4 bg-brand-yellow">
      <div className="max-w-3xl mx-auto text-center">
        {/* 메인 카피 */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          6주 후, 당신의 첫 앱이 세상에 공개됩니다.
        </h2>
        <p className="text-lg text-gray-700 mb-8 font-medium">
          얼리버드 마감 6/15(월) — 3인 이상 단체 할인 진행 중
        </p>

        {/* 메인 신청 버튼 */}
        <a
          href={APPLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="글로벌사이버대학교 평생교육원 수강신청 페이지로 이동"
          className="inline-block bg-gradient-to-r from-red-600 to-red-500 text-white font-extrabold text-lg md:text-xl px-10 py-5 rounded-full shadow-xl shadow-red-200 hover:from-red-700 hover:to-red-600 transition-all duration-300 hover:-translate-y-0.5 mb-8"
        >
          🎓 글로벌사이버대학교 평생교육원에서 지금 신청하기 ▶
        </a>

        {/* 문의 카드 */}
        <div className="bg-white rounded-3xl shadow-lg p-6 max-w-md mx-auto">
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-center gap-2">
              <span className="text-xl">📞</span>
              <div className="text-left">
                <p className="text-xs text-gray-400 font-semibold">신청 문의</p>
                <a
                  href={`tel:${CONTACT.registrar.phone.replace(/-/g, '')}`}
                  className="font-bold text-gray-900 hover:text-brand-blue transition-colors"
                >
                  {CONTACT.registrar.name} 평생교육원 ({CONTACT.registrar.phone})
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
