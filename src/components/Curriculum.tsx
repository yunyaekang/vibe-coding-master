import { useState } from 'react';
import { ChevronDown, BookOpen, ClipboardList } from 'lucide-react';

const parts = [
  {
    title: 'Part 1. AI 도구와 친해지기',
    sessions: [
      {
        num: 1,
        date: '6.23 화',
        title: '생성형 AI와 바이브코딩 이해',
        instructor: '서희경',
        goals: [
          '생성형 AI 최신 트렌드 이해',
          'Claude Code와 WSL 환경 이해',
          '바이브코딩 개념과 실전 활용 방법',
          '초보자도 가능한 AI 앱 제작 흐름',
          '실습 환경 세팅 및 기본 사용법',
        ],
        tasks: [
          '나만의 프롬프트 템플릿 작성 (요약·정리·초안 작성용 프롬프트 5개)',
          '업무 보조 문서 만들기 (Docs와 Gmail 활용 자기소개서·회의 메모·안내문 초안)',
        ],
      },
      {
        num: 2,
        date: '6.30 화',
        title: 'Google Workspace 실전 활용',
        instructor: '유경화',
        goals: [
          'Google Sheets·Drive 등에서 Gemini 활용법 익히기',
          '문서 정리·표 작성·회의 메모 자동화 흐름 이해',
          '업무 흐름을 AI로 재구성하는 방법 학습',
        ],
        tasks: [
          '업무 정리 시트 만들기 (Sheets로 일정·체크리스트·자료 정리표 작성)',
          '회의 요약 실습 (Meet 메모 또는 회의 기록을 정리해 요약본 만들기)',
        ],
      },
    ],
  },
  {
    title: 'Part 2. 바이브코딩 & AI 앱 개발',
    sessions: [
      {
        num: 3,
        date: '7.7 화',
        title: '바이브 코딩 셋팅 · Antigravity & Claude Code',
        instructor: '서희경',
        goals: [
          'Antigravity 기본 사용법과 프로젝트 구조 이해',
          'Claude Code 설치 및 터미널 기반 작업 흐름 익히기',
          'Netlify 계정 설정·사이트 생성·파일 업로드 및 웹 배포 실습',
        ],
        tasks: [
          '개발 환경 셋팅 (Antigravity와 Claude Code 설치 후 첫 프로젝트 열기)',
          'Netlify 연결 실습 (저장소 생성 후 첫 파일 커밋 및 업로드)',
          'index.html / css / 이미지 폴더 구조 이해',
        ],
      },
      {
        num: 4,
        date: '7.14 화',
        title: '첫 번째 앱 만들기',
        instructor: '서희경',
        goals: [
          '만들 앱의 주제와 요구사항 정의',
          '화면 구조 설계와 기본 기능 구현 방식 익히기',
          'Antigravity와 Claude Code를 활용한 MVP 제작',
        ],
        tasks: [
          '미니 기획서 작성 (앱 목적·일정·화면 흐름 정리)',
          '첫 앱 구현 (할 일 관리·일정 관리·메모 앱 중 1개를 선택해 기본 기능 만들기)',
        ],
      },
      {
        num: 5,
        date: '7.21 화',
        title: '기능 확장과 수정',
        instructor: '강연례',
        goals: [
          '검색·필터·수정·삭제 기능 추가 방법 익히기',
          '오류 수정과 UI 개선·코드 정리 과정 이해',
          'Antigravity 버전 관리와 Claude Code 수정 이력 관리 익히기',
        ],
        tasks: [
          '기능 추가 실습 (기존 앱에 검색 또는 필터 기능 넣기)',
          'Netlify를 활용한 웹 배포 및 URL 생성 (반복연습)',
        ],
      },
      {
        num: 6,
        date: '8.4 화',
        title: '배포와 발표',
        instructor: '강연례',
        goals: [
          '완성된 앱 배포 및 최종 점검 방법 익히기',
          '사용 설명서와 발표 자료 작성법 이해',
          '최종 결과물 정리와 포트폴리오화 방법 학습',
        ],
        tasks: [
          '앱 배포 실습 (최종 앱을 배포하고 실행 결과 확인)',
          '발표 자료 제작 (앱 소개·주요 기능·학습 후기 포함)',
          '학습자 발표 시간 — 직접 만든 앱을 동료들 앞에서 시연하고, 기획 의도·구현 과정·활용 아이디어를 공유하며 마무리합니다',
        ],
      },
    ],
  },
];

