const featureColors = [
  { bg: 'from-sky-50 to-blue-100',      bar: 'bg-sky-400',     emoji_bg: 'bg-sky-100'     },
  { bg: 'from-violet-50 to-purple-100', bar: 'bg-violet-400',  emoji_bg: 'bg-violet-100'  },
  { bg: 'from-amber-50 to-yellow-100',  bar: 'bg-amber-400',   emoji_bg: 'bg-amber-100'   },
  { bg: 'from-emerald-50 to-green-100', bar: 'bg-emerald-400', emoji_bg: 'bg-emerald-100' },
  { bg: 'from-orange-50 to-amber-100',  bar: 'bg-orange-400',  emoji_bg: 'bg-orange-100'  },
  { bg: 'from-teal-50 to-cyan-100',     bar: 'bg-teal-400',    emoji_bg: 'bg-teal-100'    },
];

const features = [
  { emoji: '🛡', title: '제로 베리어(Zero-Barrier) 지원 시스템', desc: "본 강의 시작 전 '쌩초보 기초 셋팅 특강'으로 기기 조작 및 환경 설정 완벽 지원" },
  { emoji: '🔧', title: '셋팅 클리닉 & 따라잡기 세션',         desc: '강의 중간 운영하여 기술 문제로 인한 낙오자 절대 발생 방지' },
  { emoji: '👤', title: '1:1 맞춤 피드백',                     desc: '학습 진도에 맞춘 개별 피드백으로 학습 효과 극대화' },
  { emoji: '🛠', title: '핸즈온(Hands-on) 실습 중심',          desc: 'Google Workspace와 Gemini를 활용한 실제 업무 자동화 흐름 구축' },
  { emoji: '🚀', title: '실제 활용 가능한 앱 제작',             desc: "'쌩초보도 가능한 실전형 AI 코딩 입문, 6주 완성 로드맵'" },
  { emoji: '📜', title: '공신력 있는 인증 + 풍성한 학습 혜택', desc: '공식 수료증 + 복습 영상 + 프롬프트 모음 + 전용 교재 모두 제공' },
];

export default function Features() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-3">
          왜 이 강의여야 할까요?
        </h2>
        <p className="text-center text-gray-500 mb-12">다른 강의와 차별화되는 6가지 이유</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => {
            const c = featureColors[idx];
            return (
              <div
                key={idx}
                className={`bg-gradient-to-br ${c.bg} rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
              >
                <div className={`h-1.5 w-full ${c.bar}`} />
                <div className="p-6">
                  <div className={`${c.emoji_bg} w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-sm`}>
                    {f.emoji}
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-2">{f.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
