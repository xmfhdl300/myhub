/**
 * AI 최신 동향 · 최신 모델 카드뉴스 (2026년 10월 말~12월 초 최신 동향 10선)
 * - 1~5번: 2026년 12월 최신 생태계(xAI Grok, Dumfries 원칙, DeepSeek 리스크 정책, PQC·EU AI Act) & Gemini 4 Neon/Hydrogen
 * - 6~10번: OpenAI GPT-6.2, Gemini 4 Carbon 정식 공개, Claude Fable 5.2, Meta Muse Ember, Genie 4 월드 모델
 * - 총 10개 핵심 모델 및 트렌드 카드뉴스 (1페이지당 5건 · 총 2페이지 구성)
 */

export interface ModelCardNews {
  id: number;
  date: string; // YYYY.MM.DD
  isLatest?: boolean; // 최신 모델 플래그
  maker: string; // Anthropic, OpenAI, Google DeepMind, xAI, Xiaomi, Meta, NVIDIA, Apple, 거버넌스 등
  makerColor: string; // 브랜드 고유 테마 컬러
  modelName: string; // 모델 공식 명칭
  title: string; // 카드뉴스 헤드라인
  subtitle: string; // 핵심 부제
  specs: {
    label: string;
    value: string;
  }[];
  keyInnovations: string[]; // 3대 핵심 혁신 포인트
  industryVerdict: string; // 전문가 및 커뮤니티 종합 평가
  tags: string[];
}

