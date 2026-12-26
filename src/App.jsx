import React, { useState, useEffect, useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Settings,
  Plus,
  Trash2,
  X,
  Calendar,
  BarChart3,
  Newspaper,
  Database,
  Check,
  Copy,
  Sun,
  Moon,
  AlertCircle,
  ShieldAlert,
  Gauge
} from 'lucide-react';

const DEFAULT_STOCKS = [
  { ticker: '005930', name: '삼성전자', market: 'KOSPI' },
  { ticker: '000660', name: 'SK하이닉스', market: 'KOSPI' },
  { ticker: '035420', name: 'NAVER', market: 'KOSPI' },
  { ticker: '005380', name: '현대차', market: 'KOSPI' },
  { ticker: '373220', name: 'LG에너지솔루션', market: 'KOSPI' },
  { ticker: '105560', name: 'KB금융', market: 'KOSPI' },
  { ticker: '247540', name: '에코프로비엠', market: 'KOSDAQ' },
  { ticker: '196170', name: '알테오젠', market: 'KOSDAQ' }
];

const INITIAL_BRIEFINGS = {
  '2026-12-26': {
    date: '2026-12-26',
    updatedAt: '16:05 KST',
    items: [
      {
        ticker: '005930',
        name: '삼성전자',
        market: 'KOSPI',
        closePrice: 54200,
        changeAmount: 900,
        changeRate: 1.69,
        volume: 18423100,
        foreignNet: 4120000,
        institutionNet: 1250000,
        individualNet: -5370000,
        historyPrices: [52800, 52100, 52600, 53400, 53100, 53300, 54200],
        riskLevel: 2,
        pricePosition: 1,
        entrySignal: '분할 매수 검토',
        reason: '연말 반도체 저가 매수세 유입과 외국인 순매수 전환으로 반등 마감했습니다.',
        news: ['외국인, 전기전자 업종 4거래일 만에 순매수 전환', '차세대 HBM 공급 확대 기대감 지속'],
        checkpoints: ['원/달러 환율 안정 여부', '연말 배당락 이후 수급 흐름']
      },
      {
        ticker: '000660',
        name: 'SK하이닉스',
        market: 'KOSPI',
        closePrice: 176500,
        changeAmount: 4200,
        changeRate: 2.44,
        volume: 3912400,
        foreignNet: 890000,
        institutionNet: 310000,
        individualNet: -1200000,
        historyPrices: [168000, 170500, 169200, 171800, 172900, 172300, 176500],
        riskLevel: 3,
        pricePosition: 4,
        entrySignal: '눌림목 관망',
        reason: '글로벌 AI 서버 투자 확대 전망에 따른 기관·외국인 동반 매수로 강세를 보였습니다.',
        news: ['AI 메모리 수요 견조 확인, 내년 실적 눈높이 상향'],
        checkpoints: ['미국 빅테크 실적 가이던스', 'HBM4 개발 일정']
      },
      {
        ticker: '035420',
        name: 'NAVER',
        market: 'KOSPI',
        closePrice: 201500,
        changeAmount: -1500,
        changeRate: -0.74,
        volume: 642100,
        foreignNet: -85000,
        institutionNet: -42000,
        individualNet: 127000,
        historyPrices: [198000, 201000, 204500, 205000, 203800, 203000, 201500],
        riskLevel: 2,
        pricePosition: 2,
        entrySignal: '분할 접근 가능',
        reason: '최근 반등에 따른 단기 차익실현 매물이 출회되며 소폭 하락 마감했습니다.',
        news: ['연말 플랫폼 광고 성수기 효과 기대'],
        checkpoints: ['AI 검색 서비스 수익화 속도']
      },
      {
        ticker: '005380',
        name: '현대차',
        market: 'KOSPI',
        closePrice: 214000,
        changeAmount: 2500,
        changeRate: 1.18,
        volume: 518900,
        foreignNet: 112000,
        institutionNet: 64000,
        individualNet: -176000,
        historyPrices: [208000, 209500, 207000, 210500, 211200, 211500, 214000],
        riskLevel: 2,
        pricePosition: 2,
        entrySignal: '적극 검토',
        reason: '환율 수혜 및 배당 매력 부각으로 외국인 매수세가 유입되었습니다.',
        news: ['하이브리드 판매 호조 지속', '주주환원 정책 기대감'],
        checkpoints: ['북미 관세 정책 동향', '1월 글로벌 판매량']
      },
      {
        ticker: '373220',
        name: 'LG에너지솔루션',
        market: 'KOSPI',
        closePrice: 358000,
        changeAmount: -6500,
        changeRate: -1.78,
        volume: 289400,
        foreignNet: -62000,
        institutionNet: -19000,
        individualNet: 81000,
        historyPrices: [375000, 371000, 368500, 369000, 366000, 364500, 358000],
        riskLevel: 4,
        pricePosition: 1,
        entrySignal: '관망 (하락 추세)',
        reason: '전기차 수요 둔화 우려가 이어지며 2차전지 섹터 전반이 약세를 보였습니다.',
        news: ['리튬 가격 약보합 지속에 따른 단기 부담'],
        checkpoints: ['ESS 수주 확대 여부', '유럽 전기차 보조금 정책']
      },
      {
        ticker: '105560',
        name: 'KB금융',
        market: 'KOSPI',
        closePrice: 86700,
        changeAmount: 1100,
        changeRate: 1.29,
        volume: 984200,
        foreignNet: 215000,
        institutionNet: 98000,
        individualNet: -313000,
        historyPrices: [84200, 84800, 85100, 85000, 85900, 85600, 86700],
        riskLevel: 1,
        pricePosition: 3,
        entrySignal: '안정적 보유/접근',
        reason: '밸류업 및 연말 배당 수요가 맞물리며 안정적인 상승세를 기록했습니다.',
        news: ['금융지주 자사주 매입·소각 기조 유지'],
        checkpoints: ['금리 인하 속도에 따른 NIM 변화']
      },
      {
        ticker: '247540',
        name: '에코프로비엠',
        market: 'KOSDAQ',
        closePrice: 121400,
        changeAmount: -3100,
        changeRate: -2.49,
        volume: 812600,
        foreignNet: -143000,
        institutionNet: -87000,
        individualNet: 230000,
        historyPrices: [131000, 129500, 128000, 126400, 125200, 124500, 121400],
        riskLevel: 5,
        pricePosition: 1,
        entrySignal: '진입 주의 (고위험)',
        reason: '양극재 판가 하락 부담과 코스닥 수급 약화로 하락 마감했습니다.',
        news: ['북미 신규 공장 가동률 추이 주목'],
        checkpoints: ['전방 고객사 재고 조정 마무리 시점']
      },
      {
        ticker: '196170',
        name: '알테오젠',
        market: 'KOSDAQ',
        closePrice: 318500,
        changeAmount: 9500,
        changeRate: 3.07,
        volume: 691300,
        foreignNet: 158000,
        institutionNet: 74000,
        individualNet: -232000,
        historyPrices: [298000, 301500, 304000, 309000, 306500, 309000, 318500],
        riskLevel: 4,
        pricePosition: 5,
        entrySignal: '추격 매수 주의',
        reason: '기술수출 마일스톤 기대감과 바이오 투자심리 개선으로 강한 상승세를 보였습니다.',
        news: ['코스닥 제약·바이오 대장주 수급 집중'],
        checkpoints: ['글로벌 파트너사 임상·허가 일정']
      }
    ]
  }
};

