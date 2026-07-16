import { useState } from 'react';

interface IntroSection {
  title: string;
  emoji: string;
  content: string;
}

const growthTemplates = [
  (name: string, job: string) =>
    `저 ${name}은(는) 어릴 때부터 문제를 해결하는 것에 큰 즐거움을 느끼며 자랐습니다. 주변 환경의 변화를 예민하게 받아들이고, 배움을 멈추지 않는 것이 제 삶의 가장 큰 원동력이었습니다. 그 과정에서 자연스럽게 ${job} 분야에 깊은 관심을 갖게 되었고, 이 길이 저의 역량을 가장 잘 발휘할 수 있는 방향이라는 확신을 갖게 되었습니다. 작은 성공 경험들이 쌓여 지금의 저를 만들었으며, 그 과정에서 얻은 도전 정신과 책임감은 앞으로의 성장에도 든든한 기반이 될 것입니다.`,
  (name: string, job: string) =>
    `${name}이라는 이름처럼, 저는 늘 새로운 가능성을 향해 나아가고자 했습니다. 성장 과정에서 크고 작은 도전들을 마주하며 '포기하지 않는 끈기'가 가장 큰 자산임을 깨달았습니다. ${job} 분야의 매력을 처음 알게 된 순간부터, 이 길에서 제 가능성을 증명하겠다는 목표가 생겼습니다. 실패를 두려워하지 않고 배움의 기회로 삼는 자세로, 제가 걸어온 모든 경험이 지금 이 자리에 이르게 해주었습니다.`,
];

const motivationTemplates = [
  (_name: string, job: string) =>
    `${job} 분야는 단순한 직업이 아니라, 사람들의 삶에 직접적인 가치를 더하는 일이라 생각합니다. 귀사의 비전과 성장 방향이 제가 추구하는 방향과 깊이 일치하며, 특히 혁신과 협력을 강조하는 조직 문화에 큰 매력을 느꼈습니다. 제가 쌓아온 경험과 역량을 이 곳에서 발휘한다면, 조직의 목표 달성에 실질적으로 기여할 수 있다고 확신합니다. 단순히 일자리를 원하는 것이 아니라, 함께 성장하고 발전하는 파트너가 되고 싶습니다.`,
  (_name: string, job: string) =>
    `처음 ${job}의 세계에 발을 들인 것은 우연이었지만, 그 이후로 이 분야에 대한 열정은 날이 갈수록 깊어졌습니다. 귀사가 업계에서 이루어온 성과와 앞으로의 방향성을 접하며, 이 팀의 일원이 되고 싶다는 강한 의지가 생겼습니다. 저의 전문성이 팀에 시너지를 만들어내고, 귀사와 함께 의미 있는 성과를 만들어 나가고 싶습니다.`,
];

const strengthTemplates = [
  (_name: string, job: string) =>
    `저의 가장 큰 강점은 '빠른 학습 능력'과 '논리적 사고력'입니다. 새로운 환경과 기술에 빠르게 적응하며, 복잡한 문제도 단계적으로 분석하여 해결책을 찾아내는 것을 즐깁니다. ${job} 분야에서 이 능력은 특히 빛을 발했으며, 팀 내에서 신뢰받는 구성원으로 자리잡을 수 있었습니다.\n\n반면 때로는 지나치게 완벽함을 추구하다 보니 의사결정이 늦어지는 경향이 있습니다. 이를 극복하기 위해 우선순위를 명확히 정하고, 적절한 시점에 실행으로 옮기는 연습을 꾸준히 해오고 있습니다.`,
  (_name: string, job: string) =>
    `저는 '경청'과 '소통 능력'을 가장 큰 장점으로 꼽습니다. 상대방의 의견을 존중하고 다양한 시각을 수용하면서도, 핵심을 명확히 전달하는 능력이 ${job} 업무에서 큰 도움이 되었습니다. 협업 과정에서 갈등을 조율하고 팀 시너지를 끌어내는 역할을 자주 맡아왔습니다.\n\n단점으로는 처음 보는 사람 앞에서 다소 내성적으로 보일 수 있다는 점입니다. 그러나 관계가 깊어질수록 적극적인 소통으로 신뢰를 쌓아가는 스타일이기에, 장기적 관점에서는 강점이 된다고 생각합니다.`,
];

const ambitionTemplates = [
  (name: string, job: string) =>
    `입사 후 첫 1년은 빠르게 조직 문화와 업무 프로세스에 적응하며, 팀에 필요한 역량을 기르는 데 집중하겠습니다. 이후 3년 안에는 ${job}으로서 독립적으로 프로젝트를 이끌 수 있는 전문가로 성장하고 싶습니다. 장기적으로는 조직과 함께 성장하며, 후배들에게 좋은 롤모델이 되고 싶습니다. ${name}이라는 이름이 이 분야에서 신뢰의 상징이 될 수 있도록 최선을 다하겠습니다.`,
  (name: string, job: string) =>
    `저 ${name}은(는) 단순히 주어진 업무를 수행하는 것을 넘어, 조직의 성장에 능동적으로 기여하는 인재가 되겠습니다. ${job} 전문가로서 트렌드를 선도하며, 지속적인 자기계발을 통해 귀사의 경쟁력 강화에 힘을 보태겠습니다. 10년 후에는 이 분야를 대표하는 전문가로서 의미 있는 변화를 만들어내는 것이 저의 궁극적인 목표입니다.`,
];

