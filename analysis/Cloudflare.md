# Cloudflare (2026.12.17)

Cloudflare의 2026년 3분기 매출은 \$7.825억으로 39% 늘었습니다. CEO는 약 4년 만의 최고 성장률이라고 밝혔습니다. 12월 14일에는 미공개 미국 AI 기업과 7년 \$86억+ 컴퓨트 계약을 발표했고, 주가는 2월 23일 52주 최저 \$158.83(장중)에서 12월 16일 \$348.51까지 두 배 넘게 올랐습니다. "보안·CDN 회사"에서 "AI 에이전트 인프라 회사"로 다시 평가받고 있는 이 회사를 나중에 다시 꺼내 볼 수 있도록 정리해 둡니다.

> 🎯 <b>핵심 한 줄:</b> 매출 +39%, NRR 122%, \$100K+ 고객 5,000곳 초과(+25%)로 성장은 가속하고 있고, FY2026 매출 가이던스는 네 차례 올라 \$29.93\~29.94억입니다. 시장은 <b>EV/FY2026 매출 약 41배(제 산술), P/FCF 약 420배(제 산술), 약 \$23억 증분 capex 선투입과 단일 고객 집중</b>을 걱정합니다. <b>2027년 2월 FY2027 첫 가이던스, 그리고 2027년 2분기 말 \$86억 계약의 첫 45% 용량 인도와 마진</b>이 다음 방향을 정할 변수입니다.

> 📐 <b>읽는 순서:</b> ① 어떤 회사인가 → ② 무엇으로 돈을 버나 → ③ 숫자로 보기 → ④ 누구와 계약했나 → ⑤ 향후 계획 → ⑥ 주가와 밸류에이션 → ⑦ 강세 논리 → ⑧ 약세 논리 → ⑨ 체크포인트 → 나의 대응

---

## 🏭 ① Cloudflare는 어떤 회사인가요?

2009년 7월 Matthew Prince(CEO), Michelle Zatlyn(President·Co-Chair), Lee Holloway(초대 CTO, 이후 건강 문제로 퇴진)가 샌프란시스코에서 세운 회사입니다. Prince와 Holloway가 운영하던 스팸 추적 오픈 프로젝트 'Project Honey Pot'에서 "위협을 기록하는 데서 그치지 말고 막아 주자"는 아이디어가 나왔고, Prince와 Zatlyn의 하버드 경영대학원 사업계획이 회사의 모태가 됐습니다. 무료 사용자로 트래픽과 위협 데이터를 모은 뒤 유료·엔터프라이즈 고객으로 전환하는 프리미엄 모델로 성장했습니다.

쉽게 말하면, Cloudflare는 <b>"전 세계 340개 넘는 도시에 깔린 인터넷 고속도로 휴게소망"</b>입니다. 처음에는 휴게소에서 콘텐츠를 빨리 내주고(CDN) 공격 차량을 걸러 냈고(DDoS·WAF), 다음에는 회사 직원의 출입을 검사하는 관문(Zero Trust)이 됐습니다. 지금은 그 휴게소마다 작은 컴퓨터(Workers)와 GPU를 놓고 AI 에이전트가 일하는 장소로 쓰이고 있습니다.

| 시기 | 사건 | 의미 | 출처 성격 |
| --- | --- | --- | --- |
| 2009-07 | 델라웨어 법인 설립, 본사 샌프란시스코 | Project Honey Pot에서 출발 | 1차(10-Q) |
| 2010\~ | Act 1: CDN, DDoS 방어, WAF, DNS(1.1.1.1), Bot Management | 무료 고객 기반 네트워크 효과 | 2차 |
| 2017-02 | Cloudbleed: HTML 파서 버그로 고객 메모리 데이터 유출, 검색엔진 캐시 삭제 공조 | 첫 대형 보안 사고 | 2차 |
| 2017 | Daily Stormer 서비스 중단 | 콘텐츠 중재 논쟁의 출발점 | 2차 |
| 2017\~ | Act 3 시작: Workers(2017), R2(2021), D1(2022) | 개발자 플랫폼 | 2차 |
| 2019-07 | WAF 정규식 규칙 배포로 CPU 고갈, 약 30분 글로벌 5xx | 대형 장애 | 2차 |
| 2019-08 | 엘패소 총기난사 후 8chan 서비스 종료(IPO 한 달 전) | 콘텐츠 중재 | 2차 |
| 2019-09-13 | NYSE 상장(NET). 희망밴드 \$10\~12 → \$12\~14 상향 후 공모가 \$15. Class A 3,500만 주(+초과배정 525만 주), 총 \$5.25억(순 약 \$4.91억, 초과배정 제외). 시가 \$18, 종가 약 \$18.10(+20%). 주관 Goldman Sachs·Morgan Stanley·J.P. Morgan. 상장 직전 OFAC 제재 대상 사용 가능성 자진 공시 | | 2차 |
| 2020\~ | Act 2: Cloudflare One(Access, Gateway, Magic WAN) | Zero Trust/SASE, Zscaler·Palo Alto와 경쟁 | 2차 |
| 2021\~2024 | Sable Networks 특허소송: PTAB 무효화·약식판결 → 2024-02 텍사스 배심원 '비침해+무효' → Sable이 \$225,000 지급, 전 특허 공공 헌정 | 특허괴물 상대 완승 | 2차 |
| 2022-09 | Kiwi Farms 차단 | 표현의 자유 vs 안전 논란 | 2차 |
| 2023\~ | Act 4: Workers AI, AI Gateway | AI·에이전트 인터넷 | 2차 |
| 2025-02-06 | 2024년 4분기 실적 | 주가 +22.1%(옵션 내재변동 11.0%, 2차) | 2차 |
| 2025-06 | 0% 2030년 만기 전환사채 \$20억 + 캡드콜 \$283.4M | | 1차(10-Q) |
| 2025-07-01 | 신규 도메인 AI 크롤러 기본 차단, Pay Per Crawl 비공개 베타(HTTP 402). Condé Nast·AP·Gannett 등 지지 | AI 시대 콘텐츠 과금 | 2차 |
| 2025-10-30 | 2025년 3분기 실적 | 주가 +20.2%(2차) | 2차 |
| 2025-11-17 | Replicate 인수 발표(5만+ 모델 카탈로그), 12-01 종결, 현금 \$57.4M | AI 모델 플랫폼 | 2차(10-K 인용) |
| 2025-11-18 | 2019년 이후 최악 장애: ClickHouse 권한 변경으로 Bot Management 피처 파일이 2배로 커져 코어 프록시(FL2) 패닉. 11:20 UTC부터 X·ChatGPT 등 광범위 5xx, 14:24 UTC 전파 중단 후 복구. 공격 아님 | 운영 안정성 우려 | 1차(블로그)·2차 |
| 2026-02-10 | 2025년 4분기 매출 \$614.5M(+34%), FY25 \$2,167.9M(+30%). 당시 사상 최대 ACV 계약(연평균 \$42.5M) | 주가 +3.8\~5.2%(2차) | 1차 |
| 2026-02-23 | 52주 최저 \$158.83(장중) | | 2차 |
| 2026-05-07 | 1분기 매출 \$639.8M(+34%), 인력 약 20%(1,100명+) 감축 발표 | 05-08 주가 -23.6% | 1차(8-K) |
| 2026-08-06 | 2분기 매출 \$696.1M(+36%), FY 가이던스 상향 | 08-07 +5.6% | 1차 |
| 2026-08-10 | FedRAMP High(Class D), GovRAMP Moderate, DoD IL4 추진. 미국 정부기관 100곳+ 사용 | 정부 시장 | 2차 |
| 2026-08-11 | 0% 2031년 만기 전환사채 가격결정(\$21.75억 + 옵션 \$3.25억 → 최종 \$25억), 전환가 \$496.94(60% 프리미엄), 순조달 \$2,462.5M | | 1차 |
| 2026-08-15 | 2026년 만기 CB \$1,293.75M 현금 상환. 프리미엄분 220.7만 주 발행, 캡드콜로 141.8만 주 회수 | | 1차(10-Q) |
| 2026-09-03\~04 | OpenAI Daybreak(GPT-5.6 Cyber) 기반 취약점 탐지·수정 서비스 | 09-09 +10.5% | 2차 |
| 2026-09-15 | 광고 게재 페이지에서 Training·Agent 크롤러 기본 차단, Pay Per Use(성과형 과금) 베타 | | 2차 |
| 2026-11-05 | 3분기 매출 \$782.5M(+39%) | 11-06 +9.9% | 1차 |
| 2026-12-14 | 미공개 미국 AI 기업과 7년 \$86억+ 계약, Cloudflare Everywhere 발표 | 12-15 +10.27%(\$343.54) | 1차(8-K) |

