/**
 * 무역 최신 동향 · 글로벌 트레이드 카드뉴스 (2026년 11~12월 초)
 * - 날짜순(최신→과거) 정렬
 * - 총 10개 핵심 무역 뉴스 (1페이지당 5건 · 총 2페이지 구성)
 */

export interface TradeCardNews {
  id: number;
  date: string;
  isLatest?: boolean;
  region: string;
  regionColor: string;
  headline: string;
  title: string;
  subtitle: string;
  specs: {
    label: string;
    value: string;
  }[];
  keyPoints: string[];
  expertVerdict: string;
  tags: string[];
}

export const TRADE_CARD_NEWS: TradeCardNews[] = [
  // 날짜순 정렬: 최신 → 과거
  {
    id: 1,
    date: '2026.12.05',
    isLatest: true,
    region: '🇰🇷🇧🇷 한국·메르코수르',
    regionColor: '#059669',
    headline: '한-메르코수르 FTA 5년 만에 재개',
    title: '한국-남미 메르코수르(MERCOSUR) FTA 공식 협상 5년 만에 재개 합의',
    subtitle: '제69차 정상회의 합의(12.04) 및 산업부 공식 발표(12.05)… 핵심광물·남미 신시장 교두보 확보',
    specs: [
      { label: '공식 발표일', value: '2026년 12월 5일' },
      { label: '대상 블록', value: '브라질·아르헨 등 5개국' },
      { label: '중단 기간', value: '2021년 이후 5년 만 재개' },
      { label: '핵심 전략', value: '핵심광물·공급망 다변화' }
    ],
    keyPoints: [
      '2018년 개시 후 2021년 중단됐던 한-메르코수르 무역협정 협상을 우루과이 몬테비데오 제69차 정상회의서 공식 재개 합의',
      '지난 7월 브라질리아 한-브라질 정상회담서 마련한 작업반 논의가 5개월 만에 전 회원국 합의로 결실',
      '브라질·아르헨티나 등 남미 거대 시장 진출 확대 및 리튬·희토류 등 핵심광물 공급망 다변화 기대'
    ],
    expertVerdict: '"미·중 관세 압박 속에서 남미 거대 경제권과의 통상 네트워크를 복원한 연말 대표적 다변화 성과."',
    tags: ['한메르코수르FTA', '남미시장', '핵심광물', '공급망다변화', '통상협정']
  },
  {
    id: 2,
    date: '2026.12.03',
    isLatest: true,
    region: '🌐 UNCTAD · 글로벌',
    regionColor: '#0369a1',
    headline: '세계 무역 사상 최대 41조$ 전망',
    title: 'UNCTAD, 2026년 세계 무역 규모 사상 최대 41조 달러 돌파 전망',
    subtitle: '전년 대비 5조 달러 이상 증가… AI 서버·반도체 등 첨단 기술 교역과 가격 상승이 성장 견인',
    specs: [
      { label: '2026 무역 전망', value: '약 41조 달러 (사상 최대)' },
      { label: '전년 대비 증감', value: '+5조 달러 이상 확대' },
      { label: '실질 물량 성장', value: '연간 약 4% 추정' },
      { label: '핵심 견인 분야', value: 'AI 하드웨어 · 반도체' }
    ],
    keyPoints: [
      '유엔무역개발회의(UNCTAD)가 12월 3일 글로벌 무역 업데이트에서 올해 상품·서비스 교역 총액 41조 달러 달성 전망',
      '지정학적 갈등과 관세 장벽에도 불구하고 AI 인프라 구축 수요가 반도체·고부가 자본재 교역을 강력하게 견인',
      'WTO 역시 상품 교역 물량 성장률을 3.9~4%대로 상향 평가하며 AI·첨단 기술 중심의 교역 구조 재편 확인'
    ],
    expertVerdict: '"보호무역 파고 속에서도 AI 인프라 투자가 글로벌 교역 총량을 사상 최고치로 밀어 올린 한 해."',
    tags: ['UNCTAD', '세계무역41조달러', 'AI교역', '반도체', '글로벌트레이드']
  },
  {
    id: 3,
    date: '2026.12 초',
    isLatest: true,
    region: '🌊 수에즈·해운',
    regionColor: '#0891b2',
    headline: '수에즈 통항량 1,550척 반등',
    title: '수에즈 운하 11월 통항 선박 1,550척(+33.6%) 급반등… 북유럽 항만 일시 병목',
    subtitle: '월간 운하 수익 7.8억 달러(+105% YoY)… 주요 선사 홍해 노선 복귀 가속에 도착 집중 현상',
    specs: [
      { label: '11월 통항 선박', value: '1,550척 (+33.6% YoY)' },
      { label: '월간 운하 수익', value: '7.8억 달러 (+105% YoY)' },
      { label: '노선 변화', value: '머스크·하팍로이드 등 단계 복귀' },
      { label: '단기 부작용', value: '북유럽 항만 터미널 혼잡' }
    ],
    keyPoints: [
      '수에즈 운하청(SCA) 12월 초 집계 결과 주요 컨테이너 선사의 홍해 복귀로 11월 통항량과 수익이 전년 대비 가파르게 회복',
      '아시아-유럽 최단 항로 정상화가 진전되며 장기 우회로 인한 운항 일수 증가 부담이 점진적으로 완화되는 추세',
      '다만 희망봉 우회 선박과 수에즈 복귀 선박이 동시에 유럽 항만에 몰리며 북유럽 주요 터미널의 일시적 적체 발생'
    ],
    expertVerdict: '"홍해 해운망 정상화의 뚜렷한 신호탄이나, 노선 재편 과정에서의 단기 항만 병목 관리가 관건."',
    tags: ['수에즈운하', '홍해복귀', '해운물류', '항만병목', '컨테이너선']
  },
  {
    id: 4,
    date: '2026.12 초',
    isLatest: true,
    region: '🛢️ 중동·에너지',
    regionColor: '#b45309',
    headline: '호르무즈 선적 1,840만 배럴 방어',
    title: '호르무즈 해협 기뢰·드론 위협 지속… 11월 걸프 원유 선적 일 1,840만 배럴로 83%+ 방어',
    subtitle: '유조선 공격·트랜스폰더 차단 등 불안 여전… 우회 파이프라인과 호송으로 브렌트유 $90 중반 등락',
    specs: [
      { label: '11월 걸프 선적', value: '일 1,840만 배럴 (1~25일)' },
      { label: '전쟁 전 대비', value: '약 83% 수준 유지 (원유 88%)' },
      { label: '전월 대비 변화', value: '10월(1,940만bpd) 대비 소폭↓' },
      { label: '국제 유가', value: '브렌트유 배럴당 $90 중반대' }
    ],
    keyPoints: [
      'Vortexa 12월 초 분석에 따르면 11월 1~25일 걸프 7대 산유국 선적량이 10월 대비 약 100만 bpd 감소했으나 83% 이상 방어',
      '11월 말~12월 초 이란 기뢰 부설 드론 요격 및 상선 위협이 이어지며 선박의 위치발신장치(AIS) 차단 운항 증가',
      '해군 호송 작전과 육상 우회 송유관 가동으로 물리적 공급 대란은 막았으나 해상 보험료와 리스크 프리미엄은 고착화'
    ],
    expertVerdict: '"최악의 전면 봉쇄는 피해갔으나 지정학적 운송 리스크 프리미엄이 에너지 교역 비용을 지속 압박 중."',
    tags: ['호르무즈해협', '원유선적', 'Vortexa', '중동에너지', '운송리스크']
  },
  {
    id: 5,
    date: '2026.12.01',
    isLatest: true,
    region: '🇰🇷 한국',
    regionColor: '#1d4ed8',
    headline: '한국 11월 수출 1,216억$ 사상 최대',
    title: '한국 11월 수출 1,216.4억 달러(+100.2%) 역대 최고… 반도체 비중 사상 첫 50% 돌파',
    subtitle: '반도체 629.8억 달러(+264.9%)·무역수지 486.1억 달러 흑자… 1~11월 누적 수출 1.05조 달러',
    specs: [
      { label: '11월 총 수출액', value: '1,216.4억 달러 (+100.2%)' },
      { label: '반도체 수출', value: '629.8억 달러 (비중 51.8%)' },
      { label: '월간 무역흑자', value: '486.1억 달러 (22개월 연속)' },
      { label: '컴퓨터(eSSD)', value: '71.3억 달러 (+410.3%)' }
    ],
    keyPoints: [
      '산업통상자원부·관세청 12월 1일 발표 기준 11월 수출이 전년 동월 대비 두 배 넘게 폭증하며 월간 사상 최고치 경신',
      'HBM·고성능 DRAM·데이터센터용 eSSD 등 AI 메모리 수요 폭발로 반도체 단일 품목이 전체 수출의 51.8% 점유',
      '3개월 연속 400억 달러 이상 무역수지 흑자를 이어가며 1~11월 누적 수출액 1조 500억 달러 돌파'
    ],
    expertVerdict: '"HBM과 엔터프라이즈 SSD가 주도한 압도적 수출 신기록. 반도체 편중 관리와 품목 다변화가 향후 과제."',
    tags: ['한국11월수출', '반도체629억달러', 'HBM', '무역흑자', '사상최대']
  },
  {
    id: 6,
    date: '2026.12.01',
    isLatest: true,
    region: '🇪🇺🇨🇳 EU·중국',
    regionColor: '#7c3aed',
    headline: 'EU CBAM 417개 품목 확대',
    title: 'EU, 탄소국경조정제도(CBAM) 다운스트림 417개 품목 확대 합의… 중국 즉각 반발',
    subtitle: '2028년부터 적용 대상 수입액 2,650억 유로로 2배↑… 중국 상무부 보복 근거 마련 의견수렴 착수',
    specs: [
      { label: '잠정 합의일', value: '2026년 12월 1일 (EU)' },
      { label: '확대 품목 수', value: '다운스트림 417개 추가' },
      { label: '적용 수입 규모', value: '1,110억€ → 2,650억€ 확대' },
      { label: '중국 대응', value: '12.31까지 기업 피해 의견수렴' }
    ],
    keyPoints: [
      'EU 이사회·의회가 나사·볼트·금속 가공품 등 철강·알루미늄 집약 하류 제품 417종을 CBAM에 편입하기로 잠정 합의',
      '2028년 1월 시행 시 탄소세 적용 수입품 규모가 기존 1,110억 유로에서 2,650억 유로로 2배 이상 급증 전망',
      '중국 상무부는 12월 31일까지 자국 기업 대상 차별성·무역장벽 조사를 개시하며 향후 맞불 조치를 위한 법적 근거 수집 돌입'
    ],
    expertVerdict: '"탄소 규제가 원자재에서 완제품·부품 공급망 전체로 확산되며 EU-중 통상 마찰의 새로운 화약고로 부상."',
    tags: ['CBAM', '탄소국경세', 'EU중국갈등', '다운스트림확대', '공급망규제']
  },
  {
    id: 7,
    date: '2026.12.01',
    isLatest: true,
    region: '🇰🇷🇪🇺 한국·EU',
    regionColor: '#4338ca',
    headline: '한-EU 디지털 통상협정(DTA) 가결',
    title: '한-EU 디지털 통상협정(DTA), 유럽의회 국제통상위(INTA) 32대 5 압도적 통과',
    subtitle: '12월 본회의 최종 표결 앞둬… 국경 간 데이터 이동 자유화 및 전자전송 무관세 영구화',
    specs: [
      { label: '통상위 표결', value: '2026년 12월 1일 (찬성 32·반대 5)' },
      { label: '다음 절차', value: '12월 유럽의회 본회의 표결' },
      { label: '핵심 조항', value: '국경 간 데이터 이전·전자계약' },
      { label: '관세 원칙', value: '전자적 전송 무관세 영구화' }
    ],
    keyPoints: [
      '유럽의회 국제통상위원회가 한국과 EU 간 디지털 교역 규범을 담은 디지털 통상협정(DTA)을 압도적 찬성으로 승인',
      '전자전송물에 대한 관세 부과를 영구 금지하고, 국경 간 자유로운 데이터 흐름과 온라인 소비자 보호 기준을 명문화',
      '12월 본회의 통과 시 AI·클라우드·소프트웨어 등 한국 디지털 서비스 기업의 유럽 시장 진출 제도적 장벽 대폭 완화'
    ],
    expertVerdict: '"상품 교역을 넘어 디지털·데이터 분야까지 한-EU 경제 동맹의 제도적 완결성을 높이는 핵심 협정."',
    tags: ['한EUDTA', '디지털통상협정', '유럽의회', '데이터자유이동', '무관세']
  },
  {
    id: 8,
    date: '2026.11.25',
    isLatest: true,
    region: '🇺🇸🇨🇳 미·중·14개국',
    regionColor: '#dc2626',
    headline: '미국 USTR 14개국 섹션 301 관세',
    title: '미국 USTR, 한국·중국·EU 등 14개국 대상 \'과잉생산\' 섹션 301 관세(15~35%) 발표',
    subtitle: '한국·EU·일본 15%, 중국 20%(최대 40% 경고), 베트남 최대 35%… 내년 1월 공청회 거쳐 최종 확정',
    specs: [
      { label: '발표 일자', value: '2026년 11월 25일 (USTR)' },
      { label: '부과 세율안', value: '한·EU·일 15% / 중 20% / 벳 35%' },
      { label: '적용 예외', value: '철강·알루미늄 등 232조 중복 제외' },
      { label: '향후 일정', value: '의견수렴 ~01.05 · 공청회 01.25' }
    ],
    keyPoints: [
      '미 무역대표부(USTR)가 \'구조적 과잉생산\'을 명분으로 14개 주요 교역국에 15~35%의 신규 섹션 301 관세 부과안 전격 공개',
      '중국은 기본 20%에서 협상 결렬 시 40% 상향 가능성을 시사했으며, 한국·일본·EU·대만 등은 15% 기본 세율 제시',
      '즉각 발효는 아니며 2027년 1월 5일 의견수렴 마감 및 1월 25일 공청회를 앞두고 각국의 상호 협상전 치열'
    ],
    expertVerdict: '"대법원 제동으로 무력화된 비상 관세를 무역법 301조로 재편한 미국의 초강수… 1월 공청회 전 양자 협상이 승부처."',
    tags: ['USTR', '섹션301', '14개국관세', '과잉생산', '통상리스크']
  },
  {
    id: 9,
    date: '2026.11.25',
    region: '🇺🇸🇨🇳🇪🇺 미·중·EU 시한',
    regionColor: '#475569',
    headline: '연말연초 관세 시한 & 조기 선적',
    title: '미·EU 철강 시한(12.31) & 미·중 무역휴전(01.10) 임박… 글로벌 \'조기 선적\' 재점화',
    subtitle: 'EU 보복관세 발동 기한 및 미·중 항만수수료·관세 유예 만료 겹쳐 연말 해상 물류 긴장 고조',
    specs: [
      { label: '미·EU 철강 시한', value: '2026년 12월 31일 (15% 상한)' },
      { label: '미·중 휴전 만료', value: '2027년 1월 10일 (부산 합의)' },
      { label: '301조 예외 만료', value: '2027년 1월 9일 (178개 품목)' },
      { label: '물류 파급', value: '태평양·유럽 항로 Frontloading' }
    ],
    keyPoints: [
      '미국이 12월 31일까지 EU 철강·알루미늄 파생상품 관세를 15% 이하로 낮추지 않으면 EU가 대미 관세 특혜 정지 가능',
      '2027년 1월 9~10일 미·중 항만수수료 유예 및 178개 301조 관세 예외·무역 휴전 만료가 연쇄 도래해 관세 환원 우려',
      '머스크·라이너리티카 등 해운업계는 1월 공청회와 휴전 만료를 피하려는 수입사들의 조기 선적(Frontloading) 러시 전망'
    ],
    expertVerdict: '"12월 말부터 1월 중순까지 주요 통상 시한이 집중되면서 글로벌 화주들의 선제 물량 확보 경쟁이 재개됨."',
    tags: ['조기선적', 'Frontloading', '미중휴전만료', '미EU철강관세', '해상운임']
  },
  {
    id: 10,
    date: '2026.11.19',
    region: '🇰🇷 한국',
    regionColor: '#1d4ed8',
    headline: '한국 연간 수출 1조 달러 최초 돌파',
    title: '대한민국, 사상 최초 연간 누적 수출 1조 달러 돌파… 일본 제치고 세계 4번째 기록',
    subtitle: '11월 19일 오후 2시 9분 달성… 미국·독일·중국 이어 1조 달러 클럽 가입',
    specs: [
      { label: '달성 일시', value: '2026년 11월 19일 14:09' },
      { label: '글로벌 순위', value: '세계 4번째 (美·獨·中 이어)' },
      { label: '11월 말 누적', value: '약 1조 500억 달러' },
      { label: '핵심 동력', value: '삼성·SK AI 메모리 초호황' }
    ],
    keyPoints: [
      '건국 이래 처음으로 연간 누적 수출액 1조 달러 고지를 밟으며 미국·독일·중국에 이어 세계 4대 수출 강국 위상 확립',
      'AI 인프라 대전환에 따른 HBM·DRAM·NAND 단가 급등 및 수출 물량 폭발이 결정적 견인차 역할',
      '일본을 앞지르며 글로벌 AI 반도체 공급망의 핵심 생산 기지로서 대한민국 산업 경쟁력을 전 세계에 입증'
    ],
    expertVerdict: '"한국 무역사에 영구히 기록될 역사적 이정표. 1조 달러 시대에 걸맞은 통상 방어력과 시장 다변화가 다음 과제."',
    tags: ['수출1조달러', '세계4위', '반도체초호황', '무역신기록', 'AI인프라']
  }
];

