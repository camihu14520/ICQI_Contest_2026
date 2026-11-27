import React from 'react';
import { CalendarClock, MapPin, Trophy } from 'lucide-react';
import finalists from '../data/finalists.json';

const GROUP_LABELS: Record<string, string> = {
  'AI 實作組': '人工智慧實作組',
  'AI 創意構想組': '人工智慧創意構想組',
  '量子計算實作組': '量子計算實作組',
  '量子計算創意構想組': '量子計算創意構想組'
};

const AGENDA = [
  { time: '08:30–09:00', item: '報到' },
  { time: '09:00–09:20', item: '專題競賽佈置' },
  { time: '09:20–10:30', item: '第一輪競賽評分' },
  { time: '10:30–10:45', item: '開幕儀式及致贈感謝狀' },
  { time: '10:45–12:30', item: '第二輪競賽評分' },
  { time: '12:30–13:30', item: '中場休息' },
  { time: '13:30–14:00', item: '頒獎' },
  { time: '14:00–14:15', item: '大合照' }
];

export const FinalsSection: React.FC = () => {
  return (
    <section id="finals" className="py-16 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200 mb-3">
            <Trophy className="w-3.5 h-3.5" />
            決賽入圍
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            決賽入圍名單
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            公告僅列出參賽隊名與作品名稱，分為四個組別。線上報名已於 2026 年 11 月 21 日 23:59 截止。
          </p>
        </div>

        <div className="space-y-10">
          {finalists.map((group) => (
            <div key={group.id}>
              <div className="flex items-end justify-between gap-3 mb-4">
                <h3 className="text-xl font-bold text-slate-900">
                  {GROUP_LABELS[group.id] || group.id}
                </h3>
                <span className="text-sm font-semibold text-blue-700">{group.teams.length} 隊</span>
              </div>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {group.teams.map((team) => (
                  <li key={`${group.id}-${team.team}`} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                    <p className="font-bold text-slate-900">{team.team}</p>
                    <p className="mt-1 text-sm text-slate-700 leading-relaxed">{team.title}</p>
                    {team.subtitle ? (
                      <p className="mt-1 text-xs text-slate-500 leading-relaxed">{team.subtitle}</p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-100 text-cyan-800 border border-cyan-200 mb-3">
              <CalendarClock className="w-3.5 h-3.5" />
              決賽當日
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              12 月 4 日決賽議程
            </h2>
            <p className="mt-3 text-sm text-slate-600">2026 年 12 月 4 日（星期五）</p>
          </div>

          <div className="mb-6 flex items-start gap-2.5 text-sm text-slate-600">
            <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span>中原大學體育館 2 樓副館（桃園市中壢區中北路 200 號）</span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold w-36 sm:w-44">時間</th>
                  <th className="px-4 py-3 font-semibold">內容</th>
                </tr>
              </thead>
              <tbody>
                {AGENDA.map((row) => (
                  <tr key={row.time} className="border-t border-slate-100">
                    <td className="px-4 py-3 font-mono font-semibold text-blue-800 whitespace-nowrap">{row.time}</td>
                    <td className="px-4 py-3 text-slate-800">{row.item}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