const bonusModules = [
  {
    title: '바이브 코딩 입문 준비 부트캠프',
    contents: [
      '쌩초보 대상 PC 기본 사용',
      '브라우저 사용',
      '계정 로그인',
      '파일 저장/다운로드',
      '압축 해제',
      '스크린샷',
      '줌 입장 및 화면 공유',
      '마이크/카메라 점검 등',
      '기기 사용 전반 준비',
    ],
    tools: 'Windows/Mac 기본 기능, Chrome, Zoom, Google 계정, 파일 탐색기/파인더',
    reason: '본 강의 시작 전 기기 사용 불안을 줄이고, 1~3주차 셋팅과 실습을 따라올 수 있게 함',
    color: { bg: 'from-orange-50 to-amber-50', border: 'border-orange-200', bar: 'bg-orange-400', label: 'text-orange-600', toolBg: 'bg-orange-100', reasonBg: 'bg-amber-50' },
  },
  {
    title: '셋팅 클리닉 & 따라잡기 세션',
    contents: [
      '3강 이후 셋팅을 놓친 수강생 대상 보강수업',
      '재설치 및 로그인 오류 해결',
      '프로젝트 열기',
      '실행 오류 대응',
      '과제 제출 방법 재정비',
    ],
    tools: 'Antigravity, Claude Code, Netlify, VS Code, 터미널, WSL2(Windows)',
    reason: '중간 이탈을 줄이고, 수강생별 환경 차이를 보완해 4~6주차 실습에 합류시키기 위함',
    color: { bg: 'from-teal-50 to-emerald-50', border: 'border-teal-200', bar: 'bg-teal-400', label: 'text-teal-600', toolBg: 'bg-teal-100', reasonBg: 'bg-emerald-50' },
  },
];

