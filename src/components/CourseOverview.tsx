import { Calendar, Clock, Rocket, CreditCard, Target, Award } from 'lucide-react';

const cardColors = [
  { bg: 'from-sky-50 to-blue-100',     bar: 'bg-sky-400',     iconBg: 'bg-sky-100',     iconCl: 'text-sky-500',     lbl: 'text-sky-400'     },
  { bg: 'from-violet-50 to-purple-100', bar: 'bg-violet-400',  iconBg: 'bg-violet-100',  iconCl: 'text-violet-500',  lbl: 'text-violet-400'  },
  { bg: 'from-amber-50 to-yellow-100',  bar: 'bg-amber-400',   iconBg: 'bg-amber-100',   iconCl: 'text-amber-500',   lbl: 'text-amber-400'   },
  { bg: 'from-emerald-50 to-green-100', bar: 'bg-emerald-400', iconBg: 'bg-emerald-100', iconCl: 'text-emerald-500', lbl: 'text-emerald-400' },
  { bg: 'from-orange-50 to-amber-100',  bar: 'bg-orange-400',  iconBg: 'bg-orange-100',  iconCl: 'text-orange-500',  lbl: 'text-orange-400'  },
  { bg: 'from-teal-50 to-cyan-100',     bar: 'bg-teal-400',    iconBg: 'bg-teal-100',    iconCl: 'text-teal-500',    lbl: 'text-teal-400'    },
];

const overviewItems = [
  { Icon: Calendar,   label: '교육기간', value: '6회차 (6주)' },
  { Icon: Clock,      label: '교육시간', value: '매주 화요일 20:30~23:00', sub: '회차당 2.5시간 × 6회 = 총 15시간' },
  { Icon: Rocket,     label: '개강일',   value: '2026.6.23.(화) ~ 8.4.(화)' },
  { Icon: CreditCard, label: '수강료',   value: '얼리버드 385,000원', sub: '정가 550,000원 / 단체(3인↑) 350,000원' },
  { Icon: Target,     label: '교육방식', value: '실시간 온라인 강의 + 실습 중심', sub: '복습영상 제공' },
  { Icon: Award,      label: '수료혜택', value: '공식 수료증 발급 (필요시: 자격증 신청가능)', sub: '글로벌사이버대학교 총장 및 평생교육원장 명의' },
];

export default function CourseOverview() {
  return (
    <section id="overview" className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-3">
          강좌 한눈에 보기
        </h2>
        <p className="text-center text-gray-500 mb-12">핵심 정보를 빠르게 확인하세요</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {overviewItems.map((item, idx) => {
            const c = cardColors[idx];
            return (
              <div
                key={idx}
                className={`bg-gradient-to-br ${c.bg} rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
              >
                <div className={`h-1.5 w-full ${c.bar}`} />
                <div className="flex gap-4 items-start p-6">
                  <div className={`${c.iconBg} rounded-2xl p-3 flex-shrink-0`}>
                    <item.Icon className={`w-7 h-7 ${c.iconCl}`} />
                  </div>
                  <div>
                    <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${c.lbl}`}>
                      {item.label}
                    </p>
                    <p className="font-bold text-gray-900 leading-snug text-sm">{item.value}</p>
                    {item.sub && <p className="text-xs text-gray-500 mt-0.5">{item.sub}</p>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