const STORAGE_WATCHLIST = 'kstock_watchlist_v1';
const STORAGE_HISTORY = 'kstock_history_v1';

const POSITION_LABELS = ['', '매우 낮음', '낮음', '보통', '높음', '매우 높음'];
const RISK_LABELS = ['', '안전', '낮음', '보통', '높음', '매우 위험'];

const formatNum = (n) => (n == null ? '-' : Number(n).toLocaleString('ko-KR'));
const formatSigned = (n) => {
  if (n == null) return '-';
  const num = Number(n);
  return `${num > 0 ? '+' : ''}${num.toLocaleString('ko-KR')}`;
};

function PriceChart({ prices = [], isUp, height = 56, showLabels = false }) {
  if (!prices || prices.length < 2) {
    return <div className="h-14 flex items-center justify-center text-xs text-slate-400">차트 데이터 대기 중</div>;
  }
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;
  const width = 240;
  const padY = 6;

  const points = prices.map((p, i) => {
    const x = (i / (prices.length - 1)) * width;
    const y = height - padY - ((p - min) / range) * (height - padY * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const stroke = isUp ? '#dc2626' : '#2563eb';
  const fill = isUp ? 'rgba(220, 38, 38, 0.10)' : 'rgba(37, 99, 235, 0.10)';
  const areaPoints = `0,${height} ${points.join(' ')} ${width},${height}`;

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible" style={{ height }}>
        <polygon points={areaPoints} fill={fill} />
        <polyline fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={points.join(' ')} />
        <circle
          cx={points[points.length - 1].split(',')[0]}
          cy={points[points.length - 1].split(',')[1]}
          r="3.2"
          fill={stroke}
        />
      </svg>
      {showLabels && (
        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
          <span>저점 {formatNum(min)}원</span>
          <span>고점 {formatNum(max)}원</span>
        </div>
      )}
    </div>
  );
}

const SUPABASE_SQL = `-- K-STOCK DAILY Supabase 스키마
create table if not exists public.watchlist_stocks (
  id uuid primary key default gen_random_uuid(),
  ticker text not null unique,
  name text not null,
  market text not null check (market in ('KOSPI', 'KOSDAQ')),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.daily_briefings (
  id uuid primary key default gen_random_uuid(),
  briefing_date date not null,
  ticker text not null references public.watchlist_stocks(ticker) on delete cascade,
  close_price numeric(12, 2),
  change_amount numeric(12, 2),
  change_rate numeric(6, 2),
  volume bigint,
  foreign_net bigint,
  institution_net bigint,
  individual_net bigint,
  risk_level integer,
  price_position integer,
  summary_reason text,
  news_items jsonb not null default '[]'::jsonb,
  checkpoints jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  unique (briefing_date, ticker)
);`;

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('today');
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WATCHLIST);
      return saved ? JSON.parse(saved) : DEFAULT_STOCKS;
    } catch {
      return DEFAULT_STOCKS;
    }
  });
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_HISTORY);
      return saved ? JSON.parse(saved) : INITIAL_BRIEFINGS;
    } catch {
      return INITIAL_BRIEFINGS;
    }
  });
  const [selectedDate, setSelectedDate] = useState(() => Object.keys(INITIAL_BRIEFINGS)[0]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [showManageModal, setShowManageModal] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const [newTicker, setNewTicker] = useState('');
  const [newName, setNewName] = useState('');
  const [newMarket, setNewMarket] = useState('KOSPI');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_WATCHLIST, JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_HISTORY, JSON.stringify(history));
  }, [history]);

  const sortedDates = useMemo(() => Object.keys(history).sort((a, b) => b.localeCompare(a)), [history]);
  const currentBriefing = history[selectedDate] || history[sortedDates[0]];

  const displayItems = useMemo(() => {
    const map = new Map((currentBriefing?.items || []).map((it) => [it.ticker, it]));
    return watchlist.map((w) => {
      const existing = map.get(w.ticker);
      if (existing) return existing;
      return {
        ticker: w.ticker,
        name: w.name,
        market: w.market,
        closePrice: null,
        changeAmount: 0,
        changeRate: 0,
        volume: null,
        foreignNet: null,
        institutionNet: null,
        individualNet: null,
        historyPrices: [],
        riskLevel: 3,
        pricePosition: 3,
        entrySignal: '데이터 대기 중',
        reason: '상단의 "브리핑 업데이트" 버튼을 눌러 최신 분석을 생성하세요.',
        news: [],
        checkpoints: []
      };
    });
  }, [watchlist, currentBriefing]);

  const summary = useMemo(() => {
    const valid = displayItems.filter((d) => d.closePrice != null);
    const avgRate = valid.length ? valid.reduce((acc, d) => acc + Number(d.changeRate || 0), 0) / valid.length : 0;
    const up = valid.filter((d) => d.changeRate > 0).length;
    const down = valid.filter((d) => d.changeRate < 0).length;
    const avgRisk = valid.length
      ? valid.reduce((acc, d) => acc + Number(d.riskLevel || 3), 0) / valid.length
      : 0;
    return { avgRate, up, down, avgRisk };
  }, [displayItems]);

  const handleAddStock = (e) => {
    e.preventDefault();
    setFormError('');
    if (watchlist.length >= 8) return setFormError('관심 종목은 최대 8개까지 등록할 수 있습니다.');
    const ticker = newTicker.trim();
    const name = newName.trim();
    if (!/^\d{6}$/.test(ticker)) return setFormError('종목코드는 6자리 숫자로 입력해 주세요. (예: 005930)');
    if (!name) return setFormError('종목명을 입력해 주세요.');
    if (watchlist.some((w) => w.ticker === ticker)) return setFormError('이미 등록된 종목코드입니다.');
    setWatchlist((prev) => [...prev, { ticker, name, market: newMarket }]);
    setNewTicker('');
    setNewName('');
  };

  const handleSimulateUpdate = () => {
    setIsUpdating(true);
    setTimeout(() => {
      const today = new Date().toISOString().slice(0, 10);
      const updatedItems = watchlist.map((w) => {
        const prev = (currentBriefing?.items || []).find((i) => i.ticker === w.ticker);
        const basePrice = prev?.closePrice || 50000;
        const rate = Number(((Math.random() - 0.48) * 6).toFixed(2));
        const diff = Math.round((basePrice * rate) / 100 / 100) * 100;
        const nextPrice = Math.max(1000, basePrice + diff);
        const prevPrices = prev?.historyPrices?.length ? prev.historyPrices.slice(-6) : [basePrice];
        const riskLevel = Math.min(5, Math.max(1, Math.round(Math.abs(rate) + 1)));
        const pricePosition = Math.min(5, Math.max(1, rate > 1.5 ? 4 : rate < -1.5 ? 2 : 3));
        return {
          ticker: w.ticker,
          name: w.name,
          market: w.market,
          closePrice: nextPrice,
          changeAmount: diff,
          changeRate: rate,
          volume: Math.floor(Math.random() * 5000000) + 100000,
          foreignNet: Math.floor((Math.random() - 0.5) * 800000),
          institutionNet: Math.floor((Math.random() - 0.5) * 400000),
          individualNet: Math.floor((Math.random() - 0.5) * 800000),
          historyPrices: [...prevPrices, nextPrice],
          riskLevel,
          pricePosition,
          entrySignal: riskLevel >= 4 ? '진입 주의' : pricePosition <= 2 ? '분할 매수 검토' : '관망 / 보유',
          reason:
            rate >= 0
              ? '외국인·기관 수급 개선 및 업종 투자심리 회복으로 상승 마감했습니다. (데모 업데이트)'
              : '단기 차익실현 매물과 대외 변수 경계감으로 하락 마감했습니다. (데모 업데이트)',
          news: [`${w.name} 관련 최신 수급·실적 이슈 체크`],
          checkpoints: ['거래량 동반 여부', '외국인 연속 수급 확인']
        };
      });
      setHistory((prev) => ({
        ...prev,
        [today]: {
          date: today,
          updatedAt: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }) + ' KST',
          items: updatedItems
        }
      }));
      setSelectedDate(today);
      setIsUpdating(false);
    }, 550);
  };

  const bg = darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#f4f6fa] text-slate-900';
  const card = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80 shadow-sm';
  const subText = darkMode ? 'text-slate-400' : 'text-slate-500';

  const getRiskColor = (lv) => {
    if (lv >= 5) return 'bg-red-600 text-white';
    if (lv === 4) return 'bg-orange-500 text-white';
    if (lv === 3) return 'bg-amber-400 text-slate-900';
    if (lv === 2) return 'bg-emerald-500 text-white';
    return 'bg-sky-500 text-white';
  };

  const getPosColor = (pos) => {
    if (pos <= 1) return 'text-blue-600';
    if (pos === 2) return 'text-sky-600';
    if (pos === 3) return 'text-slate-600';
    if (pos === 4) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className={`min-h-screen transition-colors ${bg}`} style={{ fontFamily: 'Pretendard, system-ui, sans-serif' }}>
      <header className={`sticky top-0 z-20 border-b backdrop-blur-md ${darkMode ? 'bg-slate-950/90 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-500 text-white flex items-center justify-center font-extrabold text-sm shadow-sm">
              K8
            </div>
            <div>
              <h1 className="font-extrabold text-lg leading-tight tracking-tight">K-STOCK DAILY</h1>
              <p className={`text-xs ${subText}`}>매일 16:00 KST · 관심 8종목 시세·그래프·위험도 분석</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSimulateUpdate}
              disabled={isUpdating}
              className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-sm transition disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${isUpdating ? 'animate-spin' : ''}`} />
              <span>{isUpdating ? '분석 중...' : '브리핑 업데이트'}</span>
            </button>
            <button
              onClick={() => setShowManageModal(true)}
              className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 bg-white hover:bg-slate-50'}`}
            >
              <Settings className="w-4 h-4" />
              <span>종목 ({watchlist.length}/8)</span>
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border transition ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 bg-white hover:bg-slate-50'}`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 flex gap-6 text-sm font-semibold">
          {[
            { id: 'today', label: '오늘의 브리핑', icon: BarChart3 },
            { id: 'history', label: '날짜별 기록', icon: Calendar },
            { id: 'deploy', label: 'SQL 스키마', icon: Database }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2.5 border-b-2 flex items-center gap-1.5 transition ${
                  active ? 'border-red-600 text-red-600' : `border-transparent ${subText}`
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'today' && (
          <div className="space-y-5">
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className={`p-4 rounded-2xl border ${card}`}>
                <p className={`text-xs font-medium ${subText}`}>기준일 / 업데이트</p>
                <p className="text-lg font-extrabold mt-1">{currentBriefing?.date}</p>
                <p className={`text-[11px] mt-0.5 ${subText}`}>{currentBriefing?.updatedAt}</p>
              </div>
              <div className={`p-4 rounded-2xl border ${card}`}>
                <p className={`text-xs font-medium ${subText}`}>포트폴리오 평균 등락</p>
                <p className={`text-2xl font-extrabold mt-1 ${summary.avgRate > 0 ? 'text-red-600' : summary.avgRate < 0 ? 'text-blue-600' : ''}`}>
                  {summary.avgRate > 0 ? '▲ ' : summary.avgRate < 0 ? '▼ ' : ''}
                  {summary.avgRate.toFixed(2)}%
                </p>
              </div>
              <div className={`p-4 rounded-2xl border ${card}`}>
                <p className={`text-xs font-medium ${subText}`}>상승 / 하락 종목</p>
                <p className="text-2xl font-extrabold mt-1">
                  <span className="text-red-600">{summary.up}</span>
                  <span className={`mx-1.5 text-base font-normal ${subText}`}>/</span>
                  <span className="text-blue-600">{summary.down}</span>
                </p>
              </div>
              <div className={`p-4 rounded-2xl border ${card}`}>
                <p className={`text-xs font-medium ${subText}`}>평균 위험도 (1~5)</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className={`px-2 py-0.5 rounded-lg text-sm font-extrabold ${getRiskColor(Math.round(summary.avgRisk))}`}>
                    Lv.{summary.avgRisk.toFixed(1)}
                  </span>
                  <span className={`text-xs ${subText}`}>{RISK_LABELS[Math.round(summary.avgRisk)] || '-'}</span>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {displayItems.map((stock) => {
                const isUp = stock.changeRate > 0;
                const isDown = stock.changeRate < 0;
                const colorClass = isUp ? 'text-red-600' : isDown ? 'text-blue-600' : subText;
                const risk = stock.riskLevel || 3;
                const pos = stock.pricePosition || 3;

                return (
                  <article
                    key={stock.ticker}
                    onClick={() => setSelectedStock(stock)}
                    className={`p-4 rounded-2xl border cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition flex flex-col justify-between ${card}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h2 className="font-extrabold text-base tracking-tight">{stock.name}</h2>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                              {stock.market}
                            </span>
                          </div>
                          <p className={`text-[11px] ${subText}`}>{stock.ticker}</p>
                        </div>
                        <span className={`text-xs font-extrabold px-2 py-1 rounded-lg ${
                          isUp ? 'bg-red-50 text-red-600' : isDown ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {isUp ? '▲' : isDown ? '▼' : '-'} {Math.abs(stock.changeRate || 0).toFixed(2)}%
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-baseline justify-between">
                        <p className="text-xl font-extrabold tracking-tight">
                          {stock.closePrice != null ? `${formatNum(stock.closePrice)}원` : '대기 중'}
                        </p>
                        <p className={`text-xs font-semibold ${colorClass}`}>
                          {stock.closePrice != null ? `${formatSigned(stock.changeAmount)}원` : '-'}
                        </p>
                      </div>

                      <div className="my-2.5">
                        <PriceChart prices={stock.historyPrices} isUp={!isDown} height={52} />
                      </div>

                      <div className={`p-2.5 rounded-xl space-y-2 ${darkMode ? 'bg-slate-800/70' : 'bg-slate-50'}`}>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className={`font-semibold flex items-center gap-1 ${subText}`}>
                            <ShieldAlert className="w-3.5 h-3.5" /> 위험도
                          </span>
                          <span className={`px-1.5 py-0.5 rounded font-bold text-[10px] ${getRiskColor(risk)}`}>
                            {risk}/5 ({RISK_LABELS[risk]})
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center justify-between text-[11px] mb-1">
                            <span className={`font-semibold flex items-center gap-1 ${subText}`}>
                              <Gauge className="w-3.5 h-3.5" /> 현재가 수준
                            </span>
                            <span className={`font-bold ${getPosColor(pos)}`}>
                              {POSITION_LABELS[pos]}
                            </span>
                          </div>
                          <div className="grid grid-cols-5 gap-1">
                            {[1, 2, 3, 4, 5].map((step) => (
                              <div
                                key={step}
                                className={`h-1.5 rounded-full ${
                                  step <= pos
                                    ? pos <= 2
                                      ? 'bg-blue-500'
                                      : pos === 3
                                      ? 'bg-amber-400'
                                      : 'bg-red-500'
                                    : darkMode
                                    ? 'bg-slate-700'
                                    : 'bg-slate-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <p className={`text-xs mt-2.5 line-clamp-2 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                        {stock.reason}
                      </p>
                    </div>

                    <div className={`mt-3 pt-2.5 border-t flex items-center justify-between text-[11px] ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                      <span className={subText}>임의 판단</span>
                      <span className="font-bold text-slate-800 dark:text-slate-100">{stock.entrySignal}</span>
                    </div>
                  </article>
                );
              })}
            </section>

            <p className={`text-[11px] text-center pt-2 ${subText}`}>
              ※ 위험도·현재가 수준·진입 의견은 참고용 임의 지표이며, 실제 투자 판단과 책임은 본인에게 있습니다.
            </p>
          </div>
        )}

        {activeTab === 'history' && (
          <section className={`p-5 rounded-2xl border ${card}`}>
            <h2 className="font-bold text-base mb-4">날짜별 분석 기록</h2>
            <div className="flex flex-wrap gap-2">
              {sortedDates.map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setSelectedDate(d);
                    setActiveTab('today');
                  }}
                  className={`px-3.5 py-2 rounded-xl border text-sm font-semibold transition ${
                    selectedDate === d
                      ? 'bg-red-600 text-white border-red-600'
                      : darkMode
                      ? 'border-slate-700 hover:bg-slate-800'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'deploy' && (
          <section className={`p-5 rounded-2xl border ${card} space-y-4`}>
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base">Supabase SQL 스키마</h2>
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(SUPABASE_SQL);
                    setCopiedSql(true);
                    setTimeout(() => setCopiedSql(false), 1800);
                  } catch {}
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'}`}
              >
                {copiedSql ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedSql ? '복사 완료' : 'SQL 복사'}
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs overflow-x-auto leading-relaxed">
              {SUPABASE_SQL}
            </pre>
          </section>
        )}
      </main>

      {selectedStock && (
        <div className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedStock(null)}>
          <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${card}`} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold">{selectedStock.name}</h3>
                  <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">{selectedStock.market}</span>
                </div>
                <p className={`text-xs ${subText}`}>{selectedStock.ticker}</p>
              </div>
              <button onClick={() => setSelectedStock(null)} className="p-1.5 rounded-lg hover:bg-slate-200/60">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl font-extrabold">
                {selectedStock.closePrice != null ? `${formatNum(selectedStock.closePrice)}원` : '-'}
              </span>
              <span className={`text-sm font-bold ${selectedStock.changeRate > 0 ? 'text-red-600' : selectedStock.changeRate < 0 ? 'text-blue-600' : subText}`}>
                {selectedStock.changeRate > 0 ? '▲' : selectedStock.changeRate < 0 ? '▼' : ''} {formatSigned(selectedStock.changeAmount)}원 ({selectedStock.changeRate?.toFixed(2)}%)
              </span>
            </div>

            <div className={`mt-4 p-3 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <p className={`text-[11px] font-semibold mb-2 ${subText}`}>최근 7거래일 주가 추이</p>
              <PriceChart prices={selectedStock.historyPrices} isUp={selectedStock.changeRate >= 0} height={110} showLabels />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className={`p-2.5 rounded-xl border ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <p className={`text-[11px] ${subText}`}>위험도</p>
                <p className={`mt-1 inline-block px-2 py-0.5 rounded text-xs font-extrabold ${getRiskColor(selectedStock.riskLevel || 3)}`}>
                  {selectedStock.riskLevel || 3} / 5
                </p>
              </div>
              <div className={`p-2.5 rounded-xl border ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <p className={`text-[11px] ${subText}`}>현재가 수준</p>
                <p className={`text-xs font-extrabold mt-1.5 ${getPosColor(selectedStock.pricePosition || 3)}`}>
                  {POSITION_LABELS[selectedStock.pricePosition || 3]}
                </p>
              </div>
              <div className={`p-2.5 rounded-xl border ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <p className={`text-[11px] ${subText}`}>진입 의견</p>
                <p className="text-xs font-extrabold mt-1.5">{selectedStock.entrySignal}</p>
              </div>
            </div>

            <div className={`mt-4 p-3 rounded-xl text-sm leading-relaxed ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
              <p className="font-bold text-xs mb-1">핵심 등락 이유</p>
              {selectedStock.reason}
            </div>

            {selectedStock.news?.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-bold mb-1.5 flex items-center gap-1">
                  <Newspaper className="w-3.5 h-3.5" /> 관련 뉴스
                </p>
                <ul className={`text-xs space-y-1 list-disc list-inside ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {selectedStock.news.map((n, idx) => (
                    <li key={idx}>{n}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {showManageModal && (
        <div className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowManageModal(false)}>
          <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${card}`} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold">관심 종목 관리 ({watchlist.length}/8)</h3>
              <button onClick={() => setShowManageModal(false)} className="p-1.5 rounded-lg hover:bg-slate-200/60">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStock} className="grid grid-cols-1 sm:grid-cols-12 gap-2 mb-3">
              <input
                type="text"
                placeholder="코드 (예: 035720)"
                value={newTicker}
                onChange={(e) => setNewTicker(e.target.value)}
                maxLength={6}
                className={`sm:col-span-4 px-3 py-2 rounded-xl border text-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'}`}
              />
              <input
                type="text"
                placeholder="종목명 (예: 카카오)"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className={`sm:col-span-4 px-3 py-2 rounded-xl border text-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'}`}
              />
              <select
                value={newMarket}
                onChange={(e) => setNewMarket(e.target.value)}
                className={`sm:col-span-2 px-2 py-2 rounded-xl border text-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'}`}
              >
                <option value="KOSPI">KOSPI</option>
                <option value="KOSDAQ">KOSDAQ</option>
              </select>
              <button type="submit" className="sm:col-span-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold py-2 flex items-center justify-center">
                <Plus className="w-4 h-4" />
              </button>
            </form>

            {formError && (
              <p className="text-xs text-red-600 mb-3 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {formError}
              </p>
            )}

            <ul className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {watchlist.map((item) => (
                <li
                  key={item.ticker}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl border text-sm ${darkMode ? 'border-slate-800 bg-slate-800/50' : 'border-slate-200 bg-slate-50'}`}
                >
                  <div>
                    <span className="font-semibold">{item.name}</span>
                    <span className={`ml-2 text-xs ${subText}`}>{item.ticker} · {item.market}</span>
                  </div>
                  <button onClick={() => setWatchlist((prev) => prev.filter((w) => w.ticker !== item.ticker))} className="text-slate-400 hover:text-red-600 p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex justify-between items-center pt-3 border-t border-slate-200/50">
              <button onClick={() => setWatchlist(DEFAULT_STOCKS)} className={`text-xs underline ${subText}`}>
                기본 8종목으로 초기화
              </button>
              <button onClick={() => setShowManageModal(false)} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">
                완료
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