export default function Curriculum() {
  // 열린 회차 번호를 저장 (null = 모두 닫힘)
  const [openSession, setOpenSession] = useState<number | null>(null);
  const toggle = (num: number) => setOpenSession(openSession === num ? null : num);

  return (
    <section id="curriculum" className="py-20 px-4 bg-gradient-to-br from-slate-50 via-sky-50 to-violet-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-3">
          6주 완성 커리큘럼
        </h2>
        <p className="text-center text-gray-500 mb-2">기초부터 배포까지, 단계별로 완성합니다</p>
        <p className="text-center text-sm text-gray-400 mb-12">👆 각 차시를 클릭하면 상세 내용이 펼쳐집니다</p>

        {parts.map((part, pIdx) => {
          // 파트 헤더 색상 (파트 배지 + 구분선)
          const partBadge = pIdx === 0 ? 'bg-sky-500' : 'bg-violet-500';
          const partLine  = pIdx === 0 ? 'bg-sky-200' : 'bg-violet-200';

          // 회차별 개별 색상 팔레트
          const sessionColors: Record<number, { num: string; numHover: string; dateBg: string; cardBg: string; border: string; goal: string; goalIcon: string; headerBg: string; headerHover: string }> = {
            1: { num: 'bg-sky-500',     numHover: 'group-hover:bg-sky-600',     dateBg: 'bg-sky-100 text-sky-700',         cardBg: 'from-sky-50 to-blue-50',         border: 'border-sky-200',     goal: 'text-sky-600',     goalIcon: 'text-sky-400',     headerBg: 'bg-gradient-to-r from-sky-50 to-blue-50',         headerHover: 'hover:from-sky-100 hover:to-blue-100'         },
            2: { num: 'bg-cyan-500',    numHover: 'group-hover:bg-cyan-600',    dateBg: 'bg-cyan-100 text-cyan-700',       cardBg: 'from-cyan-50 to-teal-50',        border: 'border-cyan-200',    goal: 'text-cyan-600',    goalIcon: 'text-cyan-400',    headerBg: 'bg-gradient-to-r from-cyan-50 to-teal-50',        headerHover: 'hover:from-cyan-100 hover:to-teal-100'        },
            3: { num: 'bg-violet-500',  numHover: 'group-hover:bg-violet-600',  dateBg: 'bg-violet-100 text-violet-700',   cardBg: 'from-violet-50 to-purple-50',    border: 'border-violet-200',  goal: 'text-violet-600',  goalIcon: 'text-violet-400',  headerBg: 'bg-gradient-to-r from-violet-50 to-purple-50',    headerHover: 'hover:from-violet-100 hover:to-purple-100'    },
            4: { num: 'bg-indigo-500',  numHover: 'group-hover:bg-indigo-600',  dateBg: 'bg-indigo-100 text-indigo-700',   cardBg: 'from-indigo-50 to-blue-50',      border: 'border-indigo-200',  goal: 'text-indigo-600',  goalIcon: 'text-indigo-400',  headerBg: 'bg-gradient-to-r from-indigo-50 to-blue-50',      headerHover: 'hover:from-indigo-100 hover:to-blue-100'      },
            5: { num: 'bg-emerald-500', numHover: 'group-hover:bg-emerald-600', dateBg: 'bg-emerald-100 text-emerald-700', cardBg: 'from-emerald-50 to-green-50',    border: 'border-emerald-200', goal: 'text-emerald-600', goalIcon: 'text-emerald-400', headerBg: 'bg-gradient-to-r from-emerald-50 to-green-50',    headerHover: 'hover:from-emerald-100 hover:to-green-100'    },
            6: { num: 'bg-amber-500',   numHover: 'group-hover:bg-amber-600',   dateBg: 'bg-amber-100 text-amber-700',     cardBg: 'from-amber-50 to-yellow-50',     border: 'border-amber-200',   goal: 'text-amber-600',   goalIcon: 'text-amber-400',   headerBg: 'bg-gradient-to-r from-amber-50 to-yellow-50',     headerHover: 'hover:from-amber-100 hover:to-yellow-100'     },
          };

          return (
            <div key={pIdx} className="mb-10">
              {/* 파트 구분 헤더 */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`h-0.5 flex-1 ${partLine}`} />
                <span className={`${partBadge} text-white font-bold px-4 py-1.5 rounded-full text-sm whitespace-nowrap shadow-sm`}>
                  {part.title}
                </span>
                <div className={`h-0.5 flex-1 ${partLine}`} />
              </div>

              {/* 회차 아코디언 */}
              <div className="space-y-3">
                {part.sessions.map((s) => {
                  const sc = sessionColors[s.num];
                  const isOpen = openSession === s.num;
                  return (
                    <div
                      key={s.num}
                      className={`rounded-2xl shadow-md overflow-hidden border ${sc.border} transition-all duration-200`}
                    >
                      {/* 클릭 가능한 헤더 행 */}
                      <button
                        onClick={() => toggle(s.num)}
                        className={`group w-full flex items-center gap-4 px-5 py-4 text-left ${sc.headerBg} ${sc.headerHover} transition-all duration-200`}
                        aria-expanded={isOpen}
                      >
                        {/* 차시 번호 원형 */}
                        <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${sc.num} ${sc.numHover} text-white flex flex-col items-center justify-center font-extrabold transition-colors`}>
                          <span className="text-[10px] opacity-75 leading-none">차시</span>
                          <span className="text-lg leading-none">{s.num}</span>
                        </div>

                        {/* 제목 영역 */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap gap-1.5 mb-1">
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${sc.dateBg}`}>
                              {s.date}
                            </span>
                            <span className="text-xs bg-amber-100 text-amber-700 font-semibold px-2 py-0.5 rounded-full">
                              교수: {s.instructor}
                            </span>
                          </div>
                          <p className="font-bold text-gray-900 text-sm leading-snug">{s.title}</p>
                        </div>

                        {/* 펼침 아이콘 */}
                        <ChevronDown
                          className={`flex-shrink-0 w-5 h-5 ${sc.goal} transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>

                      {/* 펼쳐지는 상세 내용 */}
                      {isOpen && (
                        <div className={`bg-gradient-to-br ${sc.cardBg} border-t ${sc.border} px-5 py-5`}>
                          <div className="grid sm:grid-cols-2 gap-5">
                            {/* 학습목표 */}
                            <div>
                              <div className={`flex items-center gap-1.5 mb-2`}>
                                <BookOpen className={`w-3.5 h-3.5 ${sc.goal}`} />
                                <p className={`text-xs font-bold uppercase tracking-wider ${sc.goal}`}>학습목표</p>
                              </div>
                              <ul className="space-y-1.5">
                                {s.goals.map((g, i) => (
                                  <li key={i} className="text-xs text-gray-700 flex gap-1.5 break-keep">
                                    <span className={`${sc.goalIcon} flex-shrink-0 font-bold mt-0.5`}>✓</span>
                                    <span className="leading-relaxed">{g}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* 실습과제 */}
                            <div>
                              <div className="flex items-center gap-1.5 mb-2">
                                <ClipboardList className="w-3.5 h-3.5 text-orange-500" />
                                <p className="text-xs font-bold uppercase tracking-wider text-orange-500">실습과제</p>
                              </div>
                              <ul className="space-y-1.5">
                                {s.tasks.map((t, i) => (
                                  <li key={i} className="text-xs text-gray-700 flex gap-1.5 break-keep">
                                    <span className="text-orange-400 flex-shrink-0 font-bold mt-0.5">→</span>
                                    <span className="leading-relaxed">{t}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* 심화/보너스 모듈 */}
        <div className="mt-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-0.5 flex-1 bg-orange-200" />
            <span className="bg-orange-500 text-white font-bold px-4 py-1.5 rounded-full text-sm whitespace-nowrap shadow-sm">
              심화 / 보너스 모듈
            </span>
            <div className="h-0.5 flex-1 bg-orange-200" />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {bonusModules.map((m, idx) => (
              <div
                key={idx}
                className={`bg-gradient-to-br ${m.color.bg} border ${m.color.border} rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300`}
              >
                {/* 상단 컬러 바 */}
                <div className={`h-1.5 w-full ${m.color.bar}`} />
                <div className="p-5 space-y-4">
                  {/* 모듈명 */}
                  <h3 className={`font-extrabold text-sm ${m.color.label}`}>🎁 {m.title}</h3>

                  {/* 핵심 내용 */}
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">핵심 내용</p>
                    <ul className="space-y-1">
                      {m.contents.map((c, i) => (
                        <li key={i} className="text-xs text-gray-700 flex gap-1.5 break-keep">
                          <span className={`${m.color.label} flex-shrink-0 font-bold`}>●</span>
                          <span className="leading-relaxed">{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 사용 도구 */}
                  <div className={`${m.color.toolBg} rounded-xl px-3 py-2`}>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">🛠 사용 도구</p>
                    <p className="text-xs text-gray-700 leading-relaxed break-keep">{m.tools}</p>
                  </div>

                  {/* 실전 적용 이유 */}
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">💡 실전 적용 이유</p>
                    <p className="text-xs text-gray-600 leading-relaxed break-keep">{m.reason}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
