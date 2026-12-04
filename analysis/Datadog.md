# Datadog (2026.12.05)

Datadog의 3분기(2026-07\~09) 매출은 \$11.97억으로 전년 대비 35% 늘었고 가이던스 상단을 4.6% 넘었습니다. 그런데 주가는 10월 12일 장중 고점 \$300.68에서 11월 말 \$150대까지 약 50% 빠졌고, 12월 1일 종가는 \$184.87입니다(2차). 클라우드 시스템을 지켜보는 "관제탑" 역할을 하는 이 회사를, 나중에 다시 꺼내 볼 수 있도록 정리해 둡니다.

> 🎯 <b>핵심 한 줄:</b> Datadog은 매출 +35%, 비GAAP 영업이익률 28%, TTM FCF 마진 26%로 펀더멘털은 견조하고, 비AI 고객 성장률은 5분기 연속 빨라졌습니다. 다만 주가는 <b>최대 고객(시장은 OpenAI로 추정, 회사 미확인) 한 곳의 사용량 축소와 소프트웨어의 AI 대체 우려</b>에 끌려다니고 있습니다. <b>2027년 2월 4분기 실적에서 최대 고객 매출이 최소약정 수준에서 바닥을 확인하는지, 그리고 FY2027 첫 가이던스</b>가 다음 방향을 정할 변수입니다.

> 📐 <b>읽는 순서:</b> ① 어떤 회사인가 → ② 무엇으로 돈을 버나 → ③ 숫자로 보기 → ④ 누구와 계약했나 → ⑤ 향후 계획 → ⑥ 주가와 밸류에이션 → ⑦ 강세 논리 → ⑧ 약세 논리 → ⑨ 체크포인트 → 나의 대응

---

## 🏭 ① Datadog은 어떤 회사인가요?

2010년 6월 Olivier Pomel(CEO)과 Alexis Lê-Quôc(CTO)가 뉴욕에서 세운 클라우드 모니터링 회사입니다. 둘은 École Centrale Paris 동문이고 Wireless Generation에서 함께 일했습니다. 서버 인프라 모니터링으로 시작해 APM, 로그, 보안, 실사용자 모니터링, AI 관측까지 제품을 넓혀 왔고, 2019년 9월 나스닥에 상장했습니다.

쉽게 말하면, Datadog은 <b>"수천 대의 서버와 앱, 이제는 AI 에이전트까지 한 화면에서 지켜보는 관제탑"</b>입니다. 고객이 시스템을 많이 돌릴수록(호스트, 로그, 트레이스가 늘수록) 사용료가 늘어나는 구조라, 고객의 클라우드 사용량이 곧 Datadog의 매출이 됩니다.

| 시기 | 사건 | 의미 | 출처 성격 |
| --- | --- | --- | --- |
| 2010-06-04 | 델라웨어 법인 설립, 뉴욕 본사 | 인프라 모니터링으로 출발 | 1차(10-K) |
| 2012\~ | 인프라 모니터링 출시 | 첫 제품 | 2차 |
| 2016 | 시리즈 D \$9,450만(ICONIQ, Index Ventures 등), 상장 전 누적 조달 \$1.479억 | | 2차(Crunchbase News·Forbes) |
| 2017 | APM 출시 | 두 번째 축 | 2차 |
| 2018 | 로그 관리 출시 | 3대 축(메트릭·트레이스·로그) 완성 | 2차 |
| 2019 | Synthetics·RUM 출시 | 디지털 경험 모니터링 | 2차 |
| 2019-09-19 | 나스닥 상장(DDOG). 희망밴드 \$19\~22 → \$24\~26으로 상향 후 공모가 \$27, 2,400만 주, 약 \$6.48억 조달, 첫날 종가 \$37.55(+39%) | 주관 Morgan Stanley·Goldman·JPMorgan·Credit Suisse | 2차(CNBC) |
| 2021-04 | Sqreen 인수 | 보안 제품군의 출발점 | 2차 |
| 2021 | Timber Technologies(Vector) 인수 | Observability Pipelines | 2차 |
| 2021-11 | Ozcode 인수 | 프로덕션 디버깅 | 2차 |
| 2022\~2023 | Seekret, Cloudcraft, Codiga 인수 | API 관측·다이어그램·코드 분석 | 시기 미검증 |
| 2023 | 클라우드 비용 최적화로 성장률 20%대 중반 둔화, 가이던스 하향 | 사용량 모델의 약점 첫 노출 | 2차 |
| 2023-03-08 | 다중 리전 장애(하루 이상) | CFO: 매출 영향 약 \$500만 | 1차(콜) |
| 2023\~ | LLM Observability, Bits AI 출시 | AI 제품군 시작 | 2차 |
| 2024 | 로그 검색 엔진 인수 1건(Quickwit로 보도) | 10-K: 비중요 | 1차·2차 |
| 2024-11-07 | Q3 2024 실적: 매출 \$6.90억(+26%) | | 1차 |
| 2024-12-10\~12 | 2029년 만기 0% 전환사채 \$8.7억 가격결정 → 옵션 포함 \$10억 | | 1차(8-K) |
| 2025-02-13 | Q4 2024 실적: 매출 \$7.38억(+25%), FY24 \$26.8억, \$1M+ 고객 462, FY24 FCF \$7.75억 | | 1차 |
| 2025-04 | Metaplane 인수 | 데이터 옵저버빌리티 | 1차(10-K 합산) |
| 2025-05-05 | Eppo 인수 | 실험·피처 플래그 | 1차(10-K 합산) |
| 2025-05-06 | Q1 2025 실적: 매출 \$7.62억(+25%) | | 1차 |
| 2025-06 | DASH 2025, 신기능 125개+ | LLM Observability·에이전틱 AI | 2차 |
| 2025-07-02/09 | S&P 500 편입 발표/효력(Juniper Networks 대체) | 지수 편입 | 1차(S&P) |
| 2025-07-08 | Guggenheim Sell 하향(목표가 \$105), OpenAI 이탈로 "\$1.5억 이상 구멍" 경고 | 당일 주가 \$146.10 | 2차 |
| 2025-08-07 | Q2 2025 실적: 매출 \$8.27억(+28%) | | 1차 |
| 2025-11-06 | Q3 2025 실적: 매출 \$8.86억(+28%), 주가 +23% | | 1차·2차 |
| 2025-11-19 | Palo Alto, Chronosphere \$33.5억 인수 발표(2026-01-29 종결) | 보안+관측 통합 경쟁 | 1차(PANW) |
| 2026-01-29 | Propolis 인수(AI QA 테스트) | | 2차 |
| 2026-02-03\~05 | AI 대체 우려로 소프트웨어 급락, -6.6%, -7.1% | SaaSpocalypse | 2차 |
| 2026-02-10 | Q4 2025 실적: 매출 \$9.53억(+29%), FY25 \$34.3억(+28%), FCF \$9.15억, \$1M+ 고객 603, FY26 가이던스 \$40.6\~41.0억 | | 1차 |
| 2026-02-12 | 투자자의 날(뉴욕) | 장기 목표 수치는 미확인 | 1차(IR 일정) |
| 2026-02-18 | FY2025 10-K: AI 네이티브 코호트(최대 고객 포함)가 Q4 성장률에 약 7%p 기여 | | 1차 |
| 2026-02-23/24 | Anthropic Claude Code Security 출시일 약 -11%, 52주 저점 | 저점 \$98.01(장중, 2차) / 종가 저점 \$102.62(Trefis) | 2차 |
| 2026-04-21 | 델라웨어에서 네바다 법인으로 전환 | | 1차(10-Q) |
| 2026-05-07 | Q1 2026: 첫 \$10억 분기(\$10.06억, +32%), FY26 \$43.0\~43.4억으로 상향, 주가 +31% | 연중 최대 상승일 | 1차·2차 |
| 2026-06 | Adaptive ML 팀 합류 | 강화학습·모델 후학습 | 1차(콜) |
| 2026-06-09/10 | DASH 2026, 100개+ 기능(Bits AI 자율화, AI Guard, BYOC, Agent Console) | | 1차 |
| 2026-08-06 | Q2 2026: 매출 \$11.2억(+36%), FY26 \$44.5\~44.7억, 최대 고객 사용량 축소 공시, 9자리수 달러 재계약 | 주가 -17\~19%(약 \$234), 연중 최악의 날 | 1차·2차 |
| 2026-10-09 | 사상 최고 종가 \$293.26(+7.1%) | 장중 최고 10-12 \$300.68 | 2차 |
| 2026-10-19 | Bernstein, Outperform 상향(목표가 \$237 → \$350) | | 2차 |
| 2026-10-22 | Upwind Security 약 \$40억 인수설 | 주가 -5.2%, ⚠️ 미확인·부인 보도 | 2차 |
| 2026-10 | 자체 SRE 특화 모델 Scout 1.0 공개 | | 1차(콜) |
| 2026-10-30 | AI 지출 우려 기술주 급락 | -11.5%, \$235.27 | 2차 |
| 2026-11-04 | Q3 2026: 매출 \$11.97억(+35%), Q4 가이던스는 직전 분기와 같은 수준 | -14.4%, \$188.72 | 1차·2차 |
| 2026-11-23 | Gartner SIEM MQ Challenger 선정 | +7.5%, \$169.22 | 2차 |
| 2026-12-01 | UBS 기술 컨퍼런스 참석 | 종가 \$184.87 | 2차 |
| 2026-12-04 | 내부자 매도 Form 4 공시(약 \$751만, \$80만 등) | 10b5-1 정기 매도 추정 | 2차(MarketScreener) |