| 위기·분쟁 | 내용 | 결과/상태 |
| --- | --- | --- |
| 2017 Cloudbleed | 고객 메모리 데이터 유출 | 캐시 삭제 공조로 수습 |
| 2019-07 장애 | WAF 규칙 배포로 약 30분 글로벌 장애 | 복구 |
| 콘텐츠 중재 | Daily Stormer(2017), 8chan(2019), Kiwi Farms(2022) | 논쟁 지속 |
| Sable 특허소송 | 2021\~2024 | 비침해+무효, Sable이 \$225,000 지급 |
| 2025-11-18 장애 | 2019년 이후 최악, 설정 파일 오류 전파 | 복구, 포스트모템 공개 |
| 2026-05 감원 쇼크 | 인력 약 20% 감축, 주가 -23.6% | 이후 회복 |
| 공매도 보고서 | 2024-12\~2026-12 주가에 영향을 준 리포트는 확인 못함 | 미확인 |

| 지배구조 항목 | 내용 |
| --- | --- |
| 경영진 | CEO Matthew Prince, President·Co-Chair Michelle Zatlyn, CFO Thomas Seifert, CTO Dane Knecht(2차) |
| 의결권 | Class B 주당 10표. 2026-10-22 기준 Class A 325,093,979주, Class B 33,298,276주 → Class B 약 3.33억 표 vs Class A 약 3.25억 표, <b>Class B가 의결권의 약 51%</b>(제 산술). 매도·전환 시 Class A로 바뀜(2026년 1\~9월 261.8만 주 전환) |
| 창업자 매도 | Prince: 10b5-1 계획(2025-02-11, 2026-02-26 채택)에 따라 2026년 3·6·7·8월 매도(8/5 33,631주 약 \$10M, 2차). Zatlyn: 7\~12월 거의 매월 약 3만 주를 신탁으로 매도(월 \$8\~12M, 제 추정), 9/3\~9/8 약 \$27.7M(2차) |
| 주식보상 | 2026년 3분기 SBC+관련 급여세 \$174.1M(매출의 22.2%, 제 산술), 1\~9월 \$442.2M(20.9%) |
| 희석 | 3분기 가중평균 3.571억 주(전년 3.493억 주 대비 +2.2%), 가이던스 기준 희석주식수 약 3.79억 주(CB 잠재주식 포함) |

> 🤔 <b>지배구조 메모:</b> 창업자 두 명이 17년째 회사를 이끌고 있고, Class B 주식으로 의결권 과반을 쥐고 있습니다. 매출의 20%를 넘는 주식보상과 창업자의 정기 매도는 일반 주주가 계속 봐야 할 부분입니다. 다만 Class B는 팔거나 전환하면 Class A로 바뀌어, 창업자 통제력은 시간이 지나면서 조금씩 줄어드는 구조입니다.

