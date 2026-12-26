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
        riskLevel: 2, // 1~5
        pricePosition: 1, // 1: 매우 낮음 ~ 5: 매우 높음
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

// SVG 미니/확대 주가 그래프 컴포넌트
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
      <svg viewBox={`0 0 ${width} ${height}`} className="