| 위기·분쟁 | 내용 | 결과/상태 |
| --- | --- | --- |
| 2023 최적화 둔화 | 고객 사용량 축소로 성장률 20%대 중반, 가이던스 하향 | 2024년부터 재가속 |
| 2023-03 대규모 장애 | 다중 리전 하루 이상 중단 | 매출 영향 약 \$500만(회사) |
| 2025-07 Guggenheim Sell | OpenAI 내재화로 2026년 \$1.5억 이상 매출 공백 주장 | 2025년엔 미실현, 2026년 재계약 후 사용량 축소로 일부 현실화 |
| 2026-02 SaaSpocalypse | AI 신모델 출시마다 소프트웨어 멀티플 압축 | 52주 저점 형성 후 반등 |
| 2026-08·11 최대 고객 쇼크 | 실적 상회에도 -17\~19%, -14.4% | 진행 중 |
| 소송·공매도 보고서 | 중대 집단소송·유명 공매도 리포트는 이번 조사에서 확인 못함 | 10-K Legal Proceedings 확인 필요 |

| 지배구조 항목 | 내용 |
| --- | --- |
| 경영진 | CEO Olivier Pomel, CTO Alexis Lê-Quôc(공동창업자), CFO David Obstler, IR은 Q3 2026부터 AJ Ljubich |
| 의결권 | Class A 1표, Class B 10표. Class B는 양도 시 A로 전환, 상장 당시 정관상 IPO 10주년(약 2029-09) 전부 전환(개정 정관·네바다 전환 후 유지 여부 미확인) |
| Class B 명부 주주 | 30명(2026-02-05) |
| 법인 소재지 | 2026-04-21 네바다로 전환(이사·경영진 소송 리스크가 상대적으로 낮다는 평가) |
| 내부자 매도 | 창업자 10b5-1 정기 매도, 최근 12개월 순매도 약 \$7.96억, 매수 0건(GuruFocus, 2차) |
| 주식보상 | Q3 SBC \$2.37억(매출의 약 20%), 9개월 \$6.54억(19.7%, 제 산술), 희석주식 3.62억 → 3.75억(연 +3.6%, 제 산술) |
| 자사주 | 매입 프로그램 확인 못함 |

> 🤔 <b>지배구조 메모:</b> 창업자 두 명이 14년째 회사를 직접 운영하고 있다는 점은 장점입니다. 반면 Class B 차등의결권, 네바다 법인 전환, 꾸준한 창업자 매도, 매출의 20%에 이르는 주식보상은 일반 주주 입장에서 계속 지켜볼 부분입니다. GAAP 영업이익(Q3 \$7,500만, 6%)과 비GAAP 영업이익(28%)의 차이 대부분이 이 주식보상에서 나옵니다.