📰 참고: [3분기 10-Q(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000061/cloud-20260930.htm) · [IPO 첫날(Crunchbase)](https://news.crunchbase.com/public/cloudflare-opens-at-18-per-share-on-first-day-of-trading/) · [2025-11-18 장애 포스트모템(ilert)](https://www.ilert.com/postmortems/cloudflare-global-outage-nov-2025) · [Sable 소송(Vorys)](https://www.vorys.com/publication-cloudflare-inc-v-sable-networks-inc-sends-message-to-patent-trolls) · [5월 감원(CNBC)](https://www.cnbc.com/2026/05/07/cloudflare-net-q1-2026-stock-earnings-layoffs.html) · [Wikipedia](https://en.wikipedia.org/wiki/Cloudflare)

---

## 🛠️ ② 무엇으로 돈을 버나요?

<b>지역별 매출(2026년 3분기, 10-Q)</b>

| 지역 | 매출 | 비중 | YoY(제 산술) |
| --- | --- | --- | --- |
| 미국 | \$407.9M | 52% | +44% |
| EMEA | \$202.2M | 26% | +32% |
| APAC | \$111.7M | 14% | +32% |
| 기타 | \$60.7M | 8% | +46% |
| 합계 | \$782.5M | 100% | +39% |

채널 파트너 매출은 \$247.4M(32%, 전년 27%)이고 직접 판매가 \$535.1M(68%)입니다. 채널 비중이 오른 것은 파트너를 통한 엔터프라이즈 확장의 신호입니다.

<b>고객 규모별</b>

| 지표 | 2026년 3분기 | 비고 |
| --- | --- | --- |
| \$100K+ 고객 | 5,000곳 초과(+25% YoY) | 분기 순증 308곳, 연간 약 1,000곳(사상 최대) |
| 대형고객 매출 비중 | 75%(전년 73%) | |
| \$1M+ 고객 수 | 수치 미확인 | 콜에서 \$100K·\$500K·\$1M·\$5M 전 구간 사상 최대 순증만 언급 |
| 유료 고객 순증 | 158,000곳+(+110% YoY) | 개발자 유입 효과 |
| NRR | 122%(2분기 120%, 1분기 118%, 전년 119%) | 약 4년 만의 최고 |
| 활성 개발자 | 1,000만 명 돌파(연초 대비 2배+) | |

제품군(Application Services·Zero Trust·Developer Platform)별 매출은 공시하지 않습니다. 경영진은 Workers가 대형 pool-of-funds 계약 대부분에 들어간다고 설명합니다. Workers는 매출총이익률이 다소 낮지만 판매비용이 크게 낮다고 했습니다.

<b>분기 추이</b>

| 분기 | 매출 | YoY | Non-GAAP GM | Non-GAAP OPM | FCF(마진) |
| --- | --- | --- | --- | --- | --- |
| 2025년 3분기 | \$562.0M | +31% | 75.3% | 15.3% | \$75.0M(13%) |
| 2025년 4분기 | \$614.5M | +34% | - | 15% | - |
| 2026년 1분기 | \$639.8M | +34% | 72.8%(사상 최저, 2차) | 11% | 약 \$84M(제 산술) |
| 2026년 2분기 | \$696.1M | +36% | - | 14% | \$56.4M(8%) |
| 2026년 3분기 | \$782.5M | +39% | 72.4% | 17.5% | \$82.1M(10%) |

<b>단위경제성(2026년 3분기)</b>

| 지표 | 수치 | 해석 |
| --- | --- | --- |
| 매출총이익률 | GAAP 71.2% / Non-GAAP 72.4%(전년 75.3%) | AI·Workers 믹스와 서드파티 기술비로 하락. CFO는 장기 목표 범위 70\~77% 안이라고 언급 |
| 영업이익률 | GAAP -8.7% / Non-GAAP 17.5% | 26%p 차이의 대부분이 SBC |
| FCF 마진 | 10%(1\~9월 10.5%, 제 산술) | capex 선투입으로 정체 |
| SBC/매출 | 22.2% | 동종 SaaS 대비 높은 편 |
| 이자수익 | \$45.4M(분기) | 현금 \$5.1B 이자가 GAAP 손실 일부 상쇄 |
| GAAP 순손실 | \$34.1M(EPS -\$0.10) | CFO는 4분기 GAAP 흑자를 예상(기존 '늦어도 2028년'에서 앞당김, 2차) |

<b>자산·설비</b>

| 항목 | 내용 |
| --- | --- |
| 네트워크 | 130개국+ 340개 이상 도시(2026-12-14 보도자료, "330개 이상"은 구 수치) |
| GPU 배치 도시 | 최신 공식 수치 미확인 |
| 네트워크 capex | 2026년 매출의 14\~15% 가이던스(3분기 15%). 1\~9월 설비투자 \$237.0M + 내부개발 SW \$31.7M |
| 계약용 증분 capex | 약 \$2.3B(2026년 4분기 약 50%, 2027년 상반기 약 40%, 2027년 3분기 잔여) |
| 순 유형자산 | \$816.0M(2025년 말 \$618.7M) |
| 중국 | JD Cloud 파트너십에 의존(10-Q 위험요인) |

> 💡 <b>무료 사용자가 만든 원가 구조:</b> Cloudflare는 무료 사용자 트래픽으로 전 세계 네트워크를 먼저 채우고, 같은 서버 위에 보안·네트워킹·컴퓨트를 한 스택으로 얹어 팝니다. 도시와 서버를 깔아 두면 추가 트래픽의 한계비용이 낮아 규모가 커질수록 유리합니다. 다만 2026년에는 AI·Workers 비중이 커지면서 매출총이익률이 75%대에서 72%대로 내려왔습니다. \$86억 계약 같은 CPU 인프라 임대가 커지면 SaaS보다는 인프라 회사의 경제학에 가까워질 수 있습니다.

<b>경쟁 구도</b>

| 경쟁사 | 겹치는 영역 | Cloudflare 강점 | Cloudflare 약점 |
| --- | --- | --- | --- |
| Akamai | CDN, 보안, 엣지 컴퓨트(Linode) | 무료 고객 기반 데이터, 단일 스택, 성장률 | 대형 미디어·금융 레거시 관계는 Akamai 우위 |
| Fastly | CDN, 엣지 컴퓨트 | 규모·제품 폭·수익성 | 일부 대형 미디어 고객의 개발자 선호 |
| Zscaler | SSE/Zero Trust | 네트워크·개발자 플랫폼 결합, 가격 | 대기업 SSE 레퍼런스·점유율은 Zscaler 우위 |
| Palo Alto Networks | SASE, 방화벽 | 클라우드 네이티브 단일 네트워크 | 보안 번들·CISO 관계는 PANW 우위 |
| AWS CloudFront/Lambda | CDN, 서버리스 | 멀티클라우드 중립성, 이그레스 비용(R2) | 하이퍼스케일러의 번들링·GPU 규모 |
| Vercel/Netlify | 프론트엔드·엣지 개발자 플랫폼 | 자체 네트워크·보안 내장, 원가 | 개발자 경험·Next.js 생태계는 Vercel 우위 |

📰 참고: [3분기 실적 보도자료(Cloudflare IR)](https://cloudflare.net/news/news-details/2026/Cloudflare-Announces-Third-Quarter-2026-Financial-Results/default.aspx) · [3분기 Ex.99.1(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000060/q326exhibit991.htm) · [3분기 콜 녹취(StockAnalysis)](https://stockanalysis.com/stocks/net/transcripts/726816-q3-2026/) · [3분기 콜(BigGo)](https://finance.biggo.com/quote/NET/earnings-call/US_NET_2026-11-05) · [3분기 실적(AlphaSense)](https://www.alpha-sense.com/earnings/net/)

---

## 📊 ③ 숫자로 보는 Cloudflare

| 지표(2026년 3분기, 2026-11-05 발표) | 실제 | 컨센서스·비교 | 판정 |
| --- | --- | --- | --- |
| 매출 | \$782.5M(+39%) | \$734\~736.8M(2차), 자체 가이던스 \$736\~737M | +6.2\~6.6% 상회 |
| Non-GAAP EPS | \$0.38 | \$0.34\~0.35(2차) | +8.6\~11.8% 상회 |
| Non-GAAP 영업이익 | \$137.1M(17.5%) | - | 사상 최고 마진 |
| FCF | \$82.1M(10%) | - | 전년 13% 대비 하락 |
| RPO | \$2,876.8M(+34% YoY, 2차), 65%가 12개월 내 인식 | - | cRPO +37% |
| \$100K+ 고객 | 5,000곳 초과(+25%) | - | |

<b>FY2026 가이던스 변화</b>

| 발표일 | 매출 | Non-GAAP 영업이익 | Non-GAAP EPS |
| --- | --- | --- | --- |
| 2026-02-10 | \$2,785\~2,795M(2차) | 미확인 | 미확인 |
| 2026-05-07 | \$2,805\~2,813M | \$418\~421M | \$1.19\~1.20 |
| 2026-08-06 | \$2,864\~2,870M | \$443\~445M | \$1.25\~1.26 |
| 2026-11-05 | \$2,963\~2,964M | \$462\~463M | \$1.35 |
| 2026-12-14 | <b>\$2,993\~2,994M</b>(+38%, 제 산술) | <b>\$492\~493M</b> | <b>\$1.41</b> |

- <b>2026년 4분기 가이던스(12-14 갱신):</b> 매출 \$875\~876M(+42.5% YoY, 제 산술), Non-GAAP 영업이익 \$186\~187M, EPS \$0.49(주식수 약 3.79억 주).
  - 11월 가이던스 \$845\~846M보다 \$30M 높습니다.
  - 회사는 \$86억 계약의 증분 기여가 "de minimis(미미)"하다고 밝혀, 상향분은 대부분 기존 사업에서 나온 것입니다.
  - 11월 당시 4분기 컨센서스는 \$798.2M(2차)였습니다.

<b>재무상태(2026-09-30)</b>

| 항목 | 금액 |
| --- | --- |
| 현금·현금성·매도가능증권 | \$5,128.7M |
| 전환사채 장부가 | \$4,441.9M(액면 \$45억: 2030년 \$20억 + 2031년 \$25억) |
| 순현금(액면 기준) | 약 \$0.63B(제 산술) |
| 이연매출 | 유동 \$876.8M + 비유동 \$39.4M |
| 자본총계 | \$1,464.8M |
| 이자 현금지급 | 1\~9월 \$5만(0% 쿠폰 CB) |

> ❗ <b>가이던스를 읽는 법:</b> Cloudflare는 2026년 매 분기 가이던스를 넘기고 연간 전망을 올렸습니다. 4분기 가이던스 +42.5%에는 \$86억 계약 효과가 거의 없어, 기존 사업만으로도 성장이 빨라지고 있다는 뜻입니다. 반면 4분기에 증분 capex 약 \$11.5억이 나가면 순현금은 마이너스로 돌아설 수 있습니다(제 추론). 0% 쿠폰 CB라 이자 부담은 거의 없지만, 2030·2031년 만기 차환이 새 숙제가 됩니다.

📰 참고: [3분기 보도자료(Cloudflare IR)](https://cloudflare.net/news/news-details/2026/Cloudflare-Announces-Third-Quarter-2026-Financial-Results/default.aspx) · [\$86억 계약 8-K(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000063/net8k12142026exhibit991.htm) · [3분기 실적(Zacks)](https://www.zacks.com/stock/news/3025614/cloudflare-q3-earnings-beat-estimates-on-robust-enterprise-demand?cid=CS-STOCKNEWSAPI-FT-analyst_blog%7Cearnings_article-3025614) · [1분기 Ex.99.1(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000033/q126exhibit991.htm) · [2분기 Ex.99.1(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000053/q226exhibit991.htm)

---

## 🤝 ④ 누구와 계약했나요?

| 상대방 | 내용 | 규모/조건 | 상태 | 확인 수준 |
| --- | --- | --- | --- | --- |
| 미공개 "미국 선도 AI 기업"(기존 대형 AI 고객) | CPU 컴퓨트 \$7.9B + pool-of-funds 클라우드 서비스 \$750M+ | 7년 \$8.6B+, 연평균 ACV \$1.2B+. 2027년 2분기 말 45% 용량 인도, 2027년 말 완전 가동, 증분 capex 약 \$2.3B | 체결(2026-12-14 8-K). ⚠️ 상대방 실명 미확인, 언론의 특정 기업 추정 모두 미확인 | 1차·미확인 |
| 미공개 고객(2025년 4분기) | 당시 사상 최대 ACV | 연평균 ACV \$42.5M | 체결 | 1차 |
| "급성장 AI 고객"(2026년 3분기) | 1년 계약 | \$11M | 체결 | 2차(콜) |
| 급성장 기술기업(2026년 3분기) | 39개월 pool-of-funds, 애플리케이션 서비스+Workers | \$9.5M | 체결 | 2차 |
| 유럽 미디어 기업(2026년 3분기) | 5년 계약 | \$8.1M | 체결 | 2차 |
| ⚠️ 2025년 "\$1억 이상 계약" 보도 | | - | 1차 확인 못함 | 미확인 |
| OpenAI | Daybreak 모델(GPT-5.6 Cyber) 기반 취약점 탐지·수정, Daybreak Defense Network | 비공개, 금전 조건 없음 | 발표(2026-09-03\~04), 조기 접근 | 2차 |
| Anthropic / Meta Llama / NVIDIA | Workers AI에서 Llama 등 오픈 모델 제공, NVIDIA GPU 사용, Replicate 경유 Claude 등 접근 | 비공개 | 기술·제품 관계, 별도 대형 상업계약 미확인 | 미확인 |
| 하이퍼스케일러(AWS·Google·Microsoft) | 경쟁자이자 상호연결 대상, R2는 S3 이그레스 비용 대체 | - | 공식 파트너 계약 공시 없음 | - |
| 퍼블리셔(Condé Nast, AP, Gannett, The Atlantic, Time 등) | 허가 기반 크롤링 지지, Pay Per Crawl(최소 \$0.001/크롤, Cloudflare가 Merchant of Record) | 비공개 | 베타 | 2차 |
| Ceramic.ai, You.com | Pay Per Use 출시 파트너 | 비공개 | 베타(2026-09) | 2차 |
| 미국 정부 | FedRAMP High(Class D), GovRAMP Moderate, DoD IL4 추진, 100곳+ 정부기관 사용 | 비공개 | 인증 완료(2026-08) | 2차 |
| JD Cloud | 중국 내 네트워크 제공 | 비공개 | 유지(위험요인 공시) | 1차 |
| 2031년 CB 투자자 | Rule 144A 적격기관투자자, 0%, 전환가 \$496.94, 2029-08-20 전 상환 불가, 캡드콜 \$259.5M(캡은 발행일 종가 대비 최소 150% 프리미엄) | \$25억 | 발행 완료(2026-08-13), 투자자 실명 미공개 | 1차 |
| 2030년 CB 투자자 | 0%, 2030-06-15 만기 | \$20억 | 발행(2025-06) | 1차 |
| Replicate | 브랜드·API 유지, Workers AI 통합 | 현금 \$57.4M(2차) | 종결(2025-12-01) | 2차 |
| 2026년 인수(미상) | 주식 \$98.7M(35.1만 주) + 제한주식 37.2만 주, 현금 순지출 \$74.3M(1\~9월) | 대상 회사명 미확인 | 종결(10-Q) | 1차·미확인 |

> ⚠️ <b>계약 쪽 리스크:</b> \$86억 계약의 연 ACV \$12억은 FY2026 매출의 약 40%에 해당합니다(제 산술). 상대방이 누구인지 공시되지 않았고, 이 고객의 재무·전략 변화가 그대로 Cloudflare 실적 리스크가 됩니다. 또 매출 인식보다 capex 약 \$23억이 먼저 나가는 구조라, 인도가 늦어지면 현금은 나가고 매출은 늦게 들어옵니다. 회사는 이 계약이 장기 운영모델에 "상당히 accretive"하다고 말하지만 아직 검증 전입니다.

📰 참고: [\$86억 계약 8-K(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000063/net8k12142026exhibit991.htm) · [계약 반응(Invezz)](https://invezz.com/news/2026/12/15/cloudflare-stock-jumps-6-as-8-6b-ai-deal-wins-wall-street-support/) · [OpenAI 보안 파트너십(SecurityBrief)](https://securitybrief.com.au/story/cloudflare-launches-ai-vulnerability-defence-with-openai) · [Pay Per Crawl(Nieman Lab)](https://www.niemanlab.org/2025/07/cloudflare-will-block-ai-scraping-by-default-and-launches-new-pay-per-crawl-marketplace/) · [2031 CB 가격결정(Morningstar)](https://www.morningstar.com/news/business-wire/20260811905164/cloudflare-inc-announces-pricing-of-offering-of-2175-billion-of-0-convertible-senior-notes-due-2031) · [FedRAMP High(Quantum Insider)](https://thequantuminsider.com/2026/08/10/cloudflare-quantum-safe-government-security-fedramp-high/)

---

## 🗺️ ⑤ 앞으로 무엇을 하려고 하나요?

| 영역 | 현황 | 체크 포인트 |
| --- | --- | --- |
| Workers AI / Replicate | 5만+ 모델, 파인튜닝·커스텀 모델 배포 | GPU 활용률, 추론 매출 공시 여부 |
| AI Gateway | 모든 모델 공급자를 아우르는 단일 관측·프롬프트·비용 관리 | 에이전트 트래픽 과금 |
| 에이전트 인프라 | Dynamic Workers, Durable Objects, Containers. 에이전트 요청 +1,700% YoY(2차) | "Cloudflare Everywhere"(고객 환경 어디든 배포) 후속 계약 |
| Pay Per Crawl → Pay Per Use | 2025-07 비공개 베타 → 2026-09-15 성과형 과금 베타(Ceramic.ai, You.com) | 퍼블리셔 정산 규모, Google 크롤러 분리 여부 |
| 포스트퀀텀 | 2026-02-23 포스트퀀텀 SASE 무상 제공(2차), 정부용 양자내성 플랫폼 | 규제 수요(NSA 경고 등) |
| 보안 AI | OpenAI Daybreak 기반 취약점 탐지·수정(조기 접근) | 유료 전환 |
| \$86억 계약 인프라 | 증분 capex 약 \$2.3B, 보유 현금으로 전액 조달(추가 CB 계획 미발표) | 2027-06-30 45% 인도, 2027년 말 완전 가동 |

| 장기 목표 | 내용 |
| --- | --- |
| 연환산 매출 \$50억 | 2023년 제시된 "2027년 4분기 연환산 \$50억" 목표는 1차 원문 재확인 못함(검증 필요). 4분기 가이던스 \$875.5M × 4 = 연환산 약 \$35억. 2027년 4분기 분기 \$12.5억이 되려면 YoY +43% 필요(제 산술) |
| \$86억 계약 효과 | 2027년 말 완전 가동 시 분기 약 \$3억(연 ACV \$1.2B ÷ 4)이 더해져 \$50억 목표 달성 가능성이 크게 높아짐(제 추론, 매출 인식 패턴 미공개) |
| 수익성 | CFO: 이번 계약은 장기 운영모델 목표에 "상당히 accretive". 4분기 GAAP 흑자 예상(기존 '늦어도 2028년 말'에서 앞당김, 2차) |
| 애널리스트 전망 | 계약 발표 전 2027년 매출 컨센서스 \$3.93B(3분기 실적 전 \$3.70B, TIKR 집계, 2차) |

> 🤔 Cloudflare가 그리는 그림은 "AI 에이전트가 인터넷의 새 사용자가 되면, 그 에이전트가 돌아가고 지나가는 길목을 우리가 가진다"입니다. Workers·AI Gateway·크롤러 과금이 모두 이 방향입니다. \$86억 계약은 이 회사가 하이퍼스케일러급 인프라 계약을 실제로 수행할 수 있는지 보여 줄 첫 시험대입니다. 성공하면 TAM이 크게 넓어지고, 실패하거나 마진이 낮으면 SaaS가 아니라 인프라 회사 배수로 다시 평가받을 위험이 있습니다.

📰 참고: [\$86억 계약 8-K(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000063/net8k12142026exhibit991.htm) · [Replicate 인수(SiliconANGLE)](https://siliconangle.com/2025/11/17/cloudflare-acquires-ai-deployment-startup-replicate/) · [AI 크롤러 기본값(Solangle)](https://solangle.com/ai-crawler-defaults-2026.html) · [업사이드 분석(TIKR)](https://www.tikr.com/blog/cloudflare-heres-why-numbers-point-to-156-upside) · [AI 클라우드(The Stack)](https://www.thestack.technology/cloudflare-to-buy-replicate-cto-were-building-the-ai-cloud/)

---

## 📉 ⑥ 주가와 밸류에이션

| 날짜 | 종가/변동 | 원인 |
| --- | --- | --- |
| 2026-06-15 | \$235.71 | 기준점 |
| 2026-06-30 | \$245.28 | 5월 폭락 이후 회복 |
| 2026-07-15 | \$273.04 | AI 인프라주 랠리 |
| 2026-07-31 | \$278.98 | |
| 2026-08-06 | \$284.43 | 장 마감 후 2분기 실적 |
| 2026-08-07 | \$300.27(+5.6%) | 2분기 매출 +36%, 가이던스 상향 |
| 2026-08-10 | \$310.59 | CB 전환가 산정 기준가 |
| 2026-08-31 | \$305.11 | CB 발행 소화 |
| 2026-09-08 | \$284.30 | |
| 2026-09-09 | \$314.18(+10.5%) | OpenAI 보안 파트너십 |
| 2026-09-30 | \$347.28 | |
| 2026-10-15 | \$316.32 | 10/6 장중 \$370.35 후 조정 |
| 2026-10-30 | \$280.70(-9.5%) | 원인 미확인(소프트웨어 섹터 약세 추정) |
| 2026-11-05 | \$244.51(-8.3%) | 실적 발표 당일 장중 하락, 원인 미확인 |
| <b>2026-11-06</b> | <b>\$268.75(+9.9%)</b> | 3분기 실적·가이던스 서프라이즈 |
| 2026-11-30 | \$331.75(+11.8%) | 원인 미확인 |
| 2026-12-03 | \$373.65(+13.2%) | NSA의 AI·양자 위협 경고로 사이버보안주 랠리(2차) |
| 2026-12-04 | \$384.01 | 52주 종가 최고 |
| 2026-12-11 | \$309.43(-6.5%) | 원인 미확인(12/4 대비 -19%) |
| 2026-12-14 | \$311.54 | 장 마감 후 \$86억 계약 발표 |
| <b>2026-12-15</b> | <b>\$343.54(+10.3%)</b> | 계약·가이던스 상향 |
| 2026-12-16 | \$348.51(+1.5%) | 목표가 상향 러시 |

- 6개월 수익률은 +47.9%(제 산술), 연초 대비 약 +74%(2차)입니다. 6개월 동안 일간 ±10% 움직임이 6회 넘게 있었습니다.
- 52주 범위는 \$158.83(2026-02-23 장중)\~\$389.00(2026-12-03 장중)입니다. 현재가는 저점 대비 +119%, 고점 대비 -10%입니다.

| 지표(제 산술, 2026-12-16 종가 \$348.51) | 계산 | 값 |
| --- | --- | --- |
| 시가총액 | \$348.51 × 3.584억 주(A+B, 2026-10-22) | 약 \$124.9B |
| EV | 시총 − 현금 \$5.13B + CB 액면 \$4.5B | 약 \$124.3B |
| EV/FY2026 매출 | ÷ \$2.9935B | 약 41.5배 |
| EV/TTM 매출 | ÷ \$2.733B(2025년 4분기\~2026년 3분기) | 약 45.5배 |
| EV/2027 매출 | ÷ \$3.93B(계약 전 컨센서스, 2차) | 약 31.6배 |
| P/FCF | 시총 ÷ (1\~9월 FCF \$222.5M × 4/3) | 약 420배 |
| P/E(Non-GAAP) | \$348.51 ÷ \$1.41 | 약 247배 |
| Rule of 40 | 매출성장 39% + FCF 마진 10% | 49 |
| Rule of 40(영업이익 기준) | 39% + Non-GAAP OPM 17.5% | 56.5 |
| 공매도 | 약 888만 주, 유통주식의 3.14%, 커버일수 2.46일(2026-11-30 결제분 추정, 2차). 7월 중순 3.47%에서 하락 | |
| 베타 | 1.29\~1.41(MarketBeat 1.29, Google 1.30, CNBC 1.41, 2차) | |
| 컨센서스 | MarketBeat 평균 목표가 \$374.50, Buy 20·Hold 4·Sell 2(2차). Google Finance 27명 중 Buy 23·Hold 3·Sell 1(2차) | |

<b>목표가 변경(2차)</b>

| 증권사 | 변경 | 의견 | 일자 |
| --- | --- | --- | --- |
| Jefferies(Joseph Gallo) | \$315 → \$500 | Hold → <b>Buy 상향</b>("at an inflection point") | 2026-12-11 |
| BTIG | → \$430 | Buy | 2026-12-15 |
| Oppenheimer | \$380 → \$430 | Outperform | 2026-10-09 |
| Baird | → \$425 | Outperform | 2026-12-15 |
| Piper Sandler | \$337 → \$418 | Overweight | 2026-12-15 |
| Mizuho | \$375 → \$415 | Outperform | 2026-12-07 |
| Stifel | \$370 → \$410 | Buy | 2026-12-16 |
| Citizens | \$394 유지 | Market Outperform | 2026-12-15 |
| KeyBanc | \$375 유지 | Overweight | 2026-12-15 |
| RBC | \$405 → \$350(11월) → \$371(12/15) | Outperform(톱픽) | 2026-11/12 |
| Bernstein | → \$363 | 미확인 | 2026-12-16 |
| Scotiabank | \$390 → \$360 | 미확인 | 2026-11 |
| Cantor Fitzgerald | \$310 → \$341 | Neutral | 2026-12-15 |
| Guggenheim(John Difucci) | \$190 → \$203 | <b>Sell</b> 유지 | 2026-12-15 |

목표가 분포는 \$203\~500입니다. 강세 측은 Workers·에이전트 컴퓨트로 TAM이 넓어진다는 점을, 약세 측(Guggenheim)은 EV/NTM 반복매출 약 30배라는 밸류에이션을 근거로 듭니다.

> 💡 <b>싼가, 비싼가?</b> 비쌉니다. EV/FY2026 매출 약 41배, P/FCF 약 420배, Non-GAAP P/E 약 247배는 성장 가속이 2027년에도 이어진다는 전제를 이미 반영한 가격입니다(제 산술). Rule of 40은 49로 통과하지만, FCF 기준으로는 극단적인 배수입니다. 지금 주가에는 "AI 에이전트 인프라 + 장기 마진 확장"이라는 옵션 가치가 크게 들어가 있고, 실행 실수가 나오면 배수가 빠르게 줄 수 있습니다. 2026년 11월 RBC가 소프트웨어 피어 배수 하락만으로 목표가를 낮춘 전례도 있습니다.

<b>핵심 동인(중요도 순)</b>

1. <b>\$86억 계약 실행:</b> 2027년 2분기 말 45% 인도 일정, capex 집행, 마진 accretion 입증
2. <b>매출 성장 가속 지속성:</b> 4분기 가이던스 +42.5%, 2027년 가이던스 수준
3. <b>NRR·대형고객:</b> NRR 122%가 125%+로 오르는지
4. <b>매출총이익률:</b> 72%대가 바닥인지, AI·CPU 인프라 믹스로 더 내려가는지
5. <b>FCF와 희석:</b> 대규모 capex 이후 FCF 마진 회복, SBC 20%+ 축소
6. <b>AI 섹터 베타:</b> 엔비디아·하이퍼스케일러 capex 심리와 동조
7. <b>안정성 사고:</b> 2025-11-18 같은 대형 장애 재발 시 엔터프라이즈 신뢰 훼손

📰 참고: [주가 이력(StockAnalysis)](https://stockanalysis.com/stocks/net/history/) · [주가 이력(Quiver Quant)](https://www.quiverquant.com/stock/NET/historical-prices/) · [Jefferies·BTIG 목표가(Investing.com)](https://www.investing.com/news/analyst-ratings/cloudflare-stock-price-target-raised-to-430-by-btig-on-865b-ai-deals-93CH-5087029) · [RBC 목표가(Investing.com)](https://www.investing.com/news/analyst-ratings/cloudflare-stock-price-target-raised-to-371-by-rbc-capital-on-ai-deal-93CH-5087577) · [Guggenheim(Investing.com)](https://www.investing.com/news/analyst-ratings/guggenheim-raises-cloudflare-stock-price-target-to-203-on-ai-deal-93CH-5087100) · [12/3 급등(Benzinga)](https://www.benzinga.com/markets/tech/26/12/63829203/why-is-cloudflare-stock-surging-thursday)

---

## 🟢 ⑦ 강세 논리(Bull case)

- <b>성장이 4년 만에 가장 빠릅니다.</b> 3분기 +39%, 4분기 가이던스 +42.5%, FY2026 가이던스 네 차례 상향.
- <b>기존 고객이 더 많이 씁니다.</b> NRR 118% → 120% → 122%, \$100K+ 고객 +25%, 대형고객 매출 비중 75%.
- <b>개발자 플랫폼이 판매를 끌어당깁니다.</b> 활성 개발자 1,000만+, Workers가 대형 pool-of-funds 계약 대부분에 포함.
- <b>하이퍼스케일러급 계약 첫 수주.</b> 7년 \$86억+, 연 ACV \$12억+, 회사는 장기 마진에 accretive하다고 설명.
- <b>수익성 개선.</b> Non-GAAP 영업이익률 17.5%(사상 최고), 4분기 GAAP 흑자 예상(2차).
- <b>저렴한 자금.</b> 0% 쿠폰 CB \$45억, 현금 \$51억으로 증분 capex를 자체 조달.

## 🔴 ⑧ 약세 논리(Bear case)

- <b>밸류에이션이 실수를 허용하지 않습니다.</b> EV/매출 약 41배, P/FCF 약 420배(제 산술).
- <b>단일 고객 집중.</b> 연 ACV \$12억 계약 하나가 FY2026 매출의 약 40%(제 산술), 상대방은 미공개.
- <b>마진 희석.</b> Non-GAAP 매출총이익률 75.3% → 72.4%, CPU 인프라 임대는 SaaS보다 마진이 낮을 수 있습니다.
- <b>현금 선투입.</b> 4분기 증분 capex 약 \$11.5억으로 순현금이 마이너스로 돌아설 가능성(제 추론).
- <b>희석과 지배구조.</b> SBC 매출의 22%, 창업자 정기 매도, Class B 의결권 약 51%(제 산술).
- <b>운영 리스크.</b> 단일 설정 오류가 전 세계로 퍼지는 구조(2019-07, 2025-11-18).

> ⚠️ <b>포트폴리오 관점:</b> Cloudflare는 보안·네트워크 SaaS이지만, 2026년 하반기 주가는 AI 인프라 심리와 함께 움직였습니다. 베타 1.29\~1.41에 일간 ±10% 변동이 잦습니다. MU·IREN·SOXL·TQQQ와 AI 인프라 요인의 상관이 높아 분산 효과가 작고, Nasdaq 하락 시 TQQQ·SOXL과 함께 손실이 커질 수 있습니다.

📰 참고: [3분기 콜(Yahoo Finance)](https://finance.yahoo.com/markets/stocks/articles/cloudflare-net-q3-2026-earnings-074900653.html) · [실적 Q&A(Yahoo Finance)](https://finance.yahoo.com/markets/stocks/articles/cloudflare-earnings-analysis-questions-answered-182556402.html) · [Baird 목표가(Investing.com)](https://www.investing.com/news/analyst-ratings/baird-raises-cloudflare-stock-price-target-to-425-on-86b-ai-deal-93CH-5087281) · [계약 효과(INDmoney)](https://www.indmoney.com/blog/us-stocks/cloudflare-stock-surge-8-6-billion-ai-cpu-deal) · [1분기 매출총이익률(CryptoNews)](https://cryptonews.net/news/analytics/32835057/)

---

## 🔭 ⑨ 앞으로 지켜볼 것들

| 시점 | 이벤트 | 체크 포인트 |
| --- | --- | --- |
| 2026-12월 말 | 4분기 증분 capex 약 \$1.15B 집행 | 순현금 변화 |
| 2027-02-09\~11(⚠️ 미확정, 데이터 업체 추정) | 2026년 4분기·FY2026 실적, FY2027 첫 가이던스 | FY2027 성장률, FCF 경로 |
| 2027-02월 말 | 10-K | 고객 집중도, 대형계약 회계처리 |
| 2027-04월경 | DEF 14A | 보상·지배구조 |
| 2027-05월 초 | 2027년 1분기 실적 | |
| 2027-06-30 | \$86억 계약 초기 용량 45% 인도 목표 | 일정 준수, 매출 인식 시작 |
| 2027-09월 | Birthday Week(신제품) | |
| 2027-12월 말 | 계약 용량 완전 가동 목표 | |

<b>분기마다 볼 지표</b>

| 지표 | 최근값(2026년 3분기) | 경고 신호 | 개선 신호 |
| --- | --- | --- | --- |
| 매출 YoY | 39% | 33% 미만으로 재둔화 | 40%+ 유지 |
| 가이던스 초과폭 | +6% | 2% 미만 | 4%+ |
| NRR | 122% | 118% 미만 | 125%+ |
| \$100K+ 고객 YoY | +25% | 20% 미만 | 25%+ |
| 대형고객 매출 비중 | 75% | 정체 | 상승 |
| RPO / cRPO YoY | +34% / +37% | 매출 성장률 하회 | \$86억 계약 반영 후 급증 |
| Non-GAAP GM | 72.4% | 70% 미만 | 74%+ 회복 |
| Non-GAAP OPM | 17.5% | 15% 미만 | 20%+ |
| FCF 마진 | 10% | 계약 capex 제외 후에도 하락 | 15%+ |
| SBC/매출 | 22% | 상승 | 18% 미만 |
| 네트워크 capex/매출 | 15% | 계약 외 capex 급증 | 가이던스 유지 |
| 활성 개발자 | 1,000만+ | 증가 정체 | 유료 전환율 공시 |
| 희석주식수 | 약 3.79억 주 | 연 +3% 초과 | 연 +2% 미만 |

> 💡 <b>용어 한 줄 정리</b>
>
> - <b>CDN / DDoS / WAF:</b> 사용자 가까운 서버에서 콘텐츠 전송 / 대량 트래픽 공격 / 웹 애플리케이션 방화벽
> - <b>Zero Trust / SASE / SSE:</b> 위치와 무관하게 모든 접근을 검증하는 보안 모델 / 네트워킹+보안 통합 클라우드 / 그 보안 부분
> - <b>Workers / 이솔레이트:</b> V8 이솔레이트 기반 서버리스 컴퓨트 / 컨테이너보다 가벼운 실행 격리 단위
> - <b>R2 / D1 / Durable Objects:</b> 이그레스 비용 없는 객체 스토리지 / 서버리스 SQL DB / 상태 유지형 컴퓨트
> - <b>Workers AI / AI Gateway:</b> 엣지 GPU 추론 서비스 / 모델 호출 관측·관리 계층
> - <b>Pay Per Crawl / Pay Per Use:</b> AI 크롤러에 요청당 과금(HTTP 402) / AI 답변에 콘텐츠가 쓰일 때 과금
> - <b>NRR:</b> 전년 같은 고객군 대비 현재 매출 비율
> - <b>RPO / cRPO:</b> 잔여 계약 수행의무 / 그중 12개월 내 인식분
> - <b>ACV / Pool-of-funds:</b> 연평균 계약가치 / 약정 금액 안에서 여러 제품을 자유롭게 소진하는 계약
> - <b>캡드콜 / 10b5-1:</b> CB 희석을 상한가까지 상쇄하는 파생계약 / 내부자의 사전 계획 매매
> - <b>FedRAMP High:</b> 미국 연방정부 고위험 데이터용 클라우드 보안 인증 최고 등급
> - <b>Rule of 40:</b> 매출성장률 + 이익률 ≥ 40%면 건전하다는 SaaS 경험칙

---

## 💭 나의 시선

Cloudflare를 공부하면서 든 생각은, 2026년 12월 14일 하루로 이 회사의 평가 기준이 바뀌기 시작했다는 점입니다. 그전까지는 "빠르게 크는 보안·네트워크 SaaS"였고, 그 후로는 "AI 에이전트가 일하는 인프라를 7년 단위로 빌려주는 회사"라는 이야기가 붙었습니다. 기존 사업만으로도 성장률이 4년 만의 최고를 찍고 있다는 점이 이 이야기를 뒷받침합니다.

답이 나올 지점은 두 곳입니다. 첫째는 2027년 2월 FY2027 가이던스입니다. 성장률 35% 이상과 매출총이익률 72% 이상이 함께 나오는지를 봐야 합니다. 둘째는 2027년 6월 말 \$86억 계약의 첫 45% 인도입니다. 인프라 계약을 SaaS 수준의 마진으로 돌릴 수 있는지가 여기서 처음 드러납니다. 두 시험을 통과하지 못하면 지금의 41배 매출 배수는 유지되기 어렵습니다.

## 🧭 대응 프레임(개인 메모)

보유 현황: 주식일지 시트를 이번에 확인하지 못해 <b>보유 여부 미확인</b>입니다.

<b>관찰 포인트</b>

1. FY2027 매출 가이던스가 +35% 이상인지
2. Non-GAAP 매출총이익률이 72% 이상을 지키는지
3. 10-K의 고객 집중도 공시(\$86억 계약 상대방 비중)
4. 4분기 capex 집행 후 순현금과 FCF 경로
5. 2027-06-30 45% 용량 인도 일정
6. NRR 125%+ 도달 여부

- <b>신규 진입 조건(예시):</b> 포트폴리오의 2\~3% 이내 소규모로 분할 시작. 관찰 포인트 1\~3이 확인되면 추가. 일간 ±10% 변동이 잦으니 한 번에 들어가지 않음.
- <b>재검토·축소 조건(예시):</b> FY2027 가이던스 성장률 30% 미만, 매출총이익률 70% 미만, 계약 인도 지연이나 상대방 관련 부정적 공시.

> ⚠️ 밸류에이션이 높은 고베타 종목이라, 좋은 뉴스에도 차익 매물로 하루 -10% 가까이 빠지는 날이 있었습니다(2026-10-30, 2026-12-11). 미리 정한 이정표로 움직이려 합니다.

---

## ✍️ 정리하며

1. Cloudflare는 <b>전 세계 340개 넘는 도시 네트워크 위에 보안·네트워크·컴퓨트를 한 스택으로 파는 회사</b>이고, 성장률은 39%로 4년 만의 최고입니다.
2. 2026-12-14 <b>7년 \$86억+ AI 컴퓨트 계약</b>으로 AI 에이전트 인프라 회사로 다시 평가받고 있지만, EV/매출 약 41배라는 높은 기대가 이미 가격에 들어 있습니다(제 산술).
3. <b>2027년 2월 FY2027 가이던스와 2027년 6월 첫 45% 인도</b>가 이 기대를 확인할 첫 시험대입니다.

> 길목을 가진 회사가 길 위에 집까지 짓기 시작했습니다. 집이 제때, 제값에 지어지는지가 이제 주가를 정합니다.

> ⚠️ 본 글은 2026-12-17 KST까지 공개된 Cloudflare 공시(10-Q, 8-K, Form 4)와 Research 조사 및 언론 보도를 바탕으로 했습니다. 주가는 2026-12-16 미국 종가 기준이고 데이터 집계 사이트마다 소폭 차이가 있으며, 12-16 종가는 단일 출처입니다. 2026-02-10 최초 FY 가이던스, RPO YoY 증가율, 공매도·베타, 목표가는 2차 자료입니다. \$86억 계약 상대방, \$1M+ 고객 수, GPU 배치 도시 수, 2026년 인수 대상, 2025년 "\$1억 이상 계약" 보도, \$50억 목표 원문은 미확인입니다. 밸류에이션·비율·의결권 계산은 개인 산술이며, 4분기 capex 집행 후 순현금·EV는 달라집니다. 보유 포지션은 확인하지 않았습니다. <b>투자 권유가 아니며, 투자 판단의 책임은 본인에게 있습니다.</b>

#Cloudflare #NET #클라우드플레어 #ZeroTrust #Workers #AI에이전트 #엣지컴퓨팅 #미국주식 #기업분석

---

## 📎 출처 링크 모음

<details>
<summary>1. 기업 연혁</summary>

- 상장: [Crunchbase(첫날)](https://news.crunchbase.com/public/cloudflare-opens-at-18-per-share-on-first-day-of-trading/), [Crunchbase(공모)](https://news.crunchbase.com/?p=20420), [Bernama](https://www.bernama.com/en/news.php?id=1767063), [Motley Fool(2019)](https://www.fool.com/investing/2019/09/13/why-cloudflare-stock-surged-today.aspx), [Empor](https://empor.top/us/NET), [Wikipedia](https://en.wikipedia.org/wiki/Cloudflare)
- 위기·소송: [Sable 소송(Vorys)](https://www.vorys.com/publication-cloudflare-inc-v-sable-networks-inc-sends-message-to-patent-trolls), [Sable 소송(TechReport)](https://techreport.ngo/engineering/cloudflare-defeats-patent-troll-sable-at-trial/), [2025-11-18 장애(ilert)](https://www.ilert.com/postmortems/cloudflare-global-outage-nov-2025), [장애 원인(iTechGuides)](https://www.itechguides.com/cloudflare-says-highly-disruptive-outage-was-not-caused-by-an-attack/), [5월 감원 8-K(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000033/cloud-20260507.htm), [5월 감원(CNBC)](https://www.cnbc.com/2026/05/07/cloudflare-net-q1-2026-stock-earnings-layoffs.html), [5월 감원(Proactive)](https://www.proactiveinvestors.com/companies/news/1091978/cloudflare-shares-tumble-on-weak-guidance-ai-driven-restructuring-1091978.html)
- 이정표: [4Q25 Ex.99.1(SEC)](https://www.sec.gov/Archives/edgar/data/1477333/000147733326000008/q425exhibit991.htm), [실적 반응 이력(Investing.com)](https://www.investing.com/news/stock-market-news/cloudflare-stock-may-move-11-on-aug-6-earnings-release-93CH-4825143), [주가 점프 이유(Yahoo)](https://finance.yahoo.com/markets/stocks/articles/why-did-cloudflare-stock-jump-143941012.html), [Replicate(DeepNoodle)](https://deepnoodle.ai/atlas/organizations/replicate), [AI 크롤러 차단(PrismCrawl)](https://www.prismcrawl.com/blog/ai-crawler-traps-cloudflare-ai-labyrinth), [OpenAI 파트너십(247 Wall St.)](https://247wallst.com/investing/2026/09/09/cloudflare-surges-9-on-openai-security-partnership-zscaler-rises-3/), [광고 페이지 크롤러 차단(Startup Fortune)](https://startupfortune.com/cloudflare-starts-blocking-ai-crawlers-by-default-on-ad-pages-this-week/), [Clearank](https://clearank.com/stock/cloudflare-net/)
- 지배구조·내부자: [3분기 10-Q(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000061/cloud-20260930.htm), [Form 4 Prince(1)](https://www.sec.gov/Archives/edgar/data/0001477333/000178692526000025/wk-form4_1782344415.xml), [Form 4 Prince(2)](https://www.sec.gov/Archives/edgar/data/0001477333/000178692526000031/wk-form4_1785972255.xml), [Prince 내부자 거래(GuruFocus)](https://www.gurufocus.com/insider/129326/matthew-prince), [Form 4 Zatlyn(1)](https://www.sec.gov/Archives/edgar/data/0001477333/000178695126000018/wk-form4_1787347677.xml), [Form 4 Zatlyn(2)](https://www.sec.gov/Archives/edgar/data/0001477333/000178695126000025/wk-form4_1791419587.xml), [Form 4 Zatlyn(3)](https://www.sec.gov/Archives/edgar/data/0001477333/000178695126000031/wk-form4_1795215479.xml), [Form 4(4)](https://www.sec.gov/Archives/edgar/data/0001477333/000110465926136349/tm2631691-2_4seq1.xml), [Form 4(5)](https://www.sec.gov/Archives/edgar/data/0001477333/000178695126000012/wk-form4_1784156360.xml), [9월 매도(Parameter)](https://parameter.io/cloudflare-net-stock-soars-10-following-openai-powered-security-partnership-announcement/)
</details>

<details>
<summary>2. 주력 산업</summary>

- 실적 자료: [3분기 보도자료(Cloudflare IR)](https://cloudflare.net/news/news-details/2026/Cloudflare-Announces-Third-Quarter-2026-Financial-Results/default.aspx), [3분기 Ex.99.1(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000060/q326exhibit991.htm), [1분기 10-Q(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000038/cloud-20260331.htm), [2분기 10-Q(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000054/cloud-20260630.htm), [실적 예측(Benzinga)](https://www.benzinga.com/quote/NET/earnings-forecasts)
- 콜·분석: [3분기 콜(StockAnalysis)](https://stockanalysis.com/stocks/net/transcripts/726816-q3-2026/), [3분기 콜(BigGo)](https://finance.biggo.com/quote/NET/earnings-call/US_NET_2026-11-05), [3분기 콜(Yahoo)](https://finance.yahoo.com/markets/stocks/articles/cloudflare-net-q3-2026-earnings-074900653.html), [3분기 콜(Yahoo 2)](https://finance.yahoo.com/markets/stocks/articles/cloudflare-inc-net-q3-2026-052238415.html), [3분기 콜(6ix)](https://6ix.com/event/cloudflare-inc-net-q3-2026-earnings-call), [3분기 콜(Moomoo)](https://www.moomoo.com/community/feed/cloudflare-q3-2026-earnings-conference-call-117566068424709), [AlphaSense](https://www.alpha-sense.com/earnings/net/), [1분기 마진(CryptoNews)](https://cryptonews.net/news/analytics/32835057/), [2분기(456x Research)](https://456xresearch.substack.com/p/cloudflare-fiscal-q2-2026-earnings)
- 네트워크: [Cloudflare for Government](https://www.cloudflare.com/cloudflare-for-government/)
</details>

<details>
<summary>3. 향후 계획</summary>

- 가이던스: [\$86억 계약 8-K(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000063/net8k12142026exhibit991.htm), [1분기 Ex.99.1(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000033/q126exhibit991.htm), [2분기 Ex.99.1(SEC)](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000053/q226exhibit991.htm), [3분기 가이던스(MarketScreener)](https://www.marketscreener.com/news/cloudflare-inc-provides-earnings-guidance-for-the-third-quarter-and-full-fiscal-year-2026-ce7f50d2dd8fff2c), [3분기 실적(Zacks)](https://www.zacks.com/stock/news/3025614/cloudflare-q3-earnings-beat-estimates-on-robust-enterprise-demand?cid=CS-STOCKNEWSAPI-FT-analyst_blog%7Cearnings_article-3025614), [3분기 시간외(Investing.com)](https://www.investing.com/news/earnings/cloudflare-shares-soar-afterhours-on-blowout-q3-results-strong-forecast-5005697), [3분기 후 상승(Yahoo)](https://finance.yahoo.com/markets/stocks/articles/net-stock-rises-10-post-121100821.html), [업사이드(TIKR)](https://www.tikr.com/blog/cloudflare-heres-why-numbers-point-to-156-upside), [실적 일정(Investing.com)](https://www.investing.com/equities/cloudflare-inc-earnings), [실적 일정(TipRanks)](https://www.tipranks.com/stocks/net/earnings)
- 제품: [Replicate 인수(SiliconANGLE)](https://siliconangle.com/2025/11/17/cloudflare-acquires-ai-deployment-startup-replicate/), [Replicate(The Top Voices)](https://thetopvoices.com/news/cloudflare-acquires-replicate-to-expand-global-ai-model-platform), [Replicate(The Stack)](https://www.thestack.technology/cloudflare-to-buy-replicate-cto-were-building-the-ai-cloud/), [AI 크롤러 기본값(Solangle)](https://solangle.com/ai-crawler-defaults-2026.html), [AI Crawl Control(Built2Win)](https://built2winweb.com/blog/cloudflare-ai-crawl-control/)
- 조달: [2031 CB 계획(Investing.com)](https://www.investing.com/news/company-news/cloudflare-plans-2175-billion-convertible-notes-offering-93CH-4848668), [2031 CB 가격결정(Investing.com)](https://www.investing.com/news/company-news/cloudflare-prices-2175-billion-convertible-notes-offering-93CH-4850910), [2031 CB Ex.99.2(SEC)](https://www.sec.gov/Archives/edgar/data/1477333/000095010326012340/dp251721_ex9902.htm), [CB 발행 소화(Quiver Quant)](https://www.quiverquant.com/news/Cloudflare+slips+as+investors+digest+recent+fundraising+and+a+softer+software+tape)
</details>

<details>
<summary>4. 다른 기업과의 계약 관계</summary>

- \$86억 계약: [Invezz](https://invezz.com/news/2026/12/15/cloudflare-stock-jumps-6-as-8-6b-ai-deal-wins-wall-street-support/), [INDmoney](https://www.indmoney.com/blog/us-stocks/cloudflare-stock-surge-8-6-billion-ai-cpu-deal), [Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/cloudflare-net-gets-boost-multi-053546952.html), [TradingView/GuruFocus](https://www.tradingview.com/news/gurufocus:c5c74343b094b:0-cloudflare-lands-massive-8-6-billion-ai-deal-as-shares-jump-5/), [시간외 급등(Yahoo)](https://finance.yahoo.com/markets/stocks/articles/net-stock-soars-hours-cloudflare-221334029.html)
- AI·보안: [OpenAI(SecurityBrief)](https://securitybrief.com.au/story/cloudflare-launches-ai-vulnerability-defence-with-openai), [OpenAI(TechAfrica News)](https://techafricanews.com/2026/09/14/cloudflare-and-openai-partner-on-ai-powered-vulnerability-discovery-and-remediation/), [Pay Per Crawl(Nieman Lab)](https://www.niemanlab.org/2025/07/cloudflare-will-block-ai-scraping-by-default-and-launches-new-pay-per-crawl-marketplace/)
- 정부·CB: [FedRAMP High(Quantum Insider)](https://thequantuminsider.com/2026/08/10/cloudflare-quantum-safe-government-security-fedramp-high/), [FedRAMP(Certi News)](https://certi.news/en/article/12541), [2031 CB(Morningstar)](https://www.morningstar.com/news/business-wire/20260811905164/cloudflare-inc-announces-pricing-of-offering-of-2175-billion-of-0-convertible-senior-notes-due-2031)
</details>

<details>
<summary>5. 주가에 영향을 미칠만한 요인</summary>

- 주가: [StockAnalysis 이력](https://stockanalysis.com/stocks/net/history/), [Quiver Quant 이력](https://www.quiverquant.com/stock/NET/historical-prices/), [Stocknear](https://stocknear.com/stocks/NET/history), [Techi](https://www.techi.com/quote/NET/historical/), [Cloudflare IR 시세](https://cloudflare.net/stock-information/Stock-Quote--Chart/default.aspx), [StockInvest](https://stockinvest.us/stock-price/NET), [CNBC](https://www.cnbc.com/quotes/NET), [Google Finance](https://www.google.com/finance/quote/NET:NYSE), [Yahoo Finance](https://finance.yahoo.com/quote/NET/), [Cryptonomist(9/9)](https://en.cryptonomist.ch/2026/09/10/cloudflare-stock-surges-9-25-after-openai-tie-up-but-overbought-signals-flash/), [VolatilityBox(12/3)](https://volatilitybox.com/research/cloudflare-faded-at-its-upper-volatility-box-zone-on-dec-3-2-0r-in-80-minutes/), [Benzinga(12/3)](https://www.benzinga.com/markets/tech/26/12/63829203/why-is-cloudflare-stock-surging-thursday)
- 목표가: [BTIG(Investing.com)](https://www.investing.com/news/analyst-ratings/cloudflare-stock-price-target-raised-to-430-by-btig-on-865b-ai-deals-93CH-5087029), [Baird(Investing.com)](https://www.investing.com/news/analyst-ratings/baird-raises-cloudflare-stock-price-target-to-425-on-86b-ai-deal-93CH-5087281), [RBC(Investing.com)](https://www.investing.com/news/analyst-ratings/cloudflare-stock-price-target-raised-to-371-by-rbc-capital-on-ai-deal-93CH-5087577), [Bernstein(Investing.com)](https://ca.investing.com/news/stock-market-news/cloudflare-stock-price-target-raised-to-363-by-bernstein-on-ai-deal-93CH-5015670), [Guggenheim(Investing.com)](https://www.investing.com/news/analyst-ratings/guggenheim-raises-cloudflare-stock-price-target-to-203-on-ai-deal-93CH-5087100), [Piper Sandler(Investing.com)](https://www.investing.com/news/analyst-ratings/piper-sandler-raises-cloudflare-stock-price-target-to-418-on-mega-ai-deal-93CH-5087556), [Piper Sandler(GuruFocus)](https://www.gurufocus.com/news/9257395/net-price-target-raised-to-418-by-piper-sandler), [Stifel(GuruFocus)](https://www.gurufocus.com/news/9259632/net-maintained-buy-by-stifel-price-target-raised-to-410), [Cantor(DefenseWorld)](https://www.defenseworld.net/2026/12/16/cloudflare-nysenet-stock-price-target-raised-at-cantor-fitzgerald.html), [실적 Q&A(Yahoo)](https://finance.yahoo.com/markets/stocks/articles/cloudflare-earnings-analysis-questions-answered-182556402.html)
- 공매도: [Benzinga 공매도](https://www.benzinga.com/quote/NET/short-interest), [Benzinga 공매도 기사](https://www.benzinga.com/trading-ideas/short-ideas/26/12/64128721/snowflake-short-interest-falls-further-below-september-peak)
</details>

<details>
<summary>6. 추가로 공부해야 할 내용</summary>

- 1차 자료: 10-K(FY2025, 2026-02-26 제출 / FY2026, 2027-02 예정), 3분기 10-Q(지역·채널 매출, RPO, CB 주석, 구조조정 비용), 8-K(2026-12-14, 2026-05-07, 2026-08-10\~13), DEF 14A(2027-04경), Form 4, 실적 콜·주주서한(cloudflare.net), blog.cloudflare.com(장애 포스트모템, Pay Per Crawl), Cloudflare Radar
- 비교 대상: Akamai, Fastly, Zscaler, Palo Alto, CrowdStrike, Datadog, Snowflake, Vercel(비상장), CoreWeave·Oracle OCI·Nebius(AI 컴퓨트 장기계약 구조)
- 업계 리포트: Gartner SSE/SASE Magic Quadrant, Forrester Wave(Edge Development Platforms, WAF), IDC 엣지 컴퓨팅 전망, Cloudflare Radar 연간 리뷰
</details>
