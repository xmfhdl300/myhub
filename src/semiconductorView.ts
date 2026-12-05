/**
 * 반도체 최신 동향 · 글로벌 세미컨덕터 카드뉴스 (2026년 11~12월 초)
 * - 날짜순(최신→과거) 정렬
 * - 총 10개 핵심 반도체 뉴스 (1페이지당 5건 · 총 2페이지 구성)
 */

export interface SemiconductorCardNews {
  id: number;
  date: string;
  isLatest?: boolean;
  categoryKey: 'memory' | 'foundry' | 'policy';
  sector: string;
  sectorColor: string;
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

export const SEMICONDUCTOR_CARD_NEWS: SemiconductorCardNews[] = [
  // 날짜순 정렬: 최신 → 과거
  {
    id: 1,
    date: '2026.12 초',
    isLatest: true,
    categoryKey: 'memory',
    sector: '💾 메모리·HBM',
    sectorColor: '#1d4ed8',
    headline: 'AWS Trainium4, 삼성·SK HBM4 탑재',
    title: 'AWS re:Invent 2026: 차기 AI 칩 \'Trainium4\'에 HBM4·HBM4E 탑재 공식화… 삼성·SK와 협상',
    subtitle: '2027년 하반기 출시 목표… 엔비디아 이어 빅테크 자체 가속기까지 차세대 HBM4 쟁탈전 가열',
    specs: [
      { label: '발표 무대', value: 'AWS re:Invent 2026' },
      { label: '탑재 가속기', value: 'Trainium4 (2027 하반기)' },
      { label: '적용 메모리', value: '차세대 HBM4 · HBM4E' },
      { label: '공급 협의사', value: '삼성전자 · SK하이닉스' }
    ],
    keyPoints: [
      'AWS 및 안나푸르나 랩스 경영진이 차기 AI 학습 가속기 Trainium4에 HBM4·HBM4E를 적용한다고 공식 확인',
      '삼성전자와 SK하이닉스 양사와 대규모 고속 메모리 물량 배정 및 공급 조건을 둘러싼 심층 상업 협상 진행 중',
      '빅테크 자체 ASIC까지 HBM4 세대로 전환되면서 한국 메모리 양강의 협상력과 중장기 수주 기반 한층 강화'
    ],
    expertVerdict: '"GPU 진영뿐 아니라 하이퍼스케일러 자체 칩(ASIC)까지 HBM4를 표준으로 채택하며 메모리 슈퍼사이클을 뒷받침."',
    tags: ['AWS', 'Trainium4', 'HBM4', '삼성전자', 'SK하이닉스']
  },
  {
    id: 2,
    date: '2026.12.01',
    isLatest: true,
    categoryKey: 'policy',
    sector: '📈 시장 전망',
    sectorColor: '#0369a1',
    headline: 'WSTS 2026년 1.8조$ 전망',
    title: 'WSTS, 2026 세계 반도체 시장 1.8조 달러(+126.6%) 전망… 메모리 사상 첫 1조 달러 돌파',
    subtitle: 'AI 인프라 투자 폭증으로 기존 전망치 2,920억$ 상향… 2027년 2.6조 달러(+44.1%) 성장 예고',
    specs: [
      { label: '2026 시장 규모', value: '1.8조 달러 (+126.6% YoY)' },
      { label: '메모리 부문', value: '1조 달러 첫 돌파 (+345%)' },
      { label: '2027 시장 전망', value: '약 2.6조 달러 (+44.1%)' },
      { label: '발표 기관', value: 'WSTS (2026.12.01)' }
    ],
    keyPoints: [
      '세계반도체시장통계기구(WSTS)가 2026년 가을 전망에서 AI 서버·HBM 수요 폭증을 반영해 연간 성장률을 126.6%로 대폭 상향',
      '특히 메모리 반도체 단일 부문이 전년 대비 약 345% 급증하며 사상 최초로 연간 매출 1조 달러 고지를 넘어설 것으로 추산',
      '2027년에도 메모리(+50%) 중심의 성장세가 이어지며 전체 반도체 시장이 2.6조 달러 규모로 확대될 전망'
    ],
    expertVerdict: '"반도체 산업이 연 1조 달러 시대를 넘어 2조 달러 시대로 직행하는 전례 없는 AI 구조적 슈퍼사이클."',
    tags: ['WSTS', '반도체1.8조달러', '메모리1조달러', 'AI슈퍼사이클', '시장전망']
  },
  {
    id: 3,
    date: '2026.12.01',
    isLatest: true,
    categoryKey: 'policy',
    sector: '🇰🇷 한국 반도체',
    sectorColor: '#059669',
    headline: '한국 11월 반도체 수출 629.8억$',
    title: '한국 11월 반도체 수출 629.8억 달러(+264.9%) 역대 최고… 전체 수출의 51.8% 점유',
    subtitle: 'HBM·고성능 DRAM·데이터센터 eSSD 동반 호황… 9월(603억$) 기록 두 달 만에 재경신',
    specs: [
      { label: '11월 반도체 수출', value: '629.8억 달러 (+264.9%)' },
      { label: '전체 수출 비중', value: '사상 첫 51.8% 돌파' },
      { label: '연계 컴퓨터(eSSD)', value: '71.3억 달러 (+410.3%)' },
      { label: '누적 국가 수출', value: '1~11월 1.05조 달러' }
    ],
    keyPoints: [
      '산업통상자원부·관세청 집계 기준 단일 월간 반도체 수출액이 사상 처음으로 629.8억 달러에 도달하며 종전 최고치 경신',
      '한국 월간 총수출(1,216.4억 달러) 중 반도체 단일 품목 비중이 사상 최초로 절반을 넘어선 51.8% 기록',
      'HBM과 서버용 DRAM뿐 아니라 AI 데이터센터향 기업용 SSD(eSSD) 급증으로 컴퓨터 수출(+410.3%)까지 동반 폭증'
    ],
    expertVerdict: '"대한민국 1조 달러 수출 시대를 열어젖힌 절대 엔진. HBM·eSSD 고부가 믹스가 단가와 물량을 동시 견인."',
    tags: ['반도체수출', '629억달러', 'HBM', 'eSSD', '한국무역']
  },
  {
    id: 4,
    date: '2026.11 말',
    isLatest: true,
    categoryKey: 'policy',
    sector: '🇪🇺🇺🇸 장비·통제',
    sectorColor: '#b91c1c',
    headline: 'ASML·미국 MATCH Act 충돌',
    title: '미국 \'MATCH Act\' 대중 반도체 장비 통제 압박에 네덜란드·EU 반발… ASML CEO 경고',
    subtitle: '美 의회 150일 내 동맹국 동조 강제 추진… ASML "DUV 전면 봉쇄는 중국 자체 개발만 가속"',
    specs: [
      { label: '쟁점 법안', value: '미국 초당적 MATCH Act' },
      { label: '강제 조항', value: '150일 내 미동조 시 일방 제재' },
      { label: 'ASML 우려', value: '中 내 DUV 가동·유지보수 중단' },
      { label: '유럽 반응', value: '네덜란드 총리·EU 공식 반대' }
    ],
    keyPoints: [
      '미국 의회가 네덜란드·일본 등 동맹국에 대중국 반도체 장비 수출 통제 동참을 강제하는 MATCH Act의 국방수권법 편입을 추진',
      '크리스토프 푸케 ASML CEO는 최첨단 EUV 통제는 수용하나 범용·이머전 DUV까지 전면 차단하면 중국의 국산화를 두세 배 가속할 것이라 경고',
      '네덜란드 로브 예턴 총리와 EU 통상 당국은 "동맹 간 통제는 강요가 아닌 합의여야 한다"며 미 행정부·의회에 강하게 이의 제기'
    ],
    expertVerdict: '"미국의 역외 통제 압박이 한·미·일·유럽 장비·소재 동맹 내부의 통상 균열로 번지는 중대 분수령."',
    tags: ['ASML', 'MATCH_Act', 'DUV노광기', '반도체장비통제', '미유럽갈등']
  },
  {
    id: 5,
    date: '2026.11 말',
    isLatest: true,
    categoryKey: 'foundry',
    sector: '🏭 파운드리',
    sectorColor: '#0f766e',
    headline: 'TSMC 2nm→A14 직행 & 3D-DRAM',
    title: 'TSMC, 2nm(N2U)→A14(1.4nm) 직행 추세 확인… NVIDIA \'3D-DRAM\'·HBM4 동맹 부각',
    subtitle: '주요 고객사 A16 공정 건너뛰고 2028년 A14 이동… 엔비디아는 TSMC의 3D-DRAM 진입 타진',
    specs: [
      { label: '2nm 확장', value: 'N2U (2028 최적화 플랫폼)' },
      { label: '로드맵 변화', value: '다수 고객 A16 건너뛰고 A14행' },
      { label: '베이스 다이', value: '4nm 로직 다이 위탁 생산' },
      { label: '신규 이슈', value: 'NVIDIA, 3D-DRAM 참여 타진' }
    ],
    keyPoints: [
      'TSMC OIP 포럼서 공개된 로드맵에 따르면 2nm 풀부킹 속에서 다수 팹리스가 A16을 건너뛰고 2028년 A14(1.4nm)로 직행할 전망',
      '기존 N2 설계 호환성을 유지하면서 전력·성능을 개선한 2nm 최종 최적화 버전 \'N2U\'를 2028년 옵션으로 추가 제시',
      '엔비디아가 공급망 다변화를 위해 TSMC 측에 차세대 3D-DRAM 제조 가능성을 타진하며 파운드리-메모리 경계 변화 예고'
    ],
    expertVerdict: '"초미세 공정 로드맵의 재편과 함께 AI 칩 패권이 3D 패키징·로직 베이스 다이·신규 메모리 아키텍처로 수렴 중."',
    tags: ['TSMC', '2nm', 'A14공정', '3D_DRAM', 'HBM4베이스다이']
  },
  {
    id: 6,
    date: '2026.11 중순',
    isLatest: true,
    categoryKey: 'memory',
    sector: '🟢 AI 가속기·HBM',
    sectorColor: '#16a34a',
    headline: 'NVIDIA Rubin & 3,910억$ 약정',
    title: '엔비디아 \'Vera Rubin\'에 SK하이닉스 12단 36GB HBM4 부각… 구매 약정 3,910억$ 돌파',
    subtitle: '96GB SOCAMM2 모듈 동시 전시… 메모리 장기 확보 위해 521조 원 이상 공급 계약 체결',
    specs: [
      { label: '차세대 플랫폼', value: 'NVIDIA Vera Rubin' },
      { label: '핵심 HBM4', value: 'SK하이닉스 12단 36GB HBM4' },
      { label: '모듈 확장', value: '96GB SOCAMM2 저전력 모듈' },
      { label: '장기 구매 약정', value: '약 3,910억 달러 (521조원+)' }
    ],
    keyPoints: [
      'SK하이닉스가 주요 기술 포럼서 엔비디아 Vera Rubin 슈퍼칩과 결합된 12단 36GB HBM4 및 96GB SOCAMM2를 전격 시연',
      '엔비디아 11월 중순 재무 공시 기준 다년간 구매 약정 규모가 약 3,910억 달러까지 폭증하며 선단 메모리 물량 선점 의지 확인',
      'Rubin 및 Rubin Ultra 세대의 수율·발열·핀 속도 균형을 맞추기 위해 8단·12단·16단 HBM4 구성 최적화 진행 중'
    ],
    expertVerdict: '"3,910억 달러에 달하는 엔비디아의 구매 약정은 AI 메모리 호황이 단기 버블이 아님을 보여주는 가장 확실한 지표."',
    tags: ['NVIDIA', 'VeraRubin', 'HBM4', 'SOCAMM2', 'SK하이닉스']
  },
  {
    id: 7,
    date: '2026.11 말',
    isLatest: true,
    categoryKey: 'memory',
    sector: '🔵 메모리·패키징',
    sectorColor: '#4338ca',
    headline: 'HBM4 4nm 베이스다이 & 메모리 다이어트',
    title: '삼성·SK HBM4 기술 대전: 4nm 커스텀 베이스다이 경쟁 속 \'메모리 다이어트\' 부상',
    subtitle: '삼성 HBM4 공정 80% 수율 마일스톤 추격… 인프라 비용 절감용 8단 최적화·2028 수급 논쟁 가열',
    specs: [
      { label: '베이스 다이 공정', value: '삼성 파운드리 4nm(SF4) 할당' },
      { label: '삼성 수율 진전', value: '타깃 공정 약 80% 마일스톤' },
      { label: '최신 설계 트렌드', value: '메모리 다이어트 (8단·저전력)' },
      { label: '금융권 시각', value: '노무라 등 2028년 변동성 주시' }
    ],
    keyPoints: [
      'HBM4부터 베이스 다이에 고객 맞춤형 로직·PHY가 통합되면서 삼성전자가 SF4 파운드리·메모리·패키징 일괄(Turnkey) 강점 총동원',
      'AI 인프라 도입 비용 급증에 따라 성능을 유지하면서도 HBM 적층 수(8단 등)와 메모리 풋프린트를 줄이는 \'메모리 다이어트\' 논의 확산',
      '글로벌 투자은행들은 현 수요 호황을 인정하면서도 2028년 이후 장기계약(LTA) 및 NAND 가격 변동성 리스크를 경계하는 시각 병존'
    ],
    expertVerdict: '"단순 적층 수 경쟁에서 벗어나 파운드리 커스텀 로직 결합과 TCO(총소유비용) 효율화가 HBM4 승부처로 이동."',
    tags: ['삼성전자', '커스텀HBM4', 'SF4파운드리', '메모리다이어트', '수율경쟁']
  },
  {
    id: 8,
    date: '2026.11.19',
    categoryKey: 'policy',
    sector: '🛡️ 수출통제·클라우드',
    sectorColor: '#dc2626',
    headline: '미 BIS 원격 AI 칩 접근 통제',
    title: '미 상무부 BIS \'원격 AI 반도체 접근 통제(IFR)\' 발효… 제3국 데이터센터 임대까지 규제',
    subtitle: '동남아·브라질 등 우회 허브 및 D:5 국가 원격 컴퓨팅 허가제 도입… 중국 빅테크 국산 칩 전환 검토',
    specs: [
      { label: '규정 발효일', value: '2026년 11월 19일 (관보 게재)' },
      { label: '핵심 대상', value: 'ECCN 3A090/4A090 원격 접근' },
      { label: '허가 임계치', value: '합산 TPP 1,200만 초과 클라우드' },
      { label: '시장 파급', value: '中 빅테크 AI 칩 예산 재검토' }
    ],
    keyPoints: [
      '물리적 칩 반출뿐 아니라 동남아(인니·말레이·싱가포르·태국) 및 브라질 등 제3국 데이터센터를 통한 클라우드·원격 접속을 수출로 간주',
      '우려국(D:5 등) 본사 기업에 합산 연산량(TPP) 1,200만 초과 연산 자원을 제공하는 해외 데이터센터에 엄격한 라이선스 의무 부여',
      '텐센트·알리바바·바이트댄스 등 중국 빅테크가 자국산 AI 칩 전환을 검토하면서 향후 글로벌 HBM 수요 변화 여부에 촉각'
    ],
    expertVerdict: '"반도체 규제의 국경이 \'물리적 실리콘\'에서 \'원격 클라우드 컴퓨팅\'까지 확장되며 글로벌 데이터센터 지도를 재편 중."',
    tags: ['미국BIS', '수출통제', '원격AI클라우드', 'IFR', '데이터센터규제']
  },
  {
    id: 9,
    date: '2026.11.18',
    categoryKey: 'foundry',
    sector: '🔷 파운드리·패키징',
    sectorColor: '#0068b5',
    headline: '인텔 18A-P 첫 고객 & MS EMIB',
    title: '인텔 파운드리, \'18A-P\' 첫 외부 대형 고객 확보… MS는 Azure 칩에 EMIB 패키징 채택',
    subtitle: 'TomorrowX 서밋 발표… 18A 수율 70~80% 안착 & 삼성·SK·마이크론 HBM 패키징 인증 완료',
    specs: [
      { label: '발표 일자', value: '2026년 11월 18일 (오스틴)' },
      { label: '선단 공정 수주', value: '18A-P 첫 외부 장기 고객 확보' },
      { label: '패키징 대형 수주', value: 'Microsoft Azure (EMIB 채택)' },
      { label: 'HBM 생태계', value: '삼성·SK·마이크론 HBM 인증 완료' }
    ],
    keyPoints: [
      '립부 탄 인텔 CEO와 푸슈카르 라나데 CTO가 성능 강화형 18A-P 공정(18A 수율 70~80%대 도달)의 첫 외부 고객 계약 공식 발표',
      '마이크로소프트가 TSMC CoWoS 병목을 분산하기 위해 차세대 Azure 자체 데이터센터 칩 패키징에 인텔 EMIB 기술 채택 확정',
      '인텔 파운드리가 삼성·SK하이닉스·마이크론의 HBM 인증을 모두 마치며 비(非)TSMC 첨단 AI 패키징 대안 공급망으로 부상'
    ],
    expertVerdict: '"TSMC CoWoS 독점 병목 속에서 인텔이 EMIB 패키징과 18A-P 외주 수주로 파운드리 재기의 결정적 교두보 확보."',
    tags: ['인텔파운드리', '18A_P', 'Microsoft', 'EMIB패키징', 'HBM인증']
  },
  {
    id: 10,
    date: '2026.11.12',
    categoryKey: 'foundry',
    sector: '🔴 AI GPU·HPC',
    sectorColor: '#e11d48',
    headline: 'AMD 432GB HBM4 \'MI430X\'',
    title: 'AMD, 432GB HBM4 탑재 \'Instinct MI430X\' 공개… 랙 스케일 Helios로 추론·HPC 공략',
    subtitle: 'CDNA 5 아키텍처 기반 FP64 네이티브 지원… 美 오크리지·유럽 국가 슈퍼컴퓨터 채택 확정',
    specs: [
      { label: '발표 일자', value: '2026년 11월 12일 (SC26 전야)' },
      { label: '메모리 용량', value: '432GB HBM4 (CDNA 5 기반)' },
      { label: '라인업 확장', value: 'MI430X · MI450X · MI455X' },
      { label: '핵심 채택처', value: '오크리지 Discovery · EU Alice 등' }
    ],
    keyPoints: [
      '고정밀 과학 연산용 네이티브 FP64와 대용량 432GB HBM4를 결합한 MI430X를 공개해 소버린 AI 및 국가 슈퍼컴 수요 정조준',
      '추론·대규모 학습용 MI450X·MI455X 및 랙 스케일 \'Helios\'·Pollara 400 AI NIC과 결합한 풀스택 데이터센터 포트폴리오 완성',
      '초장문 추론 모델 구동에서 높은 메모리 용량과 대역폭 강점을 앞세워 주요 클라우드 공급사향 물량 확대 중'
    ],
    expertVerdict: '"432GB HBM4 대역폭과 랙 스케일 생태계를 앞세워 엔비디아 독주 체제에 균열을 내는 AMD의 강력한 대안 카드."',
    tags: ['AMD', 'InstinctMI430X', 'HBM4_432GB', 'Helios랙', '슈퍼컴퓨팅']
  }
];

const ITEMS_PER_PAGE = 5;

/**
 * 반도체 최신 동향 대시보드 (2026년 11~12월 초 10선 카드뉴스) DOM 빌더
 */
export function buildSemiconductorDashboard(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'ai-trends-dashboard editorial-theme opus-cardnews-mode';

  let currentPage = 1;
  let activeFilter: 'all' | 'memory' | 'foundry' | 'policy' = 'all';
  let viewMode: 'cards' | 'slide' = 'cards';
  let activeSlideIndex = 0;

  // 1. 상단 헤더
  const headerSection = document.createElement('div');
  headerSection.className = 'ai-header-section cardnews-header';
  headerSection.innerHTML = `
    <div class="ai-header-top">
      <div class="ai-header-badge-row">
        <span class="ai-badge-live" style="color:#4338ca;">● 최신 반도체 동향 아카이브</span>
        <span class="ai-date-range">2026년 11~12월 초 최신순 브리핑 (10선)</span>
      </div>
      <h3 class="ai-main-title">2026 글로벌 반도체 최신 동향 10선</h3>
    </div>
  `;
  container.appendChild(headerSection);

  // 2. 필터 툴바
  const toolbar = document.createElement('div');
  toolbar.className = 'ai-toolbar cardnews-toolbar';

  const filters = [
    { id: 'all', label: '전체 (10)' },
    { id: 'memory', label: '메모리·HBM' },
    { id: 'foundry', label: '파운드리·AI칩' },
    { id: 'policy', label: '시장·수출통제' }
  ];

  toolbar.innerHTML = `
    <div class="ai-filter-pills" id="semi-filter-tabs">
      ${filters.map((f) => `
        <button type="button" class="ai-pill-btn ${f.id === 'all' ? 'active' : ''}" data-filter="${f.id}">
          ${f.label}
        </button>
      `).join('')}
    </div>
    <div class="cardnews-view-toggle">
      <button type="button" class="cardnews-toggle-btn active" id="semi-view-cards" title="5개씩 목록 보기">
        📑 5개씩 보기
      </button>
      <button type="button" class="cardnews-toggle-btn" id="semi-view-slide" title="한 장씩 보기">
        🖼️ 슬라이드 뷰
      </button>
    </div>
  `;
  container.appendChild(toolbar);

  // 3. 콘텐츠 영역
  const contentArea = document.createElement('div');
  contentArea.className = 'cardnews-content-area';
  contentArea.id = 'semi-content-area';
  container.appendChild(contentArea);

  // 4. 하단 네비게이션
  const paginationBar = document.createElement('div');
  paginationBar.className = 'ai-pagination-bar cardnews-nav-bar';
  paginationBar.id = 'semi-pagination-bar';
  container.appendChild(paginationBar);

  function getFilteredItems(): SemiconductorCardNews[] {
    if (activeFilter === 'all') return SEMICONDUCTOR_CARD_NEWS;
    return SEMICONDUCTOR_CARD_NEWS.filter((item) => item.categoryKey === activeFilter);
  }

  function createCardElement(item: SemiconductorCardNews, index: number, isSlideMode = false): HTMLElement {
    const card = document.createElement('article');
    card.className = `cardnews-card ${item.isLatest ? 'is-latest-card' : ''} ${isSlideMode ? 'slide-single-card' : ''}`;
    card.style.setProperty('--maker-color', item.sectorColor);

    card.innerHTML = `
      <div class="cardnews-top-row">
        <div class="cardnews-meta-left">
          <span class="cardnews-index">#${String(index + 1).padStart(2, '0')}</span>
          <span class="cardnews-date-badge">${item.date}</span>
          ${item.isLatest ? '<span class="ai-badge-latest">★ 최신</span>' : ''}
          <span class="cardnews-maker-badge" style="background-color: ${item.sectorColor}18; color: ${item.sectorColor}; border: 1px solid ${item.sectorColor}40;">
            ${item.sector}
          </span>
          <span class="cardnews-model-pill">${item.headline}</span>
        </div>
      </div>

      <div class="cardnews-title-block">
        <h4 class="cardnews-headline">${item.title}</h4>
        <p class="cardnews-subheadline">${item.subtitle}</p>
      </div>

      <div class="cardnews-specs-grid">
        ${item.specs.map((s) => `
          <div class="spec-cell">
            <span class="spec-label">${s.label}</span>
            <strong class="spec-val">${s.value}</strong>
          </div>
        `).join('')}
      </div>

      <div class="cardnews-points-box">
        <div class="points-header">
          <span class="points-icon">🔬</span>
          <span class="points-title">핵심 포인트</span>
        </div>
        <ul class="points-list">
          ${item.keyPoints.map((p) => `<li>${p}</li>`).join('')}
        </ul>
      </div>

      <div class="cardnews-verdict-box">
        <span class="verdict-icon">💬</span>
        <div class="verdict-content">
          <span class="verdict-label">업계 및 전문가 총평</span>
          <p class="verdict-text">${item.expertVerdict}</p>
        </div>
      </div>

      <div class="cardnews-footer">
        <div class="cardnews-tags">
          ${item.tags.map((t) => `<span class="cardnews-tag">#${t}</span>`).join('')}
        </div>
        <button type="button" class="cardnews-copy-btn" data-copy-id="${item.id}" title="요약 복사">
          <span>📋 요약 복사</span>
        </button>
      </div>
    `;

    return card;
  }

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
      nextBtn.innerHTML = '다음 ▶';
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

    contentArea.querySelectorAll('.cardnews-copy-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const targetBtn = e.currentTarget as HTMLButtonElement;
        const copyId = Number(targetBtn.getAttribute('data-copy-id'));
        const found = SEMICONDUCTOR_CARD_NEWS.find((n) => n.id === copyId);
        if (found) {
          const specsStr = found.specs.map((s) => `• ${s.label}: ${s.value}`).join('\n');
          const pointsStr = found.keyPoints.map((p) => `- ${p}`).join('\n');
          const textToCopy = `[반도체 최신 동향] ${found.title}\n📅 ${found.date} | ${found.sector}\n\n[주요 지표]\n${specsStr}\n\n[핵심 포인트]\n${pointsStr}\n\n[전문가 총평]\n${found.expertVerdict}`;
          navigator.clipboard.writeText(textToCopy).then(() => {
            const orig = targetBtn.textContent;
            targetBtn.textContent = '✓ 복사 완료';
            targetBtn.classList.add('copied');
            setTimeout(() => {
              targetBtn.textContent = orig;
              targetBtn.classList.remove('copied');
            }, 1800);
          }).catch(() => {
            alert('클립보드에 복사되었습니다.');
          });
        }
      });
    });
  }

  const filterTabs = toolbar.querySelector('#semi-filter-tabs');
  filterTabs?.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest('.ai-pill-btn') as HTMLElement;
    if (!target) return;
    const filter = target.getAttribute('data-filter') as 'all' | 'memory' | 'foundry' | 'policy' | null;
    if (filter && filter !== activeFilter) {
      activeFilter = filter;
      currentPage = 1;
      activeSlideIndex = 0;
      filterTabs.querySelectorAll('.ai-pill-btn').forEach((b) => b.classList.remove('active'));
      target.classList.add('active');
      render();
    }
  });

  const btnCards = toolbar.querySelector('#semi-view-cards');
  const btnSlide = toolbar.querySelector('#semi-view-slide');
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

  render();
  return container;
}