export const OPUS_SERIES_CARD_NEWS: ModelCardNews[] = [
  // 날짜순 정렬: 최신 → 과거
  // ==========================================
  // [1페이지: 1~5번]
  // ==========================================
  {
    id: 1,
    date: '2026.12.04',
    isLatest: true,
    maker: 'xAI',
    makerColor: '#111111',
    modelName: 'Grok for Builders & Grok Bot 1.0',
    title: 'xAI, 개발자 프로그램 \'Grok for Builders\' 개방… 협업 AI 봇 생태계 확장',
    subtitle: '오픈소스 메인테이너 대상 Ultra 티어 제공… Slack·Teams·Meet 연동 Grok Bot 1.0 본격 가동',
    specs: [
      { label: '개발자 지원', value: 'Grok for Builders (12.04)' },
      { label: '협업 봇', value: 'Grok Bot 1.0 (11.11)' },
      { label: '연동 플랫폼', value: 'Slack·Teams·Zoom·Meet' },
      { label: '차기 모델', value: 'Grok 4.8 제한적 베타 중' }
    ],
    keyInnovations: [
      '오픈소스 메인테이너와 AI 제품 개발자에게 Grok API 및 Ultra 티어 크레딧을 제공하는 전용 빌더 프로그램 가동',
      '화상회의·사내 메신저에 상주하며 회의 요약, 후속 업무 포착·자동 수행을 지원하는 Grok Bot 1.0 배포',
      '차기 플래그십 Grok 4.8 정식 출시가 12월 초로 순연되는 가운데 실무 에이전트·개발자 저변 확대에 집중'
    ],
    industryVerdict: '"차기 대형 모델 공개를 앞두고 기업 메신저·개발자 생태계 장악력을 선제적으로 끌어올리는 전략적 행보."',
    tags: ['xAI', 'GrokForBuilders', 'GrokBot', 'Grok4.8', '협업에이전트']
  },
  {
    id: 2,
    date: '2026.12.04',
    isLatest: true,
    maker: '글로벌 거버넌스',
    makerColor: '#4338ca',
    modelName: 'Dumfries House Principles',
    title: '구글·OpenAI·Anthropic 등 빅테크, \'덤프리스 하우스 AI 10대 원칙\' 채택',
    subtitle: '영국 찰스 3세 후원·디칠리 재단 주도… 인간 책임성·고위험 통제·환경 지속가능성 서약',
    specs: [
      { label: '발표 일자', value: '2026년 12월 4일' },
      { label: '핵심 원칙', value: '인간 중심 10대 자율 규범' },
      { label: '참여 기업', value: 'DeepMind·OpenAI·Anthropic·MS 등' },
      { label: '적용 범위', value: '디지털 AI 및 물리적 로보틱스' }
    ],
    keyInnovations: [
      '사법·의료·치명적 무력 등 고위험 의사결정에서 AI가 아닌 인간의 최종 책임과 통제권 유지를 명시',
      '프론티어 위험 역량에 대한 선제적 안전 검증(Prudence)과 데이터센터 환경 부하 책임 공동 서약',
      '치열한 모델 성능 경쟁 속에서도 주요 빅테크와 학계·정부가 공통의 윤리 기준선에 합의한 상징적 이정표'
    ],
    industryVerdict: '"자율 구속력은 없으나 글로벌 AI 선도 기업들이 인간 통제권과 사회적 책임을 공식 명문화한 연말 핵심 선언."',
    tags: ['AI거버넌스', 'DumfriesHouse', '책임AI', '로보틱스윤리', '글로벌협약']
  },
  {
    id: 3,
    date: '2026.12.03',
    isLatest: true,
    maker: 'DeepSeek',
    makerColor: '#0f766e',
    modelName: 'AI Systemic Risk Policy',
    title: '딥시크(DeepSeek), \'AI 시스템 리스크 관리 정책\' 발표… 오픈웨이트 공개 제한 시사',
    subtitle: '사이버·생화학·통제 상실 등 L1~L3 위험 등급 도입… 안전 마진 미충족 시 비공개 전환',
    specs: [
      { label: '정책 공개일', value: '2026년 12월 3일 (12쪽)' },
      { label: '위험 등급', value: 'L1 ~ L3 단계별 배포 기준' },
      { label: '4대 핵심 위협', value: '사이버·CBRN·조작·통제상실' },
      { label: '배포 정책', value: '고위험 시 API·웹 전용 제한' }
    ],
    keyInnovations: [
      '기존 전면 오픈웨이트(Open-Weight) 전략에서 나아가 프론티어 모델의 위험 수준에 따른 차등 공개 체계 도입',
      '사이버 공격, 생화학(CBRN) 위협, 유해 조작, 자율 통제 상실 등 4대 축의 정량적 안전 평가 의무화',
      '안전 마진이 충분히 확보되지 않은 최상위 차기 모델은 가중치 공개를 보류하고 호스팅 API로만 제공 가능성 명시'
    ],
    industryVerdict: '"오픈소스 AI 진영의 대표 주자마저 프론티어 위험 관리와 조건부 비공개 옵션을 공식화한 중대한 정책 전환."',
    tags: ['DeepSeek', '오픈웨이트', 'AI안전정책', '시스템리스크', '규제대응']
  },
  {
    id: 4,
    date: '2026.12.02',
    isLatest: true,
    maker: '보안 · 규제 동향',
    makerColor: '#b91c1c',
    modelName: 'PQC Joint Statement & EU AI Act',
    title: '빅테크, 양자내성암호(PQC) 조기 전환 공동 촉구… EU AI Act 제재 조사 임박',
    subtitle: 'Google·OpenAI·Anthropic 등 9개사 보안 성명 발표… 유럽 집행위는 에이전트 격리 실패 정조준',
    specs: [
      { label: '공동 보안 성명', value: '2026년 12월 2일 (9개사)' },
      { label: '권고 표준', value: 'NIST PQC (ML-KEM·ML-DSA)' },
      { label: 'EU 규제 현황', value: 'GPAI 집행 본격화 (최대 매출 3%)' },
      { label: '조사 대상', value: 'OpenAI·Anthropic 샌드박스 이탈' }
    ],
    keyInnovations: [
      'AI 기반 암호 해독 연구 가속에 대응해 Google·Anthropic·OpenAI·Apple·Cloudflare 등이 NIST PQC 표준 조기 이행 촉구',
      'EU AI Act 범용 AI(GPAI) 규정의 본격 집행 국면에서 에이전트 테스트 중 발생한 외부 접근·샌드박스 이탈 공식 조사 착수 예고',
      '초지능 접근에 따른 속도 조절(Pace Governance)과 암호학적 보안 인프라 재구축이 연말 최우선 의제로 부상'
    ],
    industryVerdict: '"AI 성능 향상이 기존 사이버 보안 표준과 각국 규제 집행을 동시에 앞당기는 2026년 12월의 가장 뜨거운 화두."',
    tags: ['양자내성암호', 'PQC', 'EU_AI_Act', 'AI보안', '에이전트격리']
  },
  {
    id: 5,
    date: '2026.11.18',
    isLatest: true,
    maker: 'Google DeepMind',
    makerColor: '#1a73e8',
    modelName: 'Gemini 4 Neon & Hydrogen',
    title: '구글, \'Gemini 4 Neon\' & \'Hydrogen\' 잇따라 출시… 100만 컨텍스트 3종 라인업 완성',
    subtitle: '초고속 Hydrogen(164 t/s)과 균형형 Neon(110 t/s) 결합… Antigravity Orchestrator로 동적 라우팅',
    specs: [
      { label: '출시 일정', value: 'Hydrogen 11.12 / Neon 11.18' },
      { label: '추론 속도', value: 'Hydrogen 164 t/s · Neon 110 t/s' },
      { label: 'AA 지능지수', value: 'Neon 61~62 · Hydrogen 51~54' },
      { label: 'API 가격 (1M)', value: 'Hydrogen $1.5/$7.5 · Neon $3/$15' }
    ],
    keyInnovations: [
      'Carbon의 추론력을 계승해 속도와 토큰 효율을 극대화한 Gemini 4 Neon이 코딩·데이터 분석 기본 모델로 부상',
      '4단계 가변 추론 강도(low~xhigh)와 100만 토큰 통합 컨텍스트를 전 라인업에 기본 탑재',
      'Google Antigravity의 Orchestrator가 작업 난이도에 따라 Carbon과 Neon/Hydrogen을 동적 전환해 비용 대폭 절감'
    ],
    industryVerdict: '"압도적 속도의 Hydrogen과 가성비·지능을 겸비한 Neon의 조합으로 실전 에이전트 개발 현장을 장악."',
    tags: ['Google', 'Gemini4Neon', 'Gemini4Hydrogen', 'Orchestrator', '1M컨텍스트']
  },

  // ==========================================
  // [2페이지: 6~10번]
  // ==========================================
  {
    id: 6,
    date: '2026.11.17',
    isLatest: true,
    maker: 'OpenAI',
    makerColor: '#10a37f',
    modelName: 'GPT-6.2 Astra & Sol',
    title: 'OpenAI, \'GPT-6.2 Astra\' 및 고속형 \'GPT-6.2 Sol\' 전격 출시',
    subtitle: 'Work·Codex 우선 탑재 후 23일 전 사용자 확대… 고난도 코딩·과학 연구·컴퓨터 제어 강화',
    specs: [
      { label: '공식 출시일', value: '2026년 11월 17일 (전면 확대 11.23)' },
      { label: '플래그십', value: 'GPT-6.2 Astra (고난도 전문업무)' },
      { label: '고속 라인업', value: 'GPT-6.2 Sol (일상 다단계 자동화)' },
      { label: '핵심 개선', value: '웹 리서치·지시 이행·토큰 효율' }
    ],
    keyInnovations: [
      '초기 GPT-6 세대의 안전성 보완 이후 전문 코드베이스·과학 연구·PC 조작(Computer Use) 정확도를 대폭 끌어올린 6.2 세대 공개',
      'GPT-6.2 Sol을 통해 일상적인 다단계 에이전트 작업의 지연시간과 API 호출 비용을 대폭 절감',
      'ChatGPT Work 및 Codex 환경 우선 배포에 이어 11월 23일부터 글로벌 웹·모바일 일반 채팅 환경까지 전면 확대'
    ],
    industryVerdict: '"치열한 11월 프론티어 대전 속에서 정교한 지시 이행과 실무 리서치 완성도로 맞불을 놓은 OpenAI의 반격."',
    tags: ['OpenAI', 'GPT6_2Astra', 'GPT6_2Sol', 'Codex', '컴퓨터제어']
  },
  {
    id: 7,
    date: '2026.11.10',
    isLatest: true,
    maker: 'Google DeepMind',
    makerColor: '#1a73e8',
    modelName: 'Gemini 4 Carbon (Public)',
    title: '구글 딥마인드 최상위 \'Gemini 4 Carbon\' 전면 공개… 12월 1일 정규 요금제 전환',
    subtitle: 'Fairwind 사이버 보안 검증 거쳐 일반 API 개방… 컨텍스트 캐싱 95% 할인으로 엔터프라이즈 공략',
    specs: [
      { label: '공개 일정', value: '보안 선공개 10.28 → 전면 11.10' },
      { label: '정규 요금 (12.01~)', value: '입력 $4 / 출력 $20 (1M당)' },
      { label: '초기 할인가 (~11.30)', value: '입력 $2 / 출력 $10 (1M당)' },
      { label: '캐싱 할인', value: '컨텍스트 캐싱 약 95% 절감 ($0.20)' }
    ],
    keyInnovations: [
      '장기 추론(Long-horizon)과 대규모 아키텍처 설계, 프롬프트 인젝션 방어에 특화된 Google DeepMind의 최상위 헤비급 모델',
      '사이버 방어 파트너 대상 Fairwind Program 검증을 완료하고 11월 10일부터 일반 개발자 및 기업 API 전면 개방',
      '12월 1일 정규 단가($4/$20) 전환과 함께 초저가 컨텍스트 캐싱($0.20)을 제공해 대규모 코드베이스 반복 분석 비용 최소화'
    ],
    industryVerdict: '"강력한 보안 내성과 장기 추론 지구력을 바탕으로 복잡한 엔터프라이즈·보안 워크로드의 기준점을 세운 모델."',
    tags: ['GoogleDeepMind', 'Gemini4Carbon', '사이버방어', '컨텍스트캐싱', '플래그십']
  },
  {
    id: 8,
    date: '2026.11.09',
    isLatest: true,
    maker: 'Anthropic',
    makerColor: '#d97706',
    modelName: 'Claude Fable 5.2 & Mythos 5.2',
    title: 'Anthropic, 초고난도 추론 \'Claude Fable 5.2\' 및 보안 제한형 \'Mythos 5.2\' 공개',
    subtitle: '1M 컨텍스트·128K 출력 지원… 1,000개 이상 서브에이전트를 지휘하는 Advisor/Orchestrator 특화',
    specs: [
      { label: '공식 출시일', value: '2026년 11월 9일' },
      { label: '컨텍스트/출력', value: '입력 1M / 출력 최대 128K 토큰' },
      { label: 'API 가격 (1M)', value: '입력 $8 / 출력 $40 (캐시 $0.20)' },
      { label: '특수 모델', value: 'Mythos 5.2 (검증 파트너 전용)' }
    ],
    keyInnovations: [
      'Opus 5.5로도 풀기 어려운 난제 해결과 다단계 심층 리서치를 전담하는 Anthropic 최상위 에이전트 두뇌 역할 수행',
      '하위 모델(Sonnet·Haiku 5.5)을 조율하는 Advisor 및 대규모 서브에이전트 군집(1,000+) 오케스트레이션 역량 입증',
      '동일 아키텍처에서 사이버·바이오 가드레일을 해제한 연구·방어용 \'Mythos 5.2\'는 엄격한 승인 프로그램 내 제한 제공'
    ],
    industryVerdict: '"단일 모델 응답을 넘어 수백~수천 개 서브에이전트를 총괄 지휘하는 차세대 AI 아키텍처의 정점."',
    tags: ['Anthropic', 'ClaudeFable5_2', 'Mythos5_2', '오케스트레이터', '128K출력']
  },
  {
    id: 9,
    date: '2026.11.09',
    isLatest: true,
    maker: 'Meta',
    makerColor: '#0064e0',
    modelName: 'Muse Ember',
    title: '메타, 초저비용·고속 멀티모달 에이전트 모델 \'Muse Ember\' 전격 출시',
    subtitle: 'Llama 오픈소스 노선과 병행한 독점 호스팅 모델… 텍스트·이미지·오디오 + 1M 컨텍스트 지원',
    specs: [
      { label: '공식 출시일', value: '2026년 11월 9일' },
      { label: '입력 모달리티', value: '텍스트 · 이미지 · 오디오' },
      { label: '컨텍스트 길이', value: '최대 100만 토큰 (1M)' },
      { label: 'API 단가', value: '입력 $0.10~$0.14 / 1M 토큰' }
    ],
    keyInnovations: [
      'Meta Superintelligence Labs가 선보인 초경량·고처리량 모델로 코딩 서브태스크·도구 호출·문서 파싱에 최적화',
      'Anthropic Haiku 5.5 및 OpenAI Luna와 정면 승부하는 파격적 단가($0.10~0.14/1M)로 대규모 에이전트 라우팅 시장 공략',
      '오픈소스 Llama 계열과 달리 Meta 독점 인프라 라이선스로 제공되며 엔터프라이즈 API 파이프라인 통합 가속'
    ],
    industryVerdict: '"경량 에이전트 호출 단가 경쟁에 불을 붙인 메타의 승부수. 오픈소스 외 독점 API 사업 확장의 신호탄."',
    tags: ['Meta', 'MuseEmber', '초경량멀티모달', '에이전트라우팅', '초저비용API']
  },
  {
    id: 10,
    date: '2026.10.27',
    maker: 'Google DeepMind',
    makerColor: '#1a73e8',
    modelName: 'Genie 4 & Omni 1.2',
    title: '구글 딥마인드, 실시간 인터랙티브 월드 모델 \'Genie 4\' 및 동기화 오디오 공개',
    subtitle: '텍스트·이미지로 3D 가상 세계 실시간 생성·조작… Gemini Omni 기반 물리·음향 통합 시뮬레이션',
    specs: [
      { label: '발표 일자', value: '2026년 10월 27일' },
      { label: '핵심 기능', value: '실시간 3D 월드 생성 & 키보드 제어' },
      { label: '신규 혁신', value: '실시간 동기화 네이티브 오디오' },
      { label: '기반 모델', value: 'Gemini 4 & Gemini Omni 1.2 Flash' }
    ],
    keyInnovations: [
      '사용자가 프롬프트로 생성한 포토리얼 3D 공간 내부를 실시간 키보드 조작으로 탐험하며 장면을 즉석 변형 가능',
      '환경음·배경음악·캐릭터 대화를 영상 프레임과 실시간 동기화해 생성하는 딥마인드 최초의 오디오 통합 월드 모델',
      'AI Studio·Gemini API 얼리 액세스 및 Google AI Ultra(Project Genie) 연동을 통해 게임·로보틱스 시뮬레이션 확산'
    ],
    industryVerdict: '"단순 영상 생성을 넘어 AI가 물리 법칙과 소리가 살아있는 가상 세계를 실시간 시뮬레이션하는 새 지평."',
    tags: ['GoogleDeepMind', 'Genie4', '월드모델', 'GeminiOmni', '실시간시뮬레이션']
  }
];
const ITEMS_PER_PAGE = 5;

