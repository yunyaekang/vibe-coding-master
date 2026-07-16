import { GraduationCap } from 'lucide-react';
import { APPLY_URL, CONTACT } from '../constants/config';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* 좌측: 기관 정보 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap className="w-6 h-6 text-brand-yellow" />
              <span className="font-bold text-lg">글로벌사이버대학교</span>
            </div>
            <p className="text-gray-400 text-sm">평생교육원</p>
            <p className="text-gray-400 text-sm mt-2">
              생성형 AI 활용 & 바이브코딩<br />마스터 과정 2기
            </p>
          </div>

          {/* 중앙: 문의 정보 */}
          <div>
            <h3 className="font-bold text-brand-yellow mb-3">문의 안내</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-300">
                📞 신청 문의:{' '}
                <a
                  href={`tel:${CONTACT.registrar.phone.replace(/-/g, '')}`}
                  className="text-white hover:text-brand-yellow transition-colors"
                >
                  {CONTACT.registrar.name} {CONTACT.registrar.phone}
                </a>
              </p>
              <p className="text-gray-300">
                📱 강의 문의:{' '}
                <a
                  href={`tel:${CONTACT.instructor.phone.replace(/-/g, '')}`}
                  className="text-white hover:text-brand-yellow transition-colors"
                >
                  {CONTACT.instructor.name} {CONTACT.instructor.phone}
                </a>
              </p>
              <div className="pt-2">
                <a
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="수강신청 페이지로 이동"
                  className="inline-block bg-brand-yellow text-gray-900 font-bold text-xs px-4 py-2 rounded-full hover:bg-brand-yellow-dark transition-colors"
                >
                  수강신청 바로가기 →
                </a>
              </div>
            </div>
          </div>

          {/* 우측: 교수진 */}
          <div>
            <h3 className="font-bold text-brand-yellow mb-3">교수진</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <div>
                <p className="font-semibold text-white">강연례</p>
                <p className="text-xs text-gray-400">AI활용 기업교육전문가 · 특임교수</p>
              </div>
              <div>
                <p className="font-semibold text-white">서희경</p>
                <p className="text-xs text-gray-400">AI 콘텐츠 제작 전문 · 겸임교수</p>
              </div>
              <div>
                <p className="font-semibold text-white">유경화</p>
                <p className="text-xs text-gray-400">디지털AI 교육역량 전문 강사 · 박사과정</p>
              </div>
            </div>
          </div>
        </div>

        {/* 하단 저작권 */}
        <div className="border-t border-gray-700 pt-6 text-center text-xs text-gray-500">
          © 2026 글로벌사이버대학교 평생교육원. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