function generateIntro(name: string, job: string): IntroSection[] {
  const seed = name.length + job.length;
  return [
    {
      title: '성장배경',
      emoji: '🌱',
      content: growthTemplates[seed % growthTemplates.length](name, job),
    },
    {
      title: '지원동기',
      emoji: '💡',
      content: motivationTemplates[(seed + 1) % motivationTemplates.length](name, job),
    },
    {
      title: '성격의 장단점',
      emoji: '⚖️',
      content: strengthTemplates[(seed + 2) % strengthTemplates.length](name, job),
    },
    {
      title: '입사 후 포부',
      emoji: '🚀',
      content: ambitionTemplates[(seed + 3) % ambitionTemplates.length](name, job),
    },
  ];
}

export default function SelfIntroGenerator() {
  const [name, setName] = useState('');
  const [job, setJob] = useState('');
  const [sections, setSections] = useState<IntroSection[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = () => {
    if (!name.trim()) { setError('이름을 입력해 주세요.'); return; }
    if (!job.trim()) { setError('직업(직무)을 입력해 주세요.'); return; }
    setError('');
    setLoading(true);
    setSections(null);
    setTimeout(() => {
      setSections(generateIntro(name.trim(), job.trim()));
      setLoading(false);
    }, 1200);
  };

  const handleCopy = () => {
    if (!sections) return;
    const text = sections
      .map(s => `[${s.title}]\n${s.content}`)
      .join('\n\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleReset = () => {
    setSections(null);
    setName('');
    setJob('');
    setError('');
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-blue-50 to-white min-h-[60vh]">
      <div className="max-w-3xl mx-auto">

        {/* 헤더 */}
        <div className="text-center mb-12">
          <span className="inline-block bg-brand-blue-light text-brand-blue font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            ✨ AI 자소서 체험
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            나만의 자기소개서 만들기
          </h2>
          <p className="text-gray-500 text-base md:text-lg">
            이름과 직업만 입력하면 자소서 기준에 맞게 자기소개를 설계해 드립니다
          </p>
        </div>

        {/* 입력 폼 */}
        {!sections && (
          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 md:p-10">
            <div className="space-y-5 mb-8">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  이름 <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="예) 홍길동"
                  maxLength={20}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition"
                  onKeyDown={e => e.key === 'Enter' && handleGenerate()}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  직업 / 직무 <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={job}
                  onChange={e => setJob(e.target.value)}
                  placeholder="예) 프론트엔드 개발자, 마케터, 디자이너"
                  maxLength={40}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition"
                  onKeyDown={e => e.key === 'Enter' && handleGenerate()}
                />
              </div>
              {error && (
                <p className="text-red-500 text-sm font-medium">{error}</p>
              )}
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-brand-blue text-white font-extrabold text-lg py-4 rounded-xl hover:bg-brand-blue-dark transition-all duration-200 shadow hover:shadow-md disabled:opacity-60"
            >
              {loading ? '자소서 작성 중...' : '자소서 생성하기'}
            </button>
          </div>
        )}

        {/* 로딩 */}
        {loading && (
          <div className="mt-10 flex flex-col items-center gap-4 text-gray-400">
            <div className="w-10 h-10 border-4 border-brand-blue border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-medium">AI가 자소서를 설계하고 있습니다...</p>
          </div>
        )}

        {/* 결과 */}
        {sections && (
          <div className="space-y-5">
            {/* 상단 메타 */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-sm text-gray-400 font-medium">생성 완료</p>
                <h3 className="text-xl font-extrabold text-gray-900">
                  {name} · {job} 자기소개서
                </h3>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 bg-brand-blue-light text-brand-blue font-bold text-sm px-4 py-2 rounded-xl hover:bg-blue-200 transition"
                >
                  {copied ? '✅ 복사됨' : '📋 전체 복사'}
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 border border-gray-200 text-gray-500 font-bold text-sm px-4 py-2 rounded-xl hover:bg-gray-50 transition"
                >
                  🔄 다시 작성
                </button>
              </div>
            </div>

            {sections.map((section) => (
              <div
                key={section.title}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">{section.emoji}</span>
                  <h4 className="text-lg font-extrabold text-gray-900">{section.title}</h4>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line text-[15px]">
                  {section.content}
                </p>
              </div>
            ))}

            <p className="text-center text-xs text-gray-400 pt-2">
              이 자기소개서는 AI가 자동으로 생성한 초안입니다. 실제 경험과 역량에 맞게 수정하여 사용하세요.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