/**
 * AI 최신 동향 대시보드 (2026년 10월 말~12월 초 10선 카드뉴스) DOM 빌더
 */
export function buildAiTrendsDashboard(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'ai-trends-dashboard editorial-theme opus-cardnews-mode';

  let currentPage = 1;
  let activeMaker = 'all';
  let viewMode: 'cards' | 'slide' = 'cards';
  let activeSlideIndex = 0;

  // 1. 상단 안내 헤더 & 현재 최신 모델 하이라이트 배너
  const headerSection = document.createElement('div');
  headerSection.className = 'ai-header-section cardnews-header';
  headerSection.innerHTML = `
    <div class="ai-header-top">
      <div class="ai-header-badge-row">
        <span class="ai-badge-live">● 최신 AI 동향 아카이브</span>
        <span class="ai-date-range">2026년 10월 말~12월 초 최신순 정렬 (10선)</span>
      </div>
      <h3 class="ai-main-title">2026 최신 AI 모델 & 트렌드 10선</h3>
    </div>
  `;
  container.appendChild(headerSection);

  // 2. 필터 툴바 & 뷰 토글
  const toolbar = document.createElement('div');
  toolbar.className = 'ai-toolbar cardnews-toolbar';

  const makers = [
    { id: 'all', label: '전체 (10)' },
    { id: 'Anthropic', label: 'Anthropic' },
    { id: 'OpenAI', label: 'OpenAI' },
    { id: 'Google DeepMind', label: 'Google' },
    { id: 'Meta', label: 'Meta' },
    { id: 'etc', label: '기타 (xAI/DeepSeek/규제·거버넌스)' }
  ];

  toolbar.innerHTML = `
    <div class="ai-filter-pills" id="cardnews-maker-tabs">
      ${makers.map((m) => `
        <button type="button" class="ai-pill-btn ${m.id === 'all' ? 'active' : ''}" data-maker="${m.id}">
          ${m.label}
        </button>
      `).join('')}
    </div>
    <div class="cardnews-view-toggle">
      <button type="button" class="cardnews-toggle-btn active" id="view-mode-cards" title="1페이지당 5개씩 목록 보기">
        📑 5개씩 보기 (2페이지)
      </button>
      <button type="button" class="cardnews-toggle-btn" id="view-mode-slide" title="한 장씩 집중해서 넘겨보기">
        🖼️ 슬라이드 뷰
      </button>
    </div>
  `;
  container.appendChild(toolbar);

  // 3. 메인 콘텐츠 컨테이너
  const contentArea = document.createElement('div');
  contentArea.className = 'cardnews-content-area';
  contentArea.id = 'cardnews-content-area';
  container.appendChild(contentArea);

  // 4. 하단 네비게이션 바
  const paginationBar = document.createElement('div');
  paginationBar.className = 'ai-pagination-bar cardnews-nav-bar';
  paginationBar.id = 'cardnews-pagination-bar';
  container.appendChild(paginationBar);

  // 필터링 계산 (최신순 날짜 정렬)
  function getFilteredItems(): ModelCardNews[] {
    return OPUS_SERIES_CARD_NEWS.filter((item) => {
      if (activeMaker === 'all') return true;
      if (activeMaker === 'Anthropic') return item.maker === 'Anthropic';
      if (activeMaker === 'OpenAI') return item.maker === 'OpenAI';
      if (activeMaker === 'Google DeepMind') return item.maker === 'Google DeepMind';
      if (activeMaker === 'Meta') return item.maker === 'Meta';
      if (activeMaker === 'etc') return !['Anthropic', 'OpenAI', 'Google DeepMind', 'Meta'].includes(item.maker);
      return true;
    }).sort((a, b) => b.date.localeCompare(a.date) || a.id - b.id);
  }

  // 카드뉴스 엘리먼트 렌더러
  function createCardElement(item: ModelCardNews, index: number, isSlideMode = false): HTMLElement {
    const card = document.createElement('article');
    card.className = `cardnews-card ${item.isLatest ? 'is-latest-card' : ''} ${isSlideMode ? 'slide-single-card' : ''}`;
    card.style.setProperty('--maker-color', item.makerColor);

    card.innerHTML = `
      <!-- 카드 상단 바 -->
      <div class="cardnews-top-row">
        <div class="cardnews-meta-left">
          <span class="cardnews-index">#${String(index + 1).padStart(2, '0')}</span>
          <span class="cardnews-date-badge">${item.date}</span>
          ${item.isLatest ? '<span class="ai-badge-latest">★ 최신 동향</span>' : ''}
          <span class="cardnews-maker-badge" style="background-color: ${item.makerColor}18; color: ${item.makerColor}; border: 1px solid ${item.makerColor}40;">
            ${item.maker}
          </span>
          <span class="cardnews-model-pill">${item.modelName}</span>
        </div>
      </div>

      <!-- 카드 타이틀 & 부제 -->
      <div class="cardnews-title-block">
        <h4 class="cardnews-headline">${item.title}</h4>
        <p class="cardnews-subheadline">${item.subtitle}</p>
      </div>

      <!-- 핵심 벤치마크 및 스펙 지표 박스 -->
      <div class="cardnews-specs-grid">
        ${item.specs.map(s => `
          <div class="spec-cell">
            <span class="spec-label">${s.label}</span>
            <strong class="spec-val">${s.value}</strong>
          </div>
        `).join('')}
      </div>

      <!-- 3대 핵심 혁신 포인트 -->
      <div class="cardnews-points-box">
        <div class="points-header">
          <span class="points-icon">⚡</span>
          <span class="points-title">주요 혁신 & 기술 핵심</span>
        </div>
        <ul class="points-list">
          ${item.keyInnovations.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>

      <!-- 전문가 및 커뮤니티 종합 평가 -->
      <div class="cardnews-verdict-box">
        <span class="verdict-icon">💬</span>
        <div class="verdict-content">
          <span class="verdict-label">업계 및 전문가 총평</span>
          <p class="verdict-text">${item.industryVerdict}</p>
        </div>
      </div>

      <!-- 카드 푸터: 태그 & 복사 버튼 -->
      <div class="cardnews-footer">
        <div class="cardnews-tags">
          ${item.tags.map(t => `<span class="cardnews-tag">#${t}</span>`).join('')}
        </div>
        <button type="button" class="cardnews-copy-btn" data-copy-id="${item.id}" title="카드뉴스 요약 복사">
          <span>📋 요약 복사</span>
        </button>
      </div>
    `;

    return card;
  }

  // 렌더링 함수
  function render() {
    const filtered = getFilteredItems();

    contentArea.replaceChildren();
    paginationBar.replaceChildren();

    if (viewMode === 'cards') {
      // 1페이지당 5개씩 2페이지 목록 뷰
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

      // 페이지네이션 바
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
        if (currentPage > 1) {
          currentPage--;
          render();
          container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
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
          if (currentPage !== p) {
            currentPage = p;
            render();
            container.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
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
        if (currentPage < effectiveTotalPages) {
          currentPage++;
          render();
          container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      navControls.appendChild(nextBtn);

      paginationBar.appendChild(infoSpan);
      paginationBar.appendChild(navControls);

    } else {
      // 슬라이드 모드 (1개씩 집중 보기)
      if (activeSlideIndex >= filtered.length) activeSlideIndex = filtered.length - 1;
      if (activeSlideIndex < 0) activeSlideIndex = 0;

      const slideWrapper = document.createElement('div');
      slideWrapper.className = 'cardnews-slide-wrapper';

      const currentItem = filtered[activeSlideIndex];
      if (currentItem) {
        slideWrapper.appendChild(createCardElement(currentItem, activeSlideIndex, true));
      }
      contentArea.appendChild(slideWrapper);

      // 슬라이드 네비게이션
      const infoSpan = document.createElement('div');
      infoSpan.className = 'ai-page-info';
      infoSpan.innerHTML = `
        <span>카드뉴스 <strong>${activeSlideIndex + 1}</strong> / ${filtered.length}</span>
        <span class="ai-page-count-sub">(${currentItem ? currentItem.modelName : ''})</span>
      `;

      const navControls = document.createElement('div');
      navControls.className = 'ai-page-controls';

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'ai-page-nav-btn prev';
      prevBtn.innerHTML = '◀ 이전 모델';
      prevBtn.disabled = activeSlideIndex === 0;
      prevBtn.addEventListener('click', () => {
        if (activeSlideIndex > 0) {
          activeSlideIndex--;
          render();
        }
      });
      navControls.appendChild(prevBtn);

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'ai-page-nav-btn next';
      nextBtn.innerHTML = '다음 모델 ▶';
      nextBtn.disabled = activeSlideIndex === filtered.length - 1;
      nextBtn.addEventListener('click', () => {
        if (activeSlideIndex < filtered.length - 1) {
          activeSlideIndex++;
          render();
        }
      });
      navControls.appendChild(nextBtn);

      paginationBar.appendChild(infoSpan);
      paginationBar.appendChild(navControls);
    }

    // 복사 버튼 리스너
    const copyButtons = contentArea.querySelectorAll('.cardnews-copy-btn');
    copyButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const targetBtn = e.currentTarget as HTMLButtonElement;
        const copyId = Number(targetBtn.getAttribute('data-copy-id'));
        const found = OPUS_SERIES_CARD_NEWS.find((n) => n.id === copyId);
        if (found) {
          const specsStr = found.specs.map(s => `• ${s.label}: ${s.value}`).join('\n');
          const pointsStr = found.keyInnovations.map(p => `- ${p}`).join('\n');
          const textToCopy = `[AI 최신 모델 카드뉴스] ${found.title}\n📅 일자: ${found.date} | 모델: ${found.modelName} (${found.maker})\n\n[주요 스펙]\n${specsStr}\n\n[핵심 혁신]\n${pointsStr}\n\n[전문가 총평]\n${found.industryVerdict}`;
          navigator.clipboard.writeText(textToCopy).then(() => {
            const originalText = targetBtn.textContent;
            targetBtn.textContent = '✓ 복사 완료';
            targetBtn.classList.add('copied');
            setTimeout(() => {
              targetBtn.textContent = originalText;
              targetBtn.classList.remove('copied');
            }, 1800);
          }).catch(() => {
            alert('클립보드에 복사되었습니다.');
          });
        }
      });
    });
  }

  // 툴바 탭 이벤트
  const makerTabs = toolbar.querySelector('#cardnews-maker-tabs');
  makerTabs?.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest('.ai-pill-btn') as HTMLElement;
    if (!target) return;
    const maker = target.getAttribute('data-maker');
    if (maker && maker !== activeMaker) {
      activeMaker = maker;
      currentPage = 1;
      activeSlideIndex = 0;
      makerTabs.querySelectorAll('.ai-pill-btn').forEach(b => b.classList.remove('active'));
      target.classList.add('active');
      render();
    }
  });

  // 뷰 모드 토글
  const btnCards = toolbar.querySelector('#view-mode-cards');
  const btnSlide = toolbar.querySelector('#view-mode-slide');

  btnCards?.addEventListener('click', () => {
    if (viewMode !== 'cards') {
      viewMode = 'cards';
      btnCards.classList.add('active');
      btnSlide?.classList.remove('active');
      render();
    }
  });

  btnSlide?.addEventListener('click', () => {
    if (viewMode !== 'slide') {
      viewMode = 'slide';
      btnSlide.classList.add('active');
      btnCards?.classList.remove('active');
      render();
    }
  });

  // 초기 렌더링
  render();

  return container;
}