const ITEMS_PER_PAGE = 5;

/**
 * 무역 최신 동향 대시보드 DOM 빌더
 */
export function buildTradeDashboard(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'ai-trends-dashboard editorial-theme opus-cardnews-mode';

  let currentPage = 1;
  let activeRegion = 'all';
  let viewMode: 'cards' | 'slide' = 'cards';
  let activeSlideIndex = 0;

  // 1. 상단 헤더
  const headerSection = document.createElement('div');
  headerSection.className = 'ai-header-section cardnews-header';
  headerSection.innerHTML = `
    <div class="ai-header-top">
      <div class="ai-header-badge-row">
        <span class="ai-badge-live" style="color:#0369a1;">● 최신 무역 동향 아카이브</span>
        <span class="ai-date-range">2026년 11~12월 초 최신순 브리핑 (10선)</span>
      </div>
      <h3 class="ai-main-title">2026 글로벌 무역 최신 동향 10선</h3>
    </div>
  `;
  container.appendChild(headerSection);

  // 2. 필터 툴바
  const toolbar = document.createElement('div');
  toolbar.className = 'ai-toolbar cardnews-toolbar';

  const regions = [
    { id: 'all', label: '전체 (10)' },
    { id: 'korea', label: '한국' },
    { id: 'us-china', label: '미·중' },
    { id: 'eu', label: 'EU' },
    { id: 'etc', label: '기타 (글로벌/해운/에너지)' }
  ];

  toolbar.innerHTML = `
    <div class="ai-filter-pills" id="trade-region-tabs">
      ${regions.map((r) => `
        <button type="button" class="ai-pill-btn ${r.id === 'all' ? 'active' : ''}" data-region="${r.id}">
          ${r.label}
        </button>
      `).join('')}
    </div>
    <div class="cardnews-view-toggle">
      <button type="button" class="cardnews-toggle-btn active" id="trade-view-cards" title="5개씩 목록 보기">
        📑 5개씩 보기
      </button>
      <button type="button" class="cardnews-toggle-btn" id="trade-view-slide" title="한 장씩 보기">
        🖼️ 슬라이드 뷰
      </button>
    </div>
  `;
  container.appendChild(toolbar);

  // 3. 콘텐츠 영역
  const contentArea = document.createElement('div');
  contentArea.className = 'cardnews-content-area';
  contentArea.id = 'trade-content-area';
  container.appendChild(contentArea);

  // 4. 하단 네비게이션
  const paginationBar = document.createElement('div');
  paginationBar.className = 'ai-pagination-bar cardnews-nav-bar';
  paginationBar.id = 'trade-pagination-bar';
  container.appendChild(paginationBar);

  // 필터링
  function getFilteredItems(): TradeCardNews[] {
    return TRADE_CARD_NEWS.filter((item) => {
      if (activeRegion === 'all') return true;
      if (activeRegion === 'korea') return item.region.includes('한국');
      if (activeRegion === 'us-china') return item.region.includes('미·중');
      if (activeRegion === 'eu') return item.region.includes('EU');
      if (activeRegion === 'etc') return !item.region.includes('한국') && !item.region.includes('미·중') && !item.region.includes('EU');
      return true;
    });
  }

  // 카드 렌더러
  function createCardElement(item: TradeCardNews, index: number, isSlideMode = false): HTMLElement {
    const card = document.createElement('article');
    card.className = `cardnews-card ${item.isLatest ? 'is-latest-card' : ''} ${isSlideMode ? 'slide-single-card' : ''}`;
    card.style.setProperty('--maker-color', item.regionColor);

    card.innerHTML = `
      <div class="cardnews-top-row">
        <div class="cardnews-meta-left">
          <span class="cardnews-index">#${String(index + 1).padStart(2, '0')}</span>
          <span class="cardnews-date-badge">${item.date}</span>
          ${item.isLatest ? '<span class="ai-badge-latest">★ 최신</span>' : ''}
          <span class="cardnews-maker-badge" style="background-color: ${item.regionColor}18; color: ${item.regionColor}; border: 1px solid ${item.regionColor}40;">
            ${item.region}
          </span>
          <span class="cardnews-model-pill">${item.headline}</span>
        </div>
      </div>

      <div class="cardnews-title-block">
        <h4 class="cardnews-headline">${item.title}</h4>
        <p class="cardnews-subheadline">${item.subtitle}</p>
      </div>

      <div class="cardnews-specs-grid">
        ${item.specs.map(s => `
          <div class="spec-cell">
            <span class="spec-label">${s.label}</span>
            <strong class="spec-val">${s.value}</strong>
          </div>
        `).join('')}
      </div>

      <div class="cardnews-points-box">
        <div class="points-header">
          <span class="points-icon">📌</span>
          <span class="points-title">핵심 포인트</span>
        </div>
        <ul class="points-list">
          ${item.keyPoints.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>

      <div class="cardnews-verdict-box">
        <span class="verdict-icon">💬</span>
        <div class="verdict-content">
          <span class="verdict-label">전문가 총평</span>
          <p class="verdict-text">${item.expertVerdict}</p>
        </div>
      </div>

      <div class="cardnews-footer">
        <div class="cardnews-tags">
          ${item.tags.map(t => `<span class="cardnews-tag">#${t}</span>`).join('')}
        </div>
        <button type="button" class="cardnews-copy-btn" data-copy-id="${item.id}" title="요약 복사">
          <span>📋 요약 복사</span>
        </button>
      </div>
    `;

    return card;
  }

  // 렌더링
  function render() {
    const filtered = getFilteredItems();
    contentArea.replaceChildren();
    paginationBar.replaceChildren();

    if (viewMode === 'cards') {
      const effectiveTotalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
      if (currentPage > effectiveTotalPages) currentPage = effectiveTotalPages;
      if (currentPage < 1) currentPage = 1;

      const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
      const pageItems = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

      const cardsContainer = document.createElement('div');
      cardsContainer.className = 'cardnews-list';
      pageItems.forEach((item, idx) => {
        cardsContainer.appendChild(createCardElement(item, startIndex + idx, false));
      });
      contentArea.appendChild(cardsContainer);

      // 페이지네이션
      const infoSpan = document.createElement('div');
      infoSpan.className = 'ai-page-info';
      infoSpan.innerHTML = `
        <span>현재 <strong>${currentPage}</strong> / ${effectiveTotalPages} 페이지</span>
        <span class="ai-page-count-sub">(${startIndex + 1} ~ ${Math.min(startIndex + ITEMS_PER_PAGE, filtered.length)}번 / 총 ${filtered.length}건)</span>
      `;

      const navControls = document.createElement('div');
      navControls.className = 'ai-page-controls';

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'ai-page-nav-btn prev';
      prevBtn.innerHTML = '◀ 이전';
      prevBtn.disabled = currentPage === 1;
      prevBtn.addEventListener('click', () => {
        if (currentPage > 1) { currentPage--; render(); container.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
      navControls.appendChild(prevBtn);

      const pagesContainer = document.createElement('div');
      pagesContainer.className = 'ai-page-numbers';
      for (let p = 1; p <= effectiveTotalPages; p++) {
        const pageBtn = document.createElement('button');
        pageBtn.type = 'button';
        pageBtn.className = `ai-page-num-btn ${p === currentPage ? 'active' : ''}`;
        pageBtn.textContent = String(p);
        pageBtn.addEventListener('click', () => {
          if (currentPage !== p) { currentPage = p; render(); container.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
        pagesContainer.appendChild(pageBtn);
      }
      navControls.appendChild(pagesContainer);

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'ai-page-nav-btn next';
      nextBtn.innerHTML = '다음 ▶';
      nextBtn.disabled = currentPage === effectiveTotalPages;
      nextBtn.addEventListener('click', () => {
        if (currentPage < effectiveTotalPages) { currentPage++; render(); container.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
      navControls.appendChild(nextBtn);

      paginationBar.appendChild(infoSpan);
      paginationBar.appendChild(navControls);
    } else {
      // 슬라이드 모드
      if (activeSlideIndex >= filtered.length) activeSlideIndex = filtered.length - 1;
      if (activeSlideIndex < 0) activeSlideIndex = 0;

      const slideWrapper = document.createElement('div');
      slideWrapper.className = 'cardnews-slide-wrapper';
      const currentItem = filtered[activeSlideIndex];
      if (currentItem) {
        slideWrapper.appendChild(createCardElement(currentItem, activeSlideIndex, true));
      }
      contentArea.appendChild(slideWrapper);

      const infoSpan = document.createElement('div');
      infoSpan.className = 'ai-page-info';
      infoSpan.innerHTML = `
        <span>카드 <strong>${activeSlideIndex + 1}</strong> / ${filtered.length}</span>
        <span class="ai-page-count-sub">(${currentItem ? currentItem.headline : ''})</span>
      `;

      const navControls = document.createElement('div');
      navControls.className = 'ai-page-controls';

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'ai-page-nav-btn prev';
      prevBtn.innerHTML = '◀ 이전';
      prevBtn.disabled = activeSlideIndex === 0;
      prevBtn.addEventListener('click', () => { if (activeSlideIndex > 0) { activeSlideIndex--; render(); } });
      navControls.appendChild(prevBtn);

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'ai-page-nav-btn next';
      nextBtn.innerHTML = '다음 ▶';
      nextBtn.disabled = activeSlideIndex === filtered.length - 1;
      nextBtn.addEventListener('click', () => { if (activeSlideIndex < filtered.length - 1) { activeSlideIndex++; render(); } });
      navControls.appendChild(nextBtn);

      paginationBar.appendChild(infoSpan);
      paginationBar.appendChild(navControls);
    }

    // 복사 버튼
    contentArea.querySelectorAll('.cardnews-copy-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const targetBtn = e.currentTarget as HTMLButtonElement;
        const copyId = Number(targetBtn.getAttribute('data-copy-id'));
        const found = TRADE_CARD_NEWS.find((n) => n.id === copyId);
        if (found) {
          const specsStr = found.specs.map(s => `• ${s.label}: ${s.value}`).join('\n');
          const pointsStr = found.keyPoints.map(p => `- ${p}`).join('\n');
          const textToCopy = `[무역 최신 동향] ${found.title}\n📅 ${found.date} | ${found.region}\n\n[주요 지표]\n${specsStr}\n\n[핵심 포인트]\n${pointsStr}\n\n[전문가 총평]\n${found.expertVerdict}`;
          navigator.clipboard.writeText(textToCopy).then(() => {
            const orig = targetBtn.textContent;
            targetBtn.textContent = '✓ 복사 완료';
            targetBtn.classList.add('copied');
            setTimeout(() => { targetBtn.textContent = orig; targetBtn.classList.remove('copied'); }, 1800);
          }).catch(() => { alert('클립보드에 복사되었습니다.'); });
        }
      });
    });
  }

  // 탭 이벤트
  const regionTabs = toolbar.querySelector('#trade-region-tabs');
  regionTabs?.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest('.ai-pill-btn') as HTMLElement;
    if (!target) return;
    const region = target.getAttribute('data-region');
    if (region && region !== activeRegion) {
      activeRegion = region;
      currentPage = 1;
      activeSlideIndex = 0;
      regionTabs.querySelectorAll('.ai-pill-btn').forEach(b => b.classList.remove('active'));
      target.classList.add('active');
      render();
    }
  });

  // 뷰 토글
  const btnCards = toolbar.querySelector('#trade-view-cards');
  const btnSlide = toolbar.querySelector('#trade-view-slide');
  btnCards?.addEventListener('click', () => {
    if (viewMode !== 'cards') { viewMode = 'cards'; btnCards.classList.add('active'); btnSlide?.classList.remove('active'); render(); }
  });
  btnSlide?.addEventListener('click', () => {
    if (viewMode !== 'slide') { viewMode = 'slide'; btnSlide.classList.add('active'); btnCards?.classList.remove('active'); render(); }
  });

  render();
  return container;
}
