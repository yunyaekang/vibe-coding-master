import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { APPLY_URL, CONTACT } from '../constants/config';

// 항목별 파스텔 테마
const faqColors = [
  { q: 'text-sky-600',     qBg: 'bg-sky-50',     border: 'border-sky-200',     aBg: 'bg-sky-50/60'     },
  { q: 'text-violet-600',  qBg: 'bg-violet-50',  border: 'border-violet-200',  aBg: 'bg-violet-50/60'  },
  { q: 'text-amber-600',   qBg: 'bg-amber-50',   border: 'border-amber-200',   aBg: 'bg-amber-50/60'   },
  { q: 'text-emerald-600', qBg: 'bg-emerald-50', border: 'border-emerald-200', aBg: 'bg-emerald-50/60' },
  { q: 'text-teal-600',    qBg: 'bg-teal-50',    border: 'border-teal-200',    aBg: 'bg-teal-50/60'    },
  { q: 'text-orange-600',  qBg: 'bg-orange-50',  border: 'border-orange-200',  aBg: 'bg-orange-50/60'  },
  { q: 'text-indigo-600',  qBg: 'bg-indigo-50',  border: 'border-indigo-200',  aBg: 'bg-indigo-50/60'  },
];

const faqs = [
  {
    q: '컴퓨터 초보인데 따라갈 수 있을까요?',
    a: "네, 본 강의 시작 전 '쌩초보 기초 셋팅 특강'을 별도 운영하여 컴퓨터 사용이 처음이신 분도 무리 없이 따라오실 수 있게 지원합니다.",
  },
  {
    q: '수업을 놓치면 어떻게 하나요?',
    a: "모든 회차는 복습 영상으로 제공되며, 별도의 '셋팅 클리닉 & 따라잡기 세션'을 통해 따라잡기 지원이 이루어집니다.",
  },
  {
    q: '어떤 앱을 만들게 되나요?',
    a: '할 일 관리·일정 관리·메모 앱 등 본인이 원하는 주제 1개를 선택하여 6주에 걸쳐 직접 기획·설계·구현·배포까지 완성합니다.',
  },
  {
    q: '결과물은 어디에 활용할 수 있나요?',
    a: 'Netlify를 통해 웹에 배포되어 실제 URL을 가진 포트폴리오가 됩니다. 1인 창업, 이직, 사이드 프로젝트 등에 즉시 활용 가능합니다.',
  },
  {
    q: '수료증은 어떻게 발급되나요?',
    a: '출석 60% 이상 + 최종 과제 60점 이상 충족 시 글로벌사이버대학교 총장 및 평생교육원장 명의의 공식 수료증이 발급됩니다.',
  },
  {
    q: '환불 규정은 어떻게 되나요?',
    a: '강의 시작 전: 100% 환불 / 1차시 이수 후: 잔여 회차에 따라 차등 환불됩니다.',
  },
  {
    q: '수강 신청은 어디서 어떻게 하나요?',
    a: `글로벌사이버대학교 평생교육원 홈페이지에서 직접 신청하실 수 있습니다. 신청 페이지는 우측 상단 '수강신청' 버튼을 누르면 새 창으로 열립니다. 신청 관련 문의는 평생교육원 ${CONTACT.registrar.name}(${CONTACT.registrar.phone})으로 연락 주시면 됩니다.`,
    link: APPLY_URL,
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const toggle = (idx: number) => setOpenIdx(openIdx === idx ? null : idx);

  return (
    <section id="faq" className="py-20 px-4 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-3">
          자주 묻는 질문
        </h2>
        <p className="text-center text-gray-500 mb-12">궁금한 점을 빠르게 해결해 드립니다</p>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const c = faqColors[idx % faqColors.length];
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl shadow-sm overflow-hidden border ${c.border} transition-all duration-200`}
              >
                {/* Q 버튼 */}
                <button
                  onClick={() => toggle(idx)}
                  className={`w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-gray-900 ${c.qBg} hover:brightness-95 transition-all`}
                  aria-expanded={isOpen}
                >
                  <span className="flex gap-3 items-start">
                    <span className={`font-extrabold flex-shrink-0 ${c.q}`}>Q.</span>
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 ml-2 transition-transform duration-300 ${c.q} ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* A 내용 */}
                {isOpen && (
                  <div className={`px-6 pb-5 text-gray-700 text-sm leading-relaxed ${c.aBg} border-t ${c.border}`}>
                    <p className="pt-4 flex gap-3">
                      <span className={`font-extrabold flex-shrink-0 ${c.q}`}>A.</span>
                      {faq.a}
                    </p>
                    {faq.link && (
                      <a
                        href={faq.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-block mt-3 font-semibold hover:underline ${c.q}`}
                      >
                        → 수강신청 페이지 바로가기
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