📰 참고: [Q3 2026 10-Q(SEC)](https://www.sec.gov/Archives/edgar/data/0001561550/000162828026070292/ddog-20260930.htm) · [Q1 2026 10-Q(SEC)](https://www.sec.gov/Archives/edgar/data/0001561550/000162828026032328/ddog-20260331.htm) · [S&P 500 편입(S&P)](https://press.spglobal.com/2025-07-02-Datadog-Set-to-Join-S-P-500) · [Chronosphere 인수(Palo Alto)](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-chronosphere-acquisition--unifying-observability-and-security-for-the-ai-era) · [Wikipedia](https://en.wikipedia.org/wiki/Datadog)

---

## 🛠️ ② 무엇으로 돈을 버나요?

회사는 단일 세그먼트로 보고하고 제품별 매출을 공시하지 않습니다. 공시된 단서는 다음과 같습니다.

| 제품군 | 공개된 지표 | 출처 |
| --- | --- | --- |
| 인프라 모니터링 | ARR \$20억 초과, 30%대 중반 성장(전체 ARR의 약 40%대로 추정, 제 추정) | Q3 2026 콜 |
| 디지털 경험(RUM·Synthetics) | ARR \$3억 초과(Q3 2025) | 콜 |
| 보안(Cloud SIEM·CSM·ASM) | 매출 성장 50%대 중반(Q3 2025) | 콜 |
| APM·로그(FlexLogs)·소프트웨어 딜리버리·서비스 관리·클라우드 비용 관리 | 비공시 | |
| AI 제품군(LLM/Agent Observability, Bits AI) | Bits AI가 회사 역사상 가장 빠르게 채택된 제품 | 콜 |

<b>고객 지표(2026-09-30)</b>

| 지표 | Q3 2026 | 1년 전 |
| --- | --- | --- |
| 매출 | \$11.97억(+35%) | \$8.86억(+28%) |
| 전체 고객 | 약 33,500 | 약 32,000 |
| ARR \$10만+ 고객 | 약 4,860(+20%), ARR의 91% | 약 4,060, 89% |
| ARR \$100만+ 고객(연 1회) | 603(2025-12-31) | 462(2024-12-31) |
| 2개+/4개+/6개+/8개+/10개+ 제품 사용 | 86% / 61% / 41% / 26% / 16% | 84% / 54% / 31% / - / 8% |
| NRR(TTM) | 120%대 초반 | 약 120% |
| GRR(TTM) | 90%대 중후반 | 비슷 |
| AI 고객 | 850+(연 \$1M+ 39곳), 상위 15개 AI 기업 모두 고객 | Q2: 750+(\$1M+ 31곳) |
| 성장 중 신규 고객 기여 | 약 30% | 약 25% |
| Billings | \$11.6억(+30%) | |
| RPO / cRPO | \$38.5억(+38%) / 30%대 중반 성장 | |

<b>AI 노출도</b>

- AI 네이티브 코호트(최대 고객 포함)는 Q3 성장률 35% 중 "한 자릿수 후반 %p"를 기여했습니다(10-Q). 성장의 약 1/4이고, 나머지 약 3/4은 비AI 고객입니다(제 해석).
- 비AI 고객 매출 성장률은 높은 20%대로 5분기 연속 빨라졌습니다(1년 전 약 20%).
- AI 네이티브 매출 비중은 Q3 2025 약 12%(2차)로 보도됐고, 최신 공식 수치는 없습니다.
- 최대 고객은 회사가 "선도적 AI 기업"이라고만 표현합니다. Q2에 9자리수 달러로 재계약했고 17개 제품을 씁니다. ⚠️ OpenAI라는 것은 애널리스트 추정이며, 연 매출 \$1억 초과라는 보도(Motley Fool이 애널리스트 보고서 인용)도 2차입니다.

<b>단위경제성(Q3 2026, 비GAAP)</b>

| 항목 | 값 |
| --- | --- |
| 매출총이익률 | 81.2%(GAAP 80%), Q2 79.6%에서 회복 |
| 영업이익률 | 28%(GAAP 6%, \$7,500만) |
| FCF 마진 | 분기 21%(\$2.51억), TTM 26%(약 \$11.1억, 제 산술) |
| Rule of 40 | 분기 35+21=56, TTM 33+26=59(제 산술) |
| S&M / 매출 | 21%(\$2.51억, 제 산술). OpEx 증가율 25% < 매출 증가율 35% |
| R&D / 매출 | 28%(GAAP 41%, 제 산술) |
| 클라우드 호스팅 비용 | 매출원가 \$2.37억, 전년 대비 +\$6,070만 중 \$5,210만이 클라우드 호스팅·소프트웨어 비용(10-Q) |
| capex+자본화 소프트웨어 | 2026년 매출의 3\~4% 가이던스 |

> 💡 <b>사용량 기반 모델의 양날:</b> Datadog의 ARR은 "약정 + 초과 사용량"이라 고객이 시스템을 더 돌리면 매출이 바로 늘고, 줄이면 바로 줄어듭니다. 대형 고객은 최소약정으로 하방을 깔고 초과분을 사용량으로 냅니다. 이번 최대 고객 이슈는 "최소약정 위의 초과분이 줄어든" 사례이고, GRR이 90%대 중후반이라는 것은 고객 이탈보다 사용량 축소가 변동의 원인이라는 뜻입니다. 자체 데이터센터가 없어 매출총이익률은 클라우드 비용과 엔지니어링 최적화의 줄다리기로 정해집니다.

| 경쟁사 | 형태 | Datadog 대비 포지션 |
| --- | --- | --- |
| Dynatrace(DT) | 상장, 엔터프라이즈 APM | 대기업·하이브리드·온프레미스에 강함, 성장률은 낮음 |
| Splunk(Cisco, 2024-03 인수) | 로그·SIEM 강자 | 레거시 로그·보안의 대체 대상 |
| New Relic | 2023 사모펀드 비상장화 | 가격 공세, 점유율 방어 |
| Elastic(ESTC) | 상장, 오픈소스 검색·로그 | 셀프호스팅·비용 민감 고객 |
| Grafana Labs | 비상장, 오픈소스 LGTM 스택 | 비용 대안으로 가장 큰 구조적 위협, 대형 고객 내재화의 기반 |
| Chronosphere(Palo Alto) | 2026-01-29 인수 종결 | 보안+관측 통합 경쟁 신호 |
| AWS CloudWatch 등 | 클라우드 내장 | 저가 기본 기능, 동시에 판매 파트너 |
| CrowdStrike / Palo Alto | 보안 플랫폼 | 보안 확장의 직접 경쟁자, Gartner SIEM MQ에서 Datadog은 Challenger |

회사는 관측 시장 점유율 1위지만 점유율은 "10%대"라고 밝힙니다. Forrester Wave AIOps 2026 Leader, Gartner "Company to Beat"(2026-08)로 평가받았습니다.

📰 참고: [Q3 2026 콜(Motley Fool)](https://www.fool.com/earnings/call-transcripts/2026/11/04/datadog-ddog-q3-2026-earnings-call-transcript/) · [Q3 2026 8-K(SEC)](https://www.sec.gov/Archives/edgar/data/0001561550/000162828026069792/ex-991x20260930x8k.htm) · [투자자 프레젠테이션(IR)](https://investors.datadoghq.com/static-files/986ca4cd-9507-4c9d-b56f-4bae59d3dd47) · [최대 고객(TheStreet)](https://www.thestreet.com/investing/datadog-ddog-has-a-big-customer-problem)

---

## 📊 ③ 숫자로 보는 Datadog

| 지표 | Q3 2026 실적 | 가이던스 | 비고 |
| --- | --- | --- | --- |
| 매출 | \$11.97억(+35%) | \$11.35\~11.45억 | 상단 대비 +4.6% |
| 비GAAP EPS | \$0.81 | \$0.63\~0.65 | 컨센서스 약 \$0.64 |
| GAAP 순이익 | \$1.18억(\$0.32) | | |
| 비GAAP 영업이익률 | 28% | | GAAP 6% |
| 영업현금흐름 / FCF | \$2.90억 / \$2.51억 | | |

<b>FY2026 가이던스 변화</b>

| 발표일 | 분기 가이던스 | FY 매출 | FY 비GAAP EPS |
| --- | --- | --- | --- |
| 2026-02-10 | Q1 \$9.51\~9.61억 | \$40.6\~41.0억 | - |
| 2026-05-07 | Q2 \$10.7\~10.8억 | \$43.0\~43.4억 | \$2.36\~2.44 |
| 2026-08-06 | Q3 \$11.35\~11.45억 | \$44.5\~44.7억 | - |
| 2026-11-04 | <b>Q4 \$11.9\~12.0억(+25\~26%)</b> | <b>\$45.15\~45.25억(약 +32%)</b> | <b>\$2.73\~2.75</b> |

- Q4 비GAAP 영업이익 \$2.80\~2.90억(마진 24%, AWS re:Invent 마케팅 비용 포함), FY 비GAAP 영업이익 \$10.95\~11.05억(24%), 희석주식 Q4 약 3.79억·FY 약 3.75억 가정입니다.
- Q4 가이던스는 직전 분기 대비 약 \$200만 감소를 함의해, 상장 후 첫 전분기 대비 감소 가이던스로 보도됐습니다(Benzinga, 2차).
- 보수적 가이던스의 세 이유: 최대 고객을 최소약정으로만 반영, 대형 고객 조기 재계약의 단가 인하 즉시 반영, 12월 말 코드 동결. 최대 고객을 빼면 Q4 성장률은 30%대 초중반입니다.

<b>재무상태(2026-09-30)</b>

| 항목 | 금액 |
| --- | --- |
| 현금·현금성자산 + 유가증권 | \$8.81억 + \$43.52억 = <b>\$52.3억</b> |
| 전환사채(2029년 만기, 0%) | 원금 \$10억, 장부가 \$9.87억 |
| 순현금 | 약 \$42억(제 산술) |
| 이연매출 | 유동 \$12.35억, 비유동 \$6,500만 |
| 2025년 만기 전환사채 | 2025년 \$6.355억 현금 상환 |
| 2026년 순이자·기타수익 | 약 \$2억(가이던스) |

> ❗ <b>가이던스를 읽는 법:</b> Datadog은 2026년 1\~3분기 모두 가이던스 상단을 넘겼습니다. Q4 가이던스 \$11.9\~12.0억은 최대 고객의 최소약정만 넣은 "바닥" 숫자라, 실제 결과는 이 고객이 최소약정 위에서 얼마나 쓰는지에 달려 있습니다. 다만 최소약정 금액 자체가 공시되지 않아, 바깥에서는 그 바닥의 높이를 알 수 없습니다.

📰 참고: [Q3 2026 8-K(SEC)](https://www.sec.gov/Archives/edgar/data/0001561550/000162828026069792/ex-991x20260930x8k.htm) · [Q4 가이던스 감소(Benzinga)](https://www.benzinga.com/analyst-stock-ratings/price-target/26/11/62936846/datadog-posts-q3-beat-q4-revenue-guide-implies-1st-sequential-growth-decline-since-2019) · [Q3 리뷰(Cestrian)](https://www.cestriancapitalresearch.com/datadog-q3-fy12-26-earnings-review/) · [Q4 2025 8-K(SEC)](https://www.sec.gov/Archives/edgar/data/1561550/000162828026006645/ex-991x20251231x8k.htm)

---

## 🤝 ④ 누구와 계약했나요?

| 상대방 | 내용 | 규모/조건 | 상태 | 확인 수준 |
| --- | --- | --- | --- | --- |
| 최대 고객(⚠️ OpenAI 추정) | 17개 제품 사용, Q2 2026 재계약 | 9자리수 달러(\$1억 이상), Q3 사용량 축소했지만 최소약정보다 "상당히 위"에서 지출 | Q4 가이던스는 최소약정만 반영 | 1차(10-Q·콜), 고객명 미확인 |
| 대형 기술기업 AI 부문 | 확장 계약 | 연 8자리수 달러, 약정 약 3배 | Q3 체결 | 1차(콜) |
| AI 코딩 기업 | 조기 재계약 | 연 8자리수 달러 | Q3 체결 | 1차(콜) |
| 일본 대형은행 2곳, 유럽 AI 연구소 | 신규 계약 | 연 7자리수 달러 | Q3 체결 | 1차(콜) |
| 미국 연방 국방기관 | 5년 계약 | 연 7자리수 달러 | FedRAMP High 획득, IL5 준비 | 1차(콜) |
| AWS·Azure·Google Cloud | 마켓플레이스 판매·통합, 호스팅 공급자 | AWS 전략 협약 세부 미확인 | 진행 중 | 2차 |
| Anthropic·OpenAI | 마켓플레이스 입점·엔터프라이즈 론칭 파트너 | 비공개 | 진행 중 | 1차(콜) |
| 2029년 만기 전환사채 투자자 | 0% 쿠폰, 전환가 약 \$217.60, 캡드콜 상한 \$322.38(비용 \$1.009억), 2027-12-06 이후 주가 130%(약 \$282.9) 이상 시 조기상환 가능 | \$10억 | 주가가 전환가 아래(OTM) | 1차(8-K) |
| Metaplane + Eppo 등(2025) | 인수 | 합계 \$1.784억(현금 \$1.093억 + 홀드백 \$1,610만 + 770,044주) | 완료 | 1차(10-K) |
| Propolis 외 2건(2026) | 인수 | 합계 \$1.915억(현금 \$9,850만 + 홀드백 \$1,430만 + 796,509주) | 완료 | 1차(10-Q) |
| Adaptive ML 팀 | 인력 합류 | 미공개 | 2026-06 | 1차(콜) |
| Upwind Security | 인수설 "nearly \$4 billion"(The Information, 2026-10-22) | Upwind 기업가치 약 \$38억 라운드 진행 중, ARR \$5,000만+ | ⚠️ CTech는 "제안 없었다"고 반박, 2025-07 약 \$10억 협상 결렬 보도 | 미확인 |

> ⚠️ <b>계약 쪽 리스크:</b> 최대 고객의 최소약정 금액과 계약 기간은 공시되지 않았고, 이 고객이 오픈소스 기반 자체 스택으로 옮겨 갈 가능성(Guggenheim이 2025년에 제기한 시나리오)은 여전히 열려 있습니다. 또 수십억 달러 규모 보안 인수가 실제로 나오면 희석과 통합 리스크가 생깁니다. AWS 등 하이퍼스케일러는 판매 파트너이자 호스팅 공급자이자 경쟁자라는 세 얼굴을 가집니다.

📰 참고: [전환사채 8-K(SEC)](https://www.sec.gov/Archives/edgar/data/1561550/000119312524277122/d853741d8k.htm) · [전환사채 조건(SEC Ex.99.3)](https://www.sec.gov/Archives/edgar/data/1561550/000119312524277122/d853741dex993.htm) · [최대 고객 재계약·축소(Respect Investment)](https://respectinvestment.com/business-insider/datadogs-largest-customer-renews-deal-but-cuts-usage/) · [Q2 콜(GuruFocus)](https://www.gurufocus.com/news/9014386/datadog-inc-ddog-q2-2026-earnings-call-highlights-revenue-surges-36-to-112b-aidriven-growth-accelerates)

---

## 🗺️ ⑤ 앞으로 무엇을 하려고 하나요?

| 영역 | 계획/현황 |
| --- | --- |
| AI for Datadog | Bits AI(가장 빠르게 채택된 제품), Bits Testing GA(2026-10), Bits Code·Chat·Agent Builder GA, Bits Investigation은 자체 모델 Scout 1.0으로 구동(프런티어 모델 수준 성능, 추론 비용은 일부) |
| Datadog for AI | GPU 모니터링 대상 기기 올해 8배, Agent Observability 스팬 9배, AI Guard(프롬프트 인젝션 방어), AI 비용 추적 고객 11배+, MCP 툴 호출 50배 |
| 로그·데이터 | FlexLogs, 무한 카디널리티 메트릭, BYOC(고객 클라우드 저장) |
| 보안·정부 | FedRAMP High 획득, IL5 준비, Cloud SIEM 확대 |
| 투자 | R&D(GAAP) Q3 \$4.92억(+22%), AI Research 팀과 Adaptive ML 팀으로 모델 후학습 강화 |
| 비용 | 현금세금 \$3,000\~4,000만, 비GAAP 세율 21% |

| 장기 목표 | 내용 |
| --- | --- |
| 재무 목표 | 2026-02-12 투자자의 날 수치는 이번 조사에서 확인 못함 |
| 성장 동력 | "디지털 전환·클라우드 이전이 장기 성장 동력, AI가 추가 동력"(회사 입장) |
| 자본 배분 | 자사주 매입보다 M&A·R&D 중심(매입 프로그램 확인 못함) |

> 🤔 회사의 논리는 "AI 에이전트가 늘수록 지켜봐야 할 시스템과 데이터가 늘어난다"입니다. GPU 모니터링 8배, 에이전트 스팬 9배라는 지표는 이를 뒷받침합니다. 반대로 시장은 "AI가 소프트웨어 자체를 대체하거나, AI 대형 고객이 관측 도구를 직접 만든다"는 쪽을 걱정합니다. 두 논리가 같은 AI라는 재료로 반대 방향을 가리킨다는 점이 이 종목을 어렵게 만듭니다.

📰 참고: [DASH 2026(StockTitan)](https://www.stocktitan.net/news/DDOG/datadog-launches-100-capabilities-to-help-customers-drive-autonomy-f35av4f6saew.html) · [DASH 2026(StorageNewsletter)](https://www.storagenewsletter.com/2026/06/10/dash-2026-datadog-launches-100-capabilities-to-help-customers-drive-autonomy-and-manage-growing-ai-and-security-complexity/) · [Q3 콜(SingjuPost)](https://singjupost.com/transcript-of-datadog-ddog-q3-2026-earnings-call/) · [AI 수혜 논리(Barchart)](https://www.barchart.com/story/news/1010187/saas-apocoplyse-survivor-why-datadog-could-be-a-real-ai-winner)

---

## 📉 ⑥ 주가와 밸류에이션

| 날짜 | 종가/변동 | 원인 |
| --- | --- | --- |
| 2026-09-30 | \$273.85(9월 +22%대) | AI 관측 수요 기대 |
| 10-09 | \$293.26(+7.11%) | 사상 최고 종가, CIBC 목표가 \$315 |
| 10-12 | 장중 \$300.68 | 52주 최고 |
| 10-16 | \$252.49(-5.17%) | 차익실현·소프트웨어 약세 |
| 10-21 | \$272.42(+6.24%) | 실적 전 기대 |
| 10-22 | 약 \$258.9(-5.2%) | Upwind 인수설 |
| 10-23 | \$269.65(+4.6%) | 반등 |
| 10-29 | \$265.84(-4.51%) | 실적 전 경계 |
| 10-30 | \$235.27(-11.50%) | AI 지출 우려 기술주 급락(회사 이슈 없음) |
| 11-03 | \$220.52 | 실적 전 1주 약 -20% |
| <b>11-04</b> | <b>\$188.72(-14.42%)</b> | Q3 상회, Q4 가이던스 직전 분기와 같은 수준 |
| 11-05 | \$174.60(약 -7%) | 목표가 일제 하향 |
| 11-13 | \$184.16 | CoreWeave 실적 계기 소프트웨어 반등 |
| 11-19 | \$180.50(+8.01%) | AI 클라우드 수요 발언 |
| 11-20\~25 | \$150\~158 | 저점권(11-25 장중 \$149.84) |
| 11-23 | \$169.22(+7.53%) | Gartner SIEM MQ Challenger |
| 11-27 | \$165.75(+4.7%) | 반등 |
| 11-30 | \$169\~171(+2\~3%) | 출처별 상이 |
| <b>12-01</b> | <b>\$184.87</b> | 확인된 최신 종가 |
| 12-02\~04 | ❔ 이번 조사에서 확정 종가 확인 못함 | 12-04 내부자 매도 공시(2차) |

52주 범위는 \$98.01(2026-02-24 장중) \~ \$300.68(2026-10-12)입니다. 다만 Trefis는 52주 종가 저점을 \$102.62(2026-02-23)로 집계하는 등 출처마다 차이가 있습니다.

| 지표(12-01 종가 \$184.87, 희석 약 3.75억 주, 제 산술) | 값 |
| --- | --- |
| 시가총액 | 약 \$693억 |
| EV(순현금 약 \$42억 차감) | 약 \$651억 |
| EV / FY26 매출(가이던스 중간값 \$45.2억) | 약 14.4배 |
| EV / TTM FCF(\$11.1억) | 약 59배 |
| P/E(FY26 비GAAP EPS \$2.74) | 약 67배 |
| NTM Fwd P/E | 약 52배(\$165.75 기준, GuruFocus, 2차) |
| 10월 고점 NTM P/E | 약 111배(2차) |
| 공매도 | 약 1,065만 주(2026-10-30 결제분), 커버 일수 3.38일, 유통주식 대비 약 3.1\~3.3% |
| 베타 | 약 1.51(StockAnalysis) |
| 컨센서스 | 49명 중 대다수 Buy, 평균 목표가 약 \$268\~275(11월 중순, 2차), Sell 1건 |

<b>Q3 실적 후 목표가 변경(2026-11-04\~11, 대부분 2차)</b>

| 증권사 | 변경 | 의견 |
| --- | --- | --- |
| Goldman Sachs | \$158 → \$171 | 상향(유일), 기존 보수적 |
| Morgan Stanley | \$300 → \$270 | Overweight(강세 시나리오 \$350) |
| JPMorgan | \$305 → \$290 | Neutral/Overweight 출처 상충 |
| Bernstein | \$350 → \$273 | 10월 Outperform 상향 |
| Citi | \$305 → \$290 | Buy("매수 기회") |
| RBC | \$320 → \$270 | Outperform |
| Barclays | \$300 → \$262 | Overweight |
| Wells Fargo | \$325 → \$300 | - |
| Mizuho | \$330 → \$310 | - |
| Evercore ISI | \$300 → \$260 | Outperform |
| Cantor Fitzgerald | \$327 → \$260 | Overweight |
| BTIG | \$289 → \$260 | Buy |
| Rosenblatt | \$305 → \$285 | Buy |
| DA Davidson | \$315 → \$275 | Buy |
| CIBC | \$315 → \$285 | Outperformer |
| TD Cowen | \$300 → \$275 | - |
| Stifel | \$305 → \$245 | - |
| Wedbush | \$275 → \$240 | Outperform |
| StoneX | \$330 → \$240 | - |
| Daiwa | \$300 → \$270 | - |
| Jefferies | \$230 | Hold |
| Guggenheim / Needham | \$300 유지 | Buy |

> 💡 <b>싼가, 비싼가?</b> EV/매출 약 14배, EV/FCF 약 59배는 고점(NTM P/E 약 111배)보다 크게 낮아졌지만 여전히 소프트웨어 프리미엄 구간입니다(제 산술). 성장률 30%대와 FCF 마진 20%대 중반을 함께 내는 회사가 드물다는 점이 프리미엄의 근거이고, 최대 고객 한 곳의 사용량에 따라 성장률이 몇 %p씩 흔들린다는 점이 할인의 근거입니다. Trefis는 "TTM GAAP 영업이익률 2.3%인 회사에 매출 13.2배를 지불하고 있다"고 지적했습니다.

<b>핵심 동인(중요도 순)</b>

1. <b>AI 고객 집중:</b> 최대 고객 사용량이 최소약정에서 안정되는지. 하방이 확인되면 변동성이 줄어듭니다(경영진).
2. <b>소프트웨어의 AI 대체 우려:</b> 2026년 2월·10월처럼 AI 신모델·AI 지출 우려 때마다 섹터 멀티플이 압축됩니다.
3. <b>클라우드 최적화 사이클:</b> 2023년 재현 여부. 현재는 비AI 성장이 가속 중이라 반대 방향입니다.
4. <b>금리·멀티플:</b> 베타 1.5, P/E 50\~70배라 장기 금리에 민감합니다.
5. <b>SBC·희석과 대형 M&A:</b> Upwind 같은 수십억 달러 인수는 희석·통합 리스크를 동반합니다.

📰 참고: [11/4 하락(Motley Fool)](https://www.fool.com/investing/2026/11/04/why-datadog-stock-took-a-dive-today/) · [시장 해석(Trefis)](https://www.trefis.com/stock/ddog/articles2/627565/did-the-market-read-datadog-stock-right/2026-11-23) · [최대 고객 한 곳(TradingView/Benzinga)](https://www.tradingview.com/news/benzinga:f8b378d1a094b:0-datadog-beat-earnings-raised-guidance-but-ddog-stock-still-plunged-19-as-wall-street-says-it-all-comes-down-to-one-customer/) · [공매도(FinzData)](https://data.finzdata.com/short-interest/ddog) · [11/23 Gartner(Yahoo Finance)](https://finance.yahoo.com/markets/stocks/articles/datadog-stock-jumped-7-52-153021506.html) · [Daiwa 목표가(MarketScreener)](https://www.marketscreener.com/news/daiwa-securities-adjusts-price-target-on-datadog-to-270-from-300-ce785edbdd8af626)

---

## 🟢 ⑦ 강세 논리(Bull case)

- <b>성장이 오히려 빨라지고 있습니다.</b> TTM 매출 성장률 33.2%로 1년 전 26.6%보다 높고(Trefis), 비AI 고객 성장도 5분기 연속 가속입니다.
- <b>수익성과 현금.</b> 비GAAP 영업이익률 28%, TTM FCF 약 \$11억, 순현금 약 \$42억.
- <b>플랫폼 확산.</b> 4개 이상 제품 사용 고객 61%(1년 전 54%), 8개 이상 26%로 교차판매가 쌓이고 있습니다.
- <b>AI가 관측 대상을 늘립니다.</b> GPU 모니터링 8배, 에이전트 스팬 9배, AI 고객 850+(상위 15개 AI 기업 모두 고객).
- <b>보수적 가이던스 이력.</b> 2026년 1\~3분기 모두 가이던스 상단을 넘겼고, Q4는 최대 고객을 최소약정으로만 반영했습니다.
- <b>이탈이 거의 없습니다.</b> GRR 90%대 중후반, RPO \$38.5억(+38%).

## 🔴 ⑧ 약세 논리(Bear case)

- <b>최대 고객 한 곳의 그림자.</b> 회사가 이름도, 최소약정 금액도 밝히지 않아 하방을 바깥에서 계산할 수 없습니다.
- <b>AI 대형 고객의 내재화.</b> 오픈소스(Grafana, OpenTelemetry) 기반 자체 스택으로 옮겨 갈 수 있습니다.
- <b>여전히 비싼 배수.</b> EV/FCF 약 59배, GAAP 영업이익률 한 자릿수.
- <b>주식보상과 내부자 매도.</b> SBC 매출의 약 20%, 연 3.6% 희석, 창업자 정기 매도, 내부자 매수 0건.
- <b>보안 시장 진입 비용.</b> CrowdStrike·Palo Alto와 경쟁, 대형 M&A 시 희석·통합 리스크.
- <b>섹터 심리.</b> AI 신모델 출시마다 소프트웨어 전체가 흔들리는 국면이 반복됩니다.

> ⚠️ <b>포트폴리오 관점:</b> Datadog은 매출 측면의 AI 의존도가 크지 않아(AI 코호트가 성장률 35% 중 한 자릿수 후반 %p 기여) 사업으로는 반도체와 다른 축입니다. 하지만 주가는 AI 지출 우려(2026-10-30 -11.5%)와 AI 대체 우려(2026-02) 국면에서 반도체·AI 인프라주와 함께 급락했고 베타는 약 1.5입니다. TQQQ와는 Nasdaq-100 구성종목으로 겹칩니다. MU·IREN·SOXL·TQQQ 비중이 높은 포트폴리오라면 가격 측면의 분산 효과는 작다고 보는 편이 맞습니다.

📰 참고: [성장 가속(Trefis)](https://www.trefis.com/articles/627565/did-the-market-read-datadog-stock-right/2026-11-23) · [Guggenheim 하향(Yahoo Finance)](https://finance.yahoo.com/news/why-datadog-ddog-shares-getting-204058878.html) · [AI 지출 우려(TIKR)](https://www.tikr.com/blog/datadog-stock-fell-nearly-12-as-ai-spending-fears-hit-cloud-stocks-its-earnings-estimates-didnt-move) · [Claude Code Security 충격(WTVB)](https://wtvbam.com/2026/02/23/crowdstrike-datadog-and-other-cybersecurity-stocks-slide-after-anthropics-ai-tool-launch/)

---

## 🔭 ⑨ 앞으로 지켜볼 것들

| 시점 | 이벤트 | 체크 포인트 |
| --- | --- | --- |
| 2026-12-09 | Barclays 글로벌 기술 컨퍼런스 | 최대 고객·Q4 사용량 언급 |
| 2026-12 | AWS re:Invent 이후 Q4 사용량 추세 | 연말 코드 동결 영향 |
| 2027-02 초중순(⚠️ 미확정) | Q4 2026 실적, FY2027 첫 가이던스 | 최대 고객 최소약정 바닥, 최대 고객 제외 성장률 30%대 유지 |
| 2027-02(⚠️ 미발표) | 투자자의 날(2026-02-12 선례) | 장기 재무 목표 |
| 2027-06(관례상 추정) | DASH 2027 | AI 제품 로드맵 |
| 2027-12-06 이후 | 전환사채 회사 조기상환 가능(주가 약 \$283 이상 시) | |
| 약 2029-09 | Class B 전환 시한(IPO 10주년, 정관 재확인 필요) | 지배구조 정상화 |
| 2029-12-01 | 전환사채 만기 | |

<b>분기마다 볼 지표</b>

| 지표 | 현재(Q3 2026) | 경고 신호 |
| --- | --- | --- |
| 매출 성장률(전체 / 최대 고객 제외) | 35% / Q4 함의 30%대 초중반 | 최대 고객 제외 20%대 초반 |
| 비AI 고객 성장률 | 높은 20%대(5분기 연속 가속) | 감속 전환 |
| AI 코호트 성장 기여 | 한 자릿수 후반 %p | 마이너스 기여 |
| AI 고객 / \$1M+ AI 고객 | 850+ / 39 | 정체 |
| \$10만+ 고객 증가율 | +20% | 15% 이하 |
| NRR / GRR | 120%대 초반 / 90%대 중후반 | NRR 110%대 중반 이하 |
| 4개+/8개+ 제품 사용 | 61% / 26% | 정체 |
| 비GAAP 매출총이익률 | 81.2% | 80% 이하 지속 |
| 비GAAP 영업이익률 / FCF 마진(TTM) | 28% / 26% | 영업이익률 20% 이하 |
| RPO·cRPO·Billings | \$38.5억(+38%) / 30%대 중반 / +30% | cRPO 증가율이 매출 증가율을 크게 하회 |
| SBC/매출, 희석률 | 약 20%, +3.6% | SBC 비율 상승 |
| 가이던스 상단 대비 초과폭 | +4.6% | 1% 미만 |

> 💡 <b>용어 한 줄 정리</b>
>
> - <b>Observability(관측성):</b> 메트릭·로그·트레이스로 시스템 상태를 파악하는 것
> - <b>APM / RUM / SIEM:</b> 애플리케이션 성능 모니터링 / 실사용자 모니터링 / 보안 정보·이벤트 관리
> - <b>ARR:</b> 연환산 반복 매출(Datadog은 약정+초과 사용량의 월 매출 × 12)
> - <b>NRR / GRR:</b> 기존 고객의 순 매출 유지율(확장 포함) / 총 매출 유지율(이탈만 반영)
> - <b>RPO / cRPO:</b> 잔여 이행 의무 / 그중 12개월 내 인식분
> - <b>Billings:</b> 매출 + 이연매출 변동
> - <b>FlexLogs / BYOC:</b> 저비용 로그 보관 계층 / 고객 자체 클라우드에 데이터 저장
> - <b>MCP:</b> Model Context Protocol, AI 에이전트와 도구를 잇는 표준
> - <b>Bits AI / Scout:</b> Datadog의 AI 에이전트군 / 자체 SRE 특화 모델
> - <b>캡드콜:</b> 전환사채 희석을 일정 가격까지 상쇄하는 옵션
> - <b>10b5-1:</b> 내부자의 사전 계획 매매

---

## 💭 나의 시선

Datadog을 공부하면서 든 생각은, 이 회사의 숫자와 주가가 서로 다른 질문에 답하고 있다는 점입니다. 숫자는 "성장이 빨라지고 있고, AI가 아닌 고객도 더 많이 쓴다"고 말합니다. 주가는 "가장 큰 AI 고객 한 곳이 얼마나 더 줄일 것인가"만 묻고 있습니다.

결국 답은 2027년 2월 4분기 실적에서 나올 것입니다. 최대 고객 매출이 최소약정에서 멈추고 최대 고객을 뺀 성장률이 30%대를 지키면 하방이 정해지고, FY2027 첫 가이던스가 그 위에서 어디까지 올라가는지가 다음 재평가를 결정할 것입니다.

## 🧭 대응 프레임(개인 메모)

보유 현황: 주식일지 시트를 이번에 확인하지 못해 <b>보유 여부 미확인</b>입니다.

<b>관찰 포인트</b>

1. Q4 실적에서 최대 고객이 최소약정 수준에서 안정됐는지
2. 최대 고객 제외 성장률 30%대 유지 여부
3. FY2027 첫 가이던스가 20%대 초중반 이상인지
4. 비AI 고객 성장 가속이 이어지는지
5. 매출총이익률 80% 이상 유지 여부
6. Upwind 등 대형 인수의 실제 발표와 규모

- <b>신규 진입 조건(예시):</b> Q4 실적 전에는 소액 분할로 제한하고, 실적에서 바닥이 확인된 뒤 추가. AI·고베타 비중이 이미 높다면 "AI 인프라 비중 일부를 대체"하는 범위에서만 생각.
- <b>비중 축소 조건(예시):</b> 최대 고객 매출이 최소약정 아래로 내려감(재협상·이탈), 비AI 성장률 감속 전환, 대규모 희석성 인수.

> ⚠️ 베타 약 1.5의 성장주라 AI·금리 뉴스 하나에 하루 ±10% 움직임이 자주 나옵니다. 조건을 미리 정해 두고 이정표로 움직이려 합니다.

---

## ✍️ 정리하며

1. Datadog은 <b>클라우드와 AI 시스템을 지켜보는 관측·보안 플랫폼</b>이고, 성장률 35%와 FCF 마진 20%대 중반을 함께 냅니다.
2. 그러나 <b>최대 AI 고객 한 곳의 사용량 축소와 소프트웨어의 AI 대체 우려</b>로 주가는 10월 고점 대비 약 40\~50% 낮습니다.
3. <b>2027년 2월 4분기 실적의 바닥 확인과 FY2027 가이던스</b>가 다음 재평가의 열쇠입니다.

> 숫자는 넓어지고 있는데, 시장은 한 고객의 크기만 재고 있습니다. 바닥이 보이는 날 두 이야기가 다시 만날 것입니다.

> ⚠️ 본 글은 2026-12-05 KST까지 공개된 Datadog 공시(10-K, 10-Q, 8-K)와 Research 조사(2026-12-03 KST 기준) 및 언론 보도를 바탕으로 했습니다. 주가·목표가·컨센서스·공매도 수치 상당수는 2차 집계이고 일부 일자는 출처마다 다르며, 12-02\~04 확정 종가는 확인하지 못했습니다. 최대 고객이 OpenAI라는 것, 최대 고객 연 매출 \$1억 초과, Guggenheim의 과거 매출 추정(약 \$1.7억), Upwind 약 \$40억 인수설은 미확인 보도입니다. EV·EV/매출·EV/FCF·P/E·Rule of 40·SBC 비율·희석률은 개인 산술이고, 2021\~2023년 일부 인수 시점과 Class B 최종 전환일은 재확인이 필요합니다. 보유 포지션은 확인하지 않았습니다. <b>투자 권유가 아니며, 투자 판단의 책임은 본인에게 있습니다.</b>

#Datadog #DDOG #데이터독 #Observability #SaaS #AI #미국주식 #기업분석

---

## 📎 출처 링크 모음

<details>
<summary>1. 기업 연혁</summary>

- 공시: [FY2019 10-K(SEC)](https://www.sec.gov/Archives/edgar/data/1561550/000156459020006422/ddog-10k_20191231.htm), [FY2023 10-K(SEC)](https://www.sec.gov/Archives/edgar/data/1561550/000156155024000009/ddog-20231231.htm), [Q1 2026 10-Q(SEC)](https://www.sec.gov/Archives/edgar/data/0001561550/000162828026032328/ddog-20260331.htm), [2025 연차보고서(SEC)](https://www.sec.gov/Archives/edgar/data/1561550/000162828026028194/dd_annualxreportx2025.pdf)
- 내부자 거래: [Form 4(1)](https://www.sec.gov/Archives/edgar/data/0001561550/000156155026000240/wk-form4_1783715828.xml), [Form 4(2)](https://www.sec.gov/Archives/edgar/data/0001561550/000178399026000002/wk-form4_1787345130.xml), [MarketBeat(내부자 매도)](https://www.marketbeat.com/instant-alerts/price-datadog-nasdaq-ddog-shares-down-49-following-insider-selling-2026-11-25/), [MarketScreener(12/4 공시)](https://www.marketscreener.com/quote/stock/DATADOG-INC-65956839/)
- 이정표: [S&P 500 편입](https://press.spglobal.com/2025-07-02-Datadog-Set-to-Join-S-P-500), [Q3 2025 급등(SiliconANGLE)](https://siliconangle.com/2025/11/06/datadog-shares-jump-23-strong-third-quarter-results/), [Q1 2026 급등(SiliconANGLE)](https://siliconangle.com/2026/05/07/datadogs-stock-jumps-31-crushing-earnings-beat-showing-theres-still-hope-software/), [Propolis 인수(DBTA)](https://www.dbta.com/Editorial/News-Flashes/Datadog-Acquires-Propolis-with-Goal-to-Transform-Modern-GenAI-Testing-and-Quality-Assurance-173301.aspx), [Chronosphere(Astek)](https://pulse.astek.net/timeline/cloud/2025-11-palo-alto-networks-rachete-chronosphere-pour-3-35-milliards-de-dollars), [Wikipedia](https://en.wikipedia.org/wiki/Datadog)
- 위기: [Claude Code Security 충격(Yahoo Finance)](https://finance.yahoo.com/news/crowdstrike-datadog-other-cybersecurity-stocks-205224096.html), [Guggenheim(Yahoo Finance)](https://finance.yahoo.com/news/why-datadog-ddog-shares-getting-204058878.html)
</details>

<details>
<summary>2. 주력 산업</summary>

- 실적 자료: [Q3 2026 8-K](https://www.sec.gov/Archives/edgar/data/0001561550/000162828026069792/ex-991x20260930x8k.htm), [Q2 2026 8-K](https://www.sec.gov/Archives/edgar/data/0001561550/000162828026053829/ex-991x20260630x8k.htm), [Q1 2026 8-K](https://www.sec.gov/Archives/edgar/data/0001561550/000162828026031677/ex-991x20260331x8k.htm), [Q3 2026 10-Q](https://www.sec.gov/Archives/edgar/data/1561550/000162828026070292/ddog-20260930.htm)
- IR 자료: [투자자 프레젠테이션](https://investors.datadoghq.com/static-files/986ca4cd-9507-4c9d-b56f-4bae59d3dd47), [IR 자료 2](https://investors.datadoghq.com/static-files/5b3df1c8-8a56-4bee-8b2d-2e2f70239c36), [IR 자료 3](https://investors.datadoghq.com/static-files/f78b779d-66aa-4f51-b032-2544dc3a22cc)
- 콜 녹취: [Motley Fool Q3](https://www.fool.com/earnings/call-transcripts/2026/11/04/datadog-ddog-q3-2026-earnings-call-transcript/), [Gloom Q3](https://gloom.sh/stocks/ddog/transcripts/q3-2026), [Gloom Q2](https://gloom.sh/stocks/ddog/transcripts/q2-2026)
- 분석: [TheStreet(최대 고객)](https://www.thestreet.com/investing/datadog-ddog-has-a-big-customer-problem), [Value Add](https://valueaddvc.com/blog/datadog-company-deep-dive), [Rijnberk Substack](https://rijnberkinvestinsights.substack.com/p/datadog-brilliant-q3-results-strengthen)
</details>

<details>
<summary>3. 향후 계획</summary>

- [Benzinga(Q4 가이던스)](https://www.benzinga.com/analyst-stock-ratings/price-target/26/11/62936846/datadog-posts-q3-beat-q4-revenue-guide-implies-1st-sequential-growth-decline-since-2019), [Cestrian(Q3 리뷰)](https://www.cestriancapitalresearch.com/datadog-q3-fy12-26-earnings-review/), [Mkt Musings](https://mktmusings.substack.com/p/datadog-26q3-earnings), [Yahoo Finance(Q&A)](https://finance.yahoo.com/markets/stocks/articles/datadog-earnings-analysis-questions-answered-182711595.html), [SingjuPost(콜)](https://singjupost.com/transcript-of-datadog-ddog-q3-2026-earnings-call/)
- DASH 2026: [StockTitan](https://www.stocktitan.net/news/DDOG/datadog-launches-100-capabilities-to-help-customers-drive-autonomy-f35av4f6saew.html), [StorageNewsletter](https://www.storagenewsletter.com/2026/06/10/dash-2026-datadog-launches-100-capabilities-to-help-customers-drive-autonomy-and-manage-growing-ai-and-security-complexity/)
- [Q4 2025 8-K](https://www.sec.gov/Archives/edgar/data/1561550/000162828026006645/ex-991x20251231x8k.htm), [Q4 2024 8-K](https://www.sec.gov/Archives/edgar/data/1561550/000156155025000017/ex-991x20241231x8k.htm), [Q1 2025 8-K](https://www.sec.gov/Archives/edgar/data/1561550/000156155025000118/ex-991x20250331x8k.htm), [Q2 2025 8-K](https://www.sec.gov/Archives/edgar/data/1561550/000156155025000216/ex-991x20250630x8k.htm)
</details>

<details>
<summary>4. 다른 기업과의 계약 관계</summary>

- 전환사채: [8-K(SEC)](https://www.sec.gov/Archives/edgar/data/1561550/000119312524277122/d853741d8k.htm), [Ex.99.3(SEC)](https://www.sec.gov/Archives/edgar/data/1561550/000119312524277122/d853741dex993.htm), [RTTNews](https://www.rttnews.com/3496221/datadog-announces-pricing-of-upsized-offering-of-870-mln-convertible-senior-notes.aspx)
- 최대 고객: [Respect Investment](https://respectinvestment.com/business-insider/datadogs-largest-customer-renews-deal-but-cuts-usage/), [Bull Bear Daily](https://www.bullbeardaily.com/2026/08/16/ddog-beat-everything-one-customer-broke-it/), [AI Weekly](https://aiweekly.co/alerts/datadog-slides-after-top-ai-customer-flags-q3-usage-cut), [Yahoo SG](https://sg.finance.yahoo.com/news/datadog-big-customer-problem-strong-020300966.html)
- Chronosphere: [Palo Alto 10-Q(SEC)](https://www.sec.gov/Archives/edgar/data/0001327567/000132756726000015/panw-20260430.htm)
- Upwind 인수설: [Mallory](https://mallory.ai/stories/01a16623-3887-77de-9411-ce7da9c46b26)
</details>

<details>
<summary>5. 주가에 영향을 미칠만한 요인</summary>

- 주가: [Macrotrends](https://www.macrotrends.net/stocks/charts/DDOG/datadog/stock-price-history), [StockAnalysis](https://stockanalysis.com/stocks/ddog/), [CNBC](https://www.cnbc.com/quotes/DDOG), [Benzinga(바닥 여부)](https://www.benzinga.com/trading-ideas/technicals/26/11/62924509/stock-of-the-day-is-this-the-bottom-for-datadog), [TradingKey](https://www.tradingkey.com/analysis/stocks/us-stocks/262279335-datadog-stock-forecast-ai-customer-203-55-tradingkey), [Tradingpedia](https://www.tradingpedia.com/2026/11/30/datadog-eyes-rebound-as-charts-lag-analyst-optimism/), [247 Wall St.](https://247wallst.com/investing/2026/11/11/datadog-and-cloudflare-rise-5-as-coreweaves-results-lift-software-stocks-crowdstrike-climbs-4/), [WealthAwesome](https://wealthawesome.com/datadogs-4-51-drop-what-investors-should-know-10302026-event)
- 목표가: [TradingView(JPMorgan)](https://www.tradingview.com/news/tradingview:28d7d4935c3d2:0-jp-morgan-maintains-datadog-at-neutral-lowers-price-target-to-290-from-305/), [DailyPolitical(Citi)](https://www.dailypolitical.com/2026/11/05/datadog-nasdaqddog-price-target-cut-to-290-00-by-analysts-at-citigroup.html), [GuruFocus(Evercore)](https://www.gurufocus.com/news/9175066/ddog-maintained-by-evercore-isi-group-price-target-lowered-to-260), [MarketBeat(BTIG)](https://www.marketbeat.com/instant-alerts/analyst-datadog-nasdaq-ddog-stock-gets-price-target-trim-from-btig-research-2026-11-04/), [Investing.com 컨센서스](https://www.investing.com/equities/datadog-inc-consensus-estimates), [TipRanks](https://www.tipranks.com/stocks/ddog)
- 밸류·추세: [TIKR(13% 상승)](https://www.tikr.com/blog/datadog-just-gained-13-in-a-month-take-profits-or-buy-more), [TIKR(Q1)](https://www.tikr.com/blog/datadog-stock-jumps-31-after-q1-revenue-crosses-1-billion-for-the-first-time), [GuruFocus(+4.7%)](https://www.gurufocus.com/news/9229010/datadog-inc-ddog-shares-surge-47-what-gf-score-of-89-tells-investors), [JKN 1](https://news.jkn.co.kr/editions/english/post/1117454), [JKN 2](https://news.jkn.co.kr/editions/english/post/1108451), [Trefis](https://www.trefis.com/stock/ddog/articles2/627565/did-the-market-read-datadog-stock-right/2026-11-23)
- 일정: [컨퍼런스 일정(IR)](https://investors.datadoghq.com/news-releases/news-release-details/datadog-present-upcoming-investor-conferences-19), [Rallies.ai](https://rallies.ai/news/datadog-to-present-at-rbc-ubs-and-barclays-investor-conferences-9770a2047e6d9b9d), [Public(실적 일정)](https://public.com/stocks/ddog/earnings)
</details>

<details>
<summary>6. 추가로 공부해야 할 내용</summary>

- 1차 자료(직접 확인 필요): FY2025 10-K(2026-02-18) Risk Factors, Q1\~Q3 2026 10-Q MD&A의 "largest customer" 문구, DEF 14A(2026), 2025 개정 정관·네바다 전환 공시, [IR 이벤트·자료](https://investors.datadoghq.com/events-and-presentations)
- 업계 비교: Gartner Magic Quadrant for Observability Platforms, Gartner MQ for SIEM 2026, Forrester Wave AIOps 2026, [S&P 500 편입 해설(TradingView)](https://kr.tradingview.com/chart/DDOG/xn4GgWnt-Datadog-s-S-P-500-Entry-A-New-Tech-Paradigm)
</details>
