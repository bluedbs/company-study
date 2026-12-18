# Micron Technology (2026.12.18)

## 11월 말 사업·시장 점검 (당시 기록)

![Micron Technology 핵심 지표와 매출 · 억 달러 비교](./assets/Micron-Technology-overview.svg)

11월 30일 MU 종가는 690.46 USD였습니다. 11월 2일 종가 대비 -17.2%입니다. Micron IR이 공지한 FY27 1분기 실적 발표일은 12월 17일입니다. 직전 분기의 높은 매출총이익률이 유지되는지, HBM 출하 증가가 실제 매출로 얼마나 이어지는지 확인할 시점입니다.

[사업 자료](https://investors.micron.com/overview/) · [일별 종가 · Yahoo Finance](https://finance.yahoo.com/quote/MU/history/)

**사업 흐름과 점검할 위험**

~~~mermaid
flowchart LR
    A["HBM 공급능력"] --> B["장기 계약과 출하"] --> C["메모리 매출과 마진"]
    B -.-> R["메모리 가격과 공급 확대"]
~~~

아래 분석의 작성 기준일은 2026.11.23입니다.

---


회사 역사상 최고의 한 해를 막 끝낸 회사의 주가가, 6월 고점 \$1,213에서 다섯 달 만에 \$700대로 내려왔습니다. 같은 기간 Micron의 분기 매출은 1년 전 \$113억에서 \$542억으로 다섯 배 가까이 늘었고, 매출총이익률은 87%입니다.

고객과 2031년까지 장기 공급계약을 맺기 시작한 이 메모리 회사를, 나중에 다시 꺼내 볼 수 있도록 정리해 둡니다.

> 🎯 <b>핵심 한 줄:</b> Micron은 AI 데이터센터용 DRAM·HBM·SSD 수요로 FY26 매출 \$1,332억(전년의 3.5배)을 기록했고, FY27 1분기 매출 \$615억을 안내했습니다. 그런데도 주가는 <b>"메모리 가격 정점" 우려와 AI 하드웨어 매도</b>로 고점 대비 약 -40%입니다. <b>12월 말 FY27 1분기 실적과 장기계약(SCA)의 가격 방어력</b>이 핵심 변수입니다.

> 📐 <b>읽는 순서:</b> 🆕 FY27 1분기 업데이트 → 아래 2026.11.23 원 분석(① 어떤 회사인가 → ② 무엇으로 돈을 버나 → ③ 숫자로 보기 → ④ 누구와 계약했나 → ⑤ 향후 계획 → ⑥ 주가와 밸류에이션 → ⑦ 강세 논리 → ⑧ 약세 논리 → ⑨ 체크포인트 → 나의 대응)

---

## 🆕 FY27 1분기 실적 업데이트 (2026.12.17 미국 발표, 2026.12.18 KST 반영)

### U-1. 핵심 한 줄

> 🎯 <b>핵심 한 줄:</b> 매출은 전분기보다 17.3% 늘어 기존 가이던스 상단을 6억 1,300만 달러 웃돌았습니다. 비GAAP 매출총이익률은 87.0%로 전분기와 같았습니다.

### U-2. 실적 및 가이던스 비교

| 구분 | 매출(십억 USD) | GAAP 매출총이익률 | 비GAAP 매출총이익률 | 희석 EPS: GAAP / 비GAAP(USD) |
| --- | ---: | ---: | ---: | ---: |
| FY26 Q4 실적 | 54.229 | 86.8% | 87.0% | 32.87 / 33.34 |
| FY27 Q1 기존 가이던스 | 61.5 ± 1.5 | 약 85.95% | 약 86.25% | 37.84 ± 1.00 / 38.15 ± 1.00 |
| FY27 Q1 실적 | 63.613 | 86.7% | 87.0% | 41.19 / 39.93 |
| FY27 Q2 가이던스 | 68.0 ± 1.5 | 약 87% | 약 87% | 43.15 ± 1.00 / 43.50 ± 1.00 |

Q1 매출과 희석 EPS는 가이던스 상단을 넘었습니다. 공시 표시값 기준 매출총이익률은 전분기 대비 GAAP 0.1%p 하락, 비GAAP 보합이었고 두 기준 모두 기존 가이던스를 약 0.75%p 웃돌았습니다. FY27 Q1부터 비GAAP에서 지분투자 손익을 제외합니다. 표의 FY26 Q4 비GAAP EPS 33.34달러는 재산정 수치이며, 아래 원 분석의 33.42달러는 당시 발표값입니다.

~~~mermaid
xychart-beta
    title "분기 매출 비교 (십억 USD)"
    x-axis ["Q4 실적", "Q1 전망", "Q1 실적", "Q2 전망"]
    y-axis "십억 USD" 0 --> 75
    bar [54.229, 61.5, 63.613, 68.0]
~~~

전망 막대는 가이던스 중간값입니다. Q1 전망 범위는 600억~630억 달러, Q2 전망 범위는 665억~695억 달러입니다.

### U-3. 부문별 실적

| 부문 | FY26 Q4 매출(백만 USD) | FY27 Q1 매출(백만 USD) | Q1 매출총이익률 |
| --- | ---: | ---: | ---: |
| Cloud Memory | 16,283 | 20,909 | 83% |
| Core Data Center | 18,002 | 20,892 | 90% |
| Mobile and Client | 13,114 | 13,485 | 90% |
| Automotive and Embedded | 6,824 | 8,323 | 85% |

Cloud Memory의 매출 증가액(46억 2,600만 달러)이 네 부문 중 가장 컸습니다. 부문 매출을 HBM 단독 매출로 해석할 수는 없습니다.

### U-4. 다음 분기와 현금흐름

Q2 매출 가이던스 중간값은 Q1 실제 매출보다 약 6.9% 높습니다. Q1 영업현금흐름은 482억 5,000만 달러, 순설비투자는 117억 3,000만 달러, 조정 잉여현금흐름은 365억 2,000만 달러였습니다. 분기 말 현금·시장성 채무증권 투자·제한 현금의 합계는 1,191억 5,000만 달러로, 순현금과는 다른 지표입니다.

### U-5. HBM 공급과 다음 확인 지점

- 회사는 달력연도 2027년 HBM 물량의 판매 계약이 완료됐고 가격과 물량이 확정됐다고 밝혔습니다. HBM4 비트 출하량은 2027년 초 HBM3E를 넘어설 것으로 예상하며, HBM4E는 복수 고객에게 샘플을 제공하기 시작했습니다.
- NVIDIA와 맞춤형 HBM4E(NVHBM)를 개발 중입니다. 협업 발표는 Rubin 공급 점유율을 확인해 주지 않으며, HBM 단독 분기 매출도 이 자료에서 확인되지 않습니다.
- 뉴욕주 Marcy HBM 첨단 패키징에 250억 달러를 투자해 2031년부터 생산을 지원할 계획입니다. 신규 시설이 가동되기 전인 2028년부터 기존 시설 일부 임차로 패키징 역량을 확보할 예정입니다.
- 다음 분기에는 출하량 증가가 매출로 얼마나 이어지는지, 87% 안팎의 마진이 유지되는지 확인합니다. 발표 후 주가 반응과 시장 컨센서스는 이 업데이트의 비교에 포함하지 않았습니다.

📰 참고: [Q1 실적 및 Q2 가이던스(SEC)](https://www.sec.gov/Archives/edgar/data/723125/000072312526000042/a2027q1ex991-pressrelease.htm) · [Q4 실적 및 당시 Q1 가이던스(Micron IR)](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Fiscal-Fourth-Quarter-and-Full-Year-2026-Results/default.aspx) · [실적 콜 발표문](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf) · [Marcy 투자 발표](https://investors.micron.com/news/press-release/2026/Micron-to-Invest-25-Billion-in-Marcy-New-York-for-its-First-U-S--Advanced-Packaging-Site-for-High-Bandwidth-Memory/default.aspx)

---

## 🏭 ① Micron은 어떤 회사인가요?

1978년 미국 아이다호주 보이시의 한 치과 건물 지하에서 시작된 메모리 반도체 회사입니다. 지금은 SK hynix·Samsung과 함께 세계 DRAM 시장을 나눠 가진 "빅 3"이고, 미국에 본사를 둔 유일한 대형 메모리 제조사입니다.

쉽게 말하면, AI 칩이 "두뇌"라면 Micron은 그 두뇌가 쓰는 <b>"단기 기억장치(DRAM·HBM)와 장기 기억장치(NAND·SSD)"</b>를 만듭니다. AI 모델이 커질수록 기억장치가 더 많이 필요하고, 공급은 공장을 짓는 속도만큼만 늘어납니다.

| 시기 | 사건 | 의미 | 출처 성격 |
| --- | --- | --- | --- |
| 1978 | 아이다호주 보이시에서 설립 | DRAM 설계 회사로 출발 | 일반 공개정보 |
| 1984 | 상장 |  | 일반 공개정보 |
| 2013 | 일본 Elpida 인수 | 모바일 DRAM 규모 확보, 빅 3 구도 굳힘 | 일반 공개정보 |
| 2016 | 대만 Inotera 완전 자회사화 | 대만 DRAM 생산거점 | 일반 공개정보 |
| 2017 | 산제이 메헤로트라 CEO 취임 | 현 회장 겸 CEO | 일반 공개정보 |
| 2022-08 | 미 CHIPS법 제정 후 아이다호·뉴욕 \$1,150억+ 공장 계획 발표 | 10년 내 DRAM의 40% 미국 생산 목표 | 2차 |
| 2022-09 | 보이시 최첨단 메모리 팹 착공 |  | 1차(10-K) |
| 2023-05 | 중국 사이버관리국, 주요 인프라에 Micron 제품 사용 제한 | 중국 매출 리스크 | 일반 공개정보 |
| 2023-10 | 보이시 팹(ID1) 건설 시작 |  | 1차(10-K) |
| 2024-12 | CHIPS법 보조금 최대 \$61억(아이다호 1개, 뉴욕 2개 팹) 확정 | 보도는 \$62억 | 1차(10-K), 2차 |
| 2025-06 | 아이다호·뉴욕·버지니아 약 \$2,000억 투자 계획 발표(2번째 보이시 팹 포함) | 미국 투자 확대 | 2차 |
| 2025-12(FY26 1분기) | 매출 \$136억, EPS \$4.78(예상 \$3.82), 2분기 가이던스 \$183억\~191억 | 메모리 슈퍼사이클 본격화 | 2차(Benzinga) |
| 2026-01 | 뉴욕 클레이 첫 팹 착공(\$1,000억 규모) | 2030년 무렵 생산 | 1차(10-K), 2차 |
| 2026-01(CES) | NVIDIA, Vera Rubin 양산 돌입 발표 | HBM4 경쟁 본격화 | 2차 |
| 2026-02-09 | SemiAnalysis 등, Micron HBM4의 Rubin 채택 불투명 보도(점유율 0% 소문) | ⚠️ 소문 수준 | 2차 |
| 2026-02-12 | Micron HBM4 출하 발표(다음 날 Samsung도 출하 발표) |  | 2차(The Register) |
| 2026-03 | GTC 2026에서 Micron HBM4 탑재 Vera Rubin 전시, Korea Economic Daily는 한국 2사 단독 공급설 보도 | 엇갈린 보도 | 2차 |
| 2026-03(FY26 2분기) | 매출 \$239억, EPS \$12.20(예상 \$8.60), 3분기 가이던스 \$328억\~343억 |  | 2차(Benzinga) |
| 2026-05 | 버지니아 매나사스 팹 1-alpha DDR4 생산 시작 | 레거시 제품 공급 | 1차(10-K) |
| 2026-06-05 | 젠슨 황 방한: "3사 모두 자격을 갖추고 생산 중" | HBM4 불확실성 완화 | 2차(Herald) |
| 2026-06(FY26 3분기) | 매출 \$415억, EPS \$25.11(예상 \$20.20), 4분기 가이던스 \$490억\~510억. 발표일 +19.3%(연중 최대 상승) | 데이터센터 매출 \$250억+ | 2차 |
| 2026-06-25 | 사상 최고 종가 \$1,213.56 |  | 2차(Trefis) |
| 2026-07 | 뉴욕 팹 첫 콘크리트 타설, 수직 공사 진입 |  | 1차(10-K) |
| 2026-07-30 | 하루 +18.4% |  | 2차 |
| 2026-09-30 | FY26 4분기 실적: 매출 \$542억(+379%), EPS \$33.42, 연매출 \$1,332억, SCA 26건, FY27 capex 상향 | 시간외 하락(capex 부담) | 1차(10-K, IR), 2차 |
| 2026-10 중순 | 중국 CXMT의 "4F square" DRAM 기술 우려로 주간 약 -15% | 점유율 잠식 우려 | 2차(Motley Fool) |
| 2026-10-16 | 마이클 델 "메모리 부족은 2027년 더 심해진다"(WSJ) | 다음 거래일 +4% | 2차 |
| 2026-10-28 | SK hynix 사상 최대 실적(매출 104.6조 원)에 동반 상승 +5.5% | 종가 \$983.23 | 2차 |
| 2026-11-04 | -7.0%, \$795.23 | 시장 상승 속 메모리주 매도 | 2차 |
| 2026-11-05 | -17.46%, \$656.39 | 중간선거 후 AI 매도, 1년 내 최대 낙폭 | 2차(Trefis) |
| 2026-11-11 | +11.89%, \$811.30 | CoreWeave 실적으로 AI 수요 우려 완화 | 2차 |
| 2026-11-16 | -7.6%, \$719.02 | 회사 뉴스 없음, 반도체 동반 하락 | 2차(Trefis) |
| 2026-11-18 | -1.0%, \$705.27 | NVIDIA 실적 후 반납 | 2차 |
| 2026-11-19 | 장초 약 +6.5% | Lynx Equity "터무니없이 싸다", 목표가 \$1,325 | 2차(Motley Fool) |

> 🤔 <b>연혁 메모:</b> 1978\~2023년 항목 일부는 이번에 원문을 다시 확인하지 못한 일반 공개정보입니다. Micron은 단일 클래스 보통주 구조라 차등의결권 이슈는 없지만, 내부자 매도·주식보상 세부는 이번 조사에서 확인하지 못했습니다(DEF 14A·Form 4 확인 필요).

📰 참고: [FY26 10-K(SEC)](https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000023/mu-20260903.htm) · [주가 이벤트 요약(Benzinga)](https://kr.benzinga.com/quote/MU/charts) · [HBM4 경쟁(Digitimes)](https://apps.digitimes.com/news/a20260107PD236/nvidia-hbm4-micron-2026-rubin.html) · [젠슨 황 발언(Korea Herald)](https://mbiz.heraldcorp.com/article/10787653) · [미국 팹 계획(Tom's Hardware)](https://www.tomshardware.com/pc-components/dram/micron-details-new-u-s-fab-projects-idaho-fab-1-comes-online-in-2h-2027-new-york-fabs-come-later-hbm-assembly-in-the-u-s)

---

## 🛠️ ② 무엇으로 돈을 버나요?

<b>사업부별 실적(FY26 4분기, 2026-06\~09-03, 단위 백만 달러)</b>

| 사업부 | 내용 | 매출 | 전분기 | 전년 동기 | 매출총이익률 | 영업이익률 |
| --- | --- | --- | --- | --- | --- | --- |
| Core Data Center(CDBU) | 데이터센터 DRAM·HBM·SSD | 18,002 | 11,524 | 1,577 | 90%(전분기 87%) | 85% |
| Cloud Memory(CMBU) | 하이퍼스케일러용 메모리 | 16,283 | 13,769 | 4,543 | 83% | - |
| Mobile and Client(MCBU) | 스마트폰·PC | 약 13,120(제 산술) | - | - | 90% | - |
| Automotive and Embedded(AEBU) | 자동차·산업 | 6,824 | 4,634 | 1,434 | 84% | 79% |
| <b>전사</b> |  | <b>54,229</b> | <b>41,456</b> | <b>11,315</b> | <b>GAAP 86.8% / 비GAAP 87.0%</b> | <b>비GAAP 82.3%</b> |

MCBU 매출은 전사에서 나머지 3개 사업부를 뺀 값입니다(제 산술). 데이터센터 고객(CDBU + CMBU) 매출이 전체의 60%를 넘습니다.

> 💡 <b>마진 87%의 뜻:</b> 메모리는 같은 공장에서 만드는 만큼 원가가 크게 변하지 않는데, 판매가격은 수급에 따라 크게 움직입니다. 지금처럼 공급이 부족하면 가격이 오른 만큼 거의 그대로 이익이 됩니다. 반대로 공급이 넘치면 똑같이 빠르게 줄어든다는 것이 메모리 사이클의 역사입니다.

| 경쟁 구도 | 상대 | Micron의 위치 |
| --- | --- | --- |
| HBM(AI 가속기용) | SK hynix(1위), Samsung | HBM 점유율이 1년 전 DRAM 점유율 수준에 도달. HBM4 용량 월 1.5만 장 목표(전체 HBM의 약 30%, 2차). 저전력을 차별점으로 내세움 |
| 범용 DRAM | SK hynix, Samsung, 중국 CXMT | FY26 DRAM 매출 \$1,000억 돌파. CXMT의 4F square 기술은 잠재 위협 |
| NAND·SSD | Samsung, SK hynix(Solidigm), Kioxia, WDC/SanDisk | 데이터센터 SSD 분기 매출 \$50억+(FY26 3분기) |
| 지역 | 한국·대만·중국 생산 중심 | 유일한 미국 본사 대형 메모리 업체, CHIPS법 수혜 |

📰 참고: [FY26 4분기 보도자료(Finviz)](https://finviz.com/news/397277/micron-technology-inc-reports-record-fiscal-fourth-quarter-and-full-year-2026-results) · [사업부 실적(Earnings Whispers)](https://www.earningswhispers.com/epsdetails/MU) · [마진·사업부 요약(Unite.AI)](https://www.unite.ai/?p=477116) · [콜 하이라이트(AlphaSense)](https://www.alpha-sense.com/earnings/mu/) · [CXMT 우려(Motley Fool)](https://www.fool.com/investing/2026/10/19/why-micron-stock-bounced-on-monday/?.tsrc=rss)

---

## 📊 ③ 숫자로 보는 Micron

| 지표 | FY25 4분기 | FY26 3분기 | FY26 4분기(\~2026-09-03) |
| --- | --- | --- | --- |
| 매출 | \$113.2억 | \$414.6억 | \$542.3억(+379%, 컨센서스 약 \$508억\~511억) |
| 비GAAP 매출총이익률 | - | 84.9% | 87.0% |
| 비GAAP 영업이익 | - | - | \$446.4억(마진 82.3%) |
| GAAP 순이익 | - | - | \$377.0억(EPS \$32.87) |
| 비GAAP EPS | \$3.03 | \$25.11 | \$33.42(예상 약 \$31.6) |
| 영업현금흐름 | \$57.3억 | \$253.9억 | \$439.7억 |
| 조정 FCF | - | - | \$332.0억 |
| capex | - | - | \$107.7억 |

<b>FY26 연간(2025-09\~2026-09):</b> 매출 \$1,331.9억(FY25 \$373.8억, 3.5배), 데이터센터 매출 4배, DRAM 매출 \$1,000억 돌파, 조정 순이익 \$867.6억, 조정 EPS \$75.52.

<b>재무상태(FY26 말):</b> 현금·투자자산·제한현금 \$734.8억, 부채 약 \$52억, 순현금 \$683.0억, SCA 관련 고객 현금 예치금 \$127억.

> ❗ <b>이익의 크기:</b> 한 분기 영업현금흐름(\$440억)이 1년 전 연매출(\$374억)보다 큽니다. 순현금도 약 \$683억으로 Apple이나 NVIDIA 현금의 약 두 배라는 보도가 있습니다(2차). 메모리 업종 역사상 전례가 없는 수준입니다.

📰 참고: [Q4 실적(Benzinga)](https://www.benzinga.com/node/62093596) · [Q4 실적(IBTimes)](https://www.ibtimes.com/microns-earnings-beat-estimates-again-ai-demand-remains-high-its-stock-plunging-anyway-3808101) · [마진·순현금(Zacks)](https://www.zacks.com/stock/news/2998700/%7Bhttps:/www.zackstrade.com/2019-1-dollar%7D) · [Prepared Remarks(Micron IR)](https://s25.q4cdn.com/621799436/files/doc_financials/2026/q4/Q4-FY26-Prepared-Remarks.pdf) · [사업부(Herald)](https://biz.heraldcorp.com/article/10889696)

---

## 🤝 ④ 누구와 계약했나요?

| 상대방 | 내용 | 규모/조건 | 상태 |
| --- | --- | --- | --- |
| 전략적 고객 계약(SCA) 26건 | 장기 공급계약, 고객 비공개 | 2030년까지 매출의 35%+ 추정, 고객 재무약정 \$320억(대부분 현금), 계약 기간 2031년까지. 약 3/4은 가격 하한·상한 밴드, 약 1/4은 주기적 가격 협상 | Q2 16건 → Q4 26건. FY30 매출의 약 50% 목표 |
| SCA 장기 주문 |  | 약 \$1,500억(CEO 언급, 2차 보도) | 확보 |
| NVIDIA | HBM3E 12단(Blackwell), HBM4(Vera Rubin) 공급 | 미공시 | 젠슨 황 "3사 모두 자격·생산 중"(2026-06). Korea Economic Daily는 한국 2사 단독설 보도(2026-03, ⚠️ 상충) |
| HBM 고객 | 3개 주요 고객으로 확대 | 미공시 | FY26 1분기 발표 |
| 미국 상무부(CHIPS법) | 보조금 | 최대 \$61억(아이다호 1개 + 뉴욕 2개 팹), 보도는 \$62억 | 확정(2024-12). 상무부는 CHIPS 계약 "재협상" 언급(2차) |
| GlobalWafers | 미국 유일 300mm 웨이퍼 공장 지분 | 약 \$5억 | 투자(2차) |
| 고객 예치금 | SCA 관련 현금 예치 | \$127억 | FY26 말 |

> ⚠️ <b>SCA가 바꾼 것:</b> 과거 메모리는 분기마다 가격을 다시 정하는 사업이라 사이클이 꺾이면 바로 이익이 급감했습니다. SCA는 가격 하한을 두고 고객이 현금을 미리 맡기는 구조라 하락 국면의 충격을 줄여 줍니다. 다만 1/4은 여전히 가격 협상 대상이고, 계약 상대와 세부 조건은 공개되지 않았습니다.

📰 참고: [SCA 26건(Zacks)](https://www.zacks.com/stock/news/2998700/%7Bhttps:/www.zackstrade.com/2019-1-dollar%7D) · [SCA 비중 확대(Herald)](https://biz.heraldcorp.com/article/10890119) · [가격 밴드(AlphaSense)](https://www.alpha-sense.com/earnings/mu/) · [장기 주문 \$1,500억(iTiger)](https://www.itiger.com/news/1195535404) · [HBM4 단독설(Motley Fool)](https://www.fool.com/investing/2026/03/09/micron-investors-just-got-terrible-news-from-nvidi/) · [GlobalWafers 지분(Tom's Hardware)](https://www.tomshardware.com/tech-industry/semiconductors/micron-takes-a-500-million-position-in-americas-only-300mm-wafer-plant)

---

## 🗺️ ⑤ 앞으로 무엇을 하려고 하나요?

| 항목 | 계획/현황 |
| --- | --- |
| FY27 1분기 가이던스 | 매출 \$615억 ±15억(컨센서스 약 \$568억), 비GAAP 매출총이익률 약 86.25%, 비GAAP EPS 약 \$38.15(범위 \$37.15\~39.15), 영업비용 약 \$20.6억 |
| 마진 경로 | CFO: 1분기가 FY27 매출총이익률의 저점, 이후 점진 회복 |
| FY27 출하 | 75% 이상 이미 확정, 고객과의 배분 협의는 2028년으로 이동 |
| 수급 전망 | CEO: 2027·2028년 수급이 2026년보다 더 빡빡, HBM은 2028년까지 범용 DRAM보다 빠르게 성장 |
| FY27 capex | 상반기 약 \$250억, 하반기는 더 많음. 증가분 대부분은 장비가 아닌 클린룸 건설 |
| 주주환원 | 앞으로 초과현금의 100% 환원 약속 |
| 연구 | Micron Research Labs(휴스턴), 10년간 약 \$100억 |

<b>공장 일정</b>

| 공장 | 단계 | 첫 생산 |
| --- | --- | --- |
| 아이다호 ID1 | 2022-09 착공, 2023-10 건설 시작 | 2027년 중반 첫 DRAM 웨이퍼 |
| 아이다호 ID2 | 2026년 건설 시작 | 2028년 말 |
| 뉴욕 클레이 1팹 | 2026-01 착공, 2026-07 기초 콘크리트 | 2030년 무렵 |
| 버지니아 매나사스 | 2026-05 1-alpha DDR4 생산 시작 | 가동 중 |

> 🤔 FY27 1분기 가이던스 EPS \$38.15를 단순 4배 하면 약 \$153입니다(제 산술). 애널리스트 FY27 EPS 추정은 약 \$176.50(2차)입니다. 회사가 "수급이 더 빡빡해진다"고 말하는 동안 시장은 "그래서 지금이 정점"이라고 읽는, 메모리 업종 특유의 엇갈림이 있습니다.

📰 참고: [FY27 1분기 가이던스(Finviz)](https://finviz.com/news/397483/micron-forecasts-first-quarter-revenue-above-expectations-on-ai-demand) · [capex 상향 반응(Stocktwits)](https://stocktwits.com/news-articles/markets/equity/mu-stock-drops-after-hours-micron-s-heightened-capex-forecast-overpowers-q4-beat-expectation-beating-q1-guidance/cZMFVZfRBLS) · [마진 저점·환원(iTiger)](https://www.itiger.com/hans/news/1195535404) · [FY26 10-K 공장 일정(SEC)](https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000023/mu-20260903.htm) · [Research Labs(Manufacturing Dive)](https://www.manufacturingdive.com/news/micron-announces-10b-houston-based-micron-research-labs/828429/)

---

## 📉 ⑥ 주가와 밸류에이션

| 날짜 | 종가/변동 | 원인 |
| --- | --- | --- |
| 2025-11-20 | \$201.37(12개월 최저 종가) |  |
| 2026-06-25 | \$1,213.56(사상 최고 종가) | 3분기 실적 랠리 |
| 52주 장중 고점 | 약 \$1,254.61\~1,255.00 | 출처별 상이 |
| 2026-07-30 | +18.4% |  |
| 2026-10-13 | \$953.03 |  |
| 2026-10 중순 | 주간 약 -15% | CXMT 4F square 우려 |
| 2026-10-28 | \$983.23(+5.5%) | SK hynix 실적 |
| 2026-11-03 | \$855.10 | 메모리주 매도 주도 |
| 2026-11-04 | \$795.23(-7.0%) |  |
| 2026-11-05 | \$656.39(-17.46%) | 중간선거 후 AI 매도, 1개월 -39.7% |
| 2026-11-10 | \$725.11 |  |
| 2026-11-11 | \$811.30(+11.89%) | CoreWeave 실적 |
| 2026-11-13 | \$778.31 | 반도체 ETF 동반 -5% |
| 2026-11-16 | \$719.02(-7.6%) | 회사 뉴스 없음 |
| 2026-11-18 | \$705.27(-1.0%) | NVIDIA 실적 후 반납 |
| 2026-11-19 | 장초 약 +6.5%(약 \$750) | Lynx Equity 목표가 \$1,325 |

| 지표 | 값 |
| --- | --- |
| 52주 범위 | \$192.59\~\$1,255.00(Gotrade 기준) |
| 연초 대비 | 약 +150%(11/17 Trefis) |
| 후행 PER | 10배 미만(Motley Fool, 2차) |
| FY27 추정 EPS 기준 PER | 약 4.0배(\$705.27 / \$176.50, 제 산술) |
| 주가매출비율 | 약 6.1배(Trefis) |

> 💡 <b>싼가, 비싼가?</b> 추정 EPS 기준 PER 4배는 보통 "이익이 곧 줄어들 회사"에 붙는 배수입니다. 시장은 메모리 사이클이 꺾일 것으로 보고, 회사는 2028년까지 빡빡하다고 봅니다. 누가 맞는지는 가격(ASP)과 SCA 하한이 실제로 지켜지는지에서 드러날 것입니다.

<b>핵심 동인(중요도 순)</b>

1. DRAM·HBM 가격과 SCA 가격 하한의 실효성.
2. AI capex 사이클(하이퍼스케일러·네오클라우드 투자).
3. HBM4 점유율(NVIDIA Rubin 채택 비중).
4. 공급 증가 속도(자사·경쟁사 증설, CXMT).
5. capex와 주주환원(초과현금 100% 환원).
6. 메모리 수요 효율화 기술(적은 메모리로 도는 모델) 우려.

📰 참고: [11/5 급락(Trefis)](https://www.trefis.com/stock/mu/articles/623345/what-sent-micron-stock-lower/2026-11-06) · [11/16 하락(Trefis)](https://www.trefis.com/stock/mu/articles/625793/why-did-micron-stock-fall-nearly-8/2026-11-17) · [11/11 반등(Webull/24/7)](https://www.webull.com/news/15911150122550272) · [11/18 종가(Gotrade)](https://www.heygotrade.com/en/news/micron-mu-stock-news-november-19-2026/) · [Lynx 목표가(Motley Fool)](https://fool.com/investing/2026/11/19/why-micron-stock-finally-popped-today) · [밸류에이션(Motley Fool)](https://fool.com/investing/2026/11/18/is-micron-undervalued)

---

## 🟢 ⑦ 강세 논리(Bull case)

- <b>역대급 실적과 가이던스.</b> 4분기 연속 가이던스 상단 초과, FY27 1분기도 컨센서스 상회 가이던스.
- <b>SCA로 바뀐 사업 구조.</b> 26건, 2031년까지, 가격 하한·상한 밴드와 현금 예치.
- <b>수급.</b> FY27 출하 75%+ 확정, 회사는 2027\~2028년이 더 빡빡하다고 전망.
- <b>순현금 \$683억과 환원.</b> 초과현금 100% 환원 약속.
- <b>밸류에이션.</b> 추정 EPS 기준 PER 약 4배(제 산술).
- <b>미국 생산.</b> CHIPS법 보조금, 유일한 미국 본사 대형 메모리 업체.

## 🔴 ⑧ 약세 논리(Bear case)

- <b>사이클의 역사.</b> 메모리는 증설이 쌓이면 가격이 급락해 온 업종입니다.
- <b>capex 확대.</b> FY27 capex 상향 발표 당일 주가가 하락했습니다.
- <b>HBM4 점유율 불확실성.</b> Rubin 공급 비중을 둘러싼 보도가 엇갈립니다.
- <b>중국 경쟁.</b> CXMT의 4F square 기술.
- <b>높은 변동성.</b> 1년 사이 하루 ±7% 이상 하락이 12번.
- <b>수요 효율화.</b> 적은 메모리로 도는 AI 모델이 나오면 수요 전망이 낮아질 수 있습니다.

> ⚠️ 메모리 가격 상승은 Micron에는 이익, Dell 같은 서버 업체에는 원가입니다. AI 비중이 높은 포트폴리오에서 Micron은 AI capex 사이클에 가장 직접적으로 레버리지가 걸린 종목 중 하나입니다.

📰 참고: [capex 반응(Stocktwits)](https://stocktwits.com/news-articles/markets/equity/mu-stock-drops-after-hours-micron-s-heightened-capex-forecast-overpowers-q4-beat-expectation-beating-q1-guidance/cZMFVZfRBLS) · [HBM4 소문(Wccftech)](https://wccftech.com/the-memory-industry-is-at-a-turning-point-with-hbm4/) · [20% 하락(24/7 Wall St.)](https://247wallst.com/investing/2026/11/13/micron-is-down-20-in-a-month-what-will-it-take-to-get-mu-stock-back-to-1000/) · [메모리 붕괴 차트(InvestingLive)](https://investinglive.com/stocks/memory-names-getting-smoked-micron-breaks-the-july-low-in-12-drop/)

---

## 🔭 ⑨ 앞으로 지켜볼 것들

| 시점 | 이벤트 | 체크 포인트 |
| --- | --- | --- |
| 2026-11-24 | Dell 실적 | 메모리 원가·AI 서버 수요 |
| 2026-12-17 미국 | FY27 1분기 실적 발표 완료 | 매출·마진 및 FY27 Q2 전망은 상단 업데이트 참고 |
| 2027 | 경쟁사(SK hynix·Samsung) 실적·증설 | 공급 증가 속도 |
| 2027년 중반 | 아이다호 ID1 첫 DRAM 웨이퍼 | 공급 증가 시작 |
| 2028년 말 | 아이다호 ID2 첫 웨이퍼 |  |
| 2030년 무렵 | 뉴욕 1팹 생산 |  |

<b>분기마다 볼 숫자:</b> 사업부별 매출·마진, 비GAAP 매출총이익률, DRAM·NAND 가격(ASP)과 비트 출하, HBM 매출·점유율, SCA 건수·약정액·예치금, capex, FCF·환원액, 재고 일수.

> 💡 <b>용어 한 줄 정리</b>
>
> - <b>DRAM / NAND:</b> 단기 기억(속도) / 장기 저장(용량) 메모리
> - <b>HBM:</b> DRAM을 수직으로 쌓은 고대역폭 메모리, AI 가속기 핵심 부품
> - <b>SCA:</b> 전략적 고객 계약. 가격 밴드·현금 예치가 있는 장기 공급계약
> - <b>ASP / 비트 출하:</b> 평균 판매가격 / 출하 용량
> - <b>4F square:</b> 셀 면적을 줄여 DRAM 밀도를 높이는 기술
> - <b>CHIPS법:</b> 미국 반도체 생산 보조금법

---

## 💭 나의 시선

Micron을 공부하면서 든 생각은, 이 회사가 지금 겪는 것이 "실적 문제"가 아니라 <b>"믿음의 문제"</b>라는 점입니다. 숫자는 역대 최고이고 가이던스도 더 높습니다. 그런데 시장은 메모리 업종이 늘 그래 왔듯 곧 꺾일 것이라고 봅니다.

이번 사이클이 다르다는 근거는 SCA입니다. 가격 하한과 현금 예치가 있는 장기 계약이 실제 하락 국면에서 작동하는지가, 이 회사가 "경기 순환주"에서 "인프라주"로 다시 평가받을 수 있을지를 가를 것입니다.

## 🧭 대응 프레임(개인 메모)

보유 현황: 주식일지 시트 ID를 확보하지 못해 <b>수량·평단 미확인</b>입니다(관심 종목으로 꾸준히 추적해 온 종목).

<b>관찰 포인트</b>

1. FY27 1분기 매출 \$615억·매출총이익률 약 86% 달성 여부
2. DRAM 가격 방향과 SCA 가격 하한 관련 언급
3. HBM4 점유율과 NVIDIA Rubin 공급 비중
4. FY27 capex 총액과 FCF, 환원 실행
5. 경쟁사 증설과 CXMT 동향
6. Dell 등 고객사의 메모리 원가 전가와 수요 반응

- <b>신규 진입·추가매수 조건(예시):</b> 1분기 실적에서 가이던스 달성과 2분기 가이던스 상향이 확인되고, 실적 후 저점을 다시 깨지 않을 때 분할 접근.
- <b>축소 조건(예시):</b> 매출총이익률이 가이던스를 크게 밑돌거나, DRAM 가격 하락 전환 언급, SCA 재협상·해지 공시.

> ⚠️ MU·IREN·Dell·SOXL·TQQQ는 모두 같은 AI capex 사이클에 묶여 있습니다. 한 종목의 이정표가 아니라 포트폴리오 전체의 AI 노출 비중을 먼저 정해 두는 것이 좋습니다.

---

## ✍️ 정리하며

1. Micron은 <b>AI 데이터센터용 메모리로 역대 최고 실적</b>을 내고 있고, SCA로 사업 구조를 바꾸는 중입니다.
2. 그럼에도 <b>메모리 사이클 정점 우려와 AI 하드웨어 매도</b>로 주가는 고점 대비 약 -40%입니다.
3. <b>FY27 1분기 실적과 SCA 가격 하한의 실효성</b>이 다음 재평가의 열쇠입니다.

> 메모리는 늘 꺾였습니다. 이번에는 계약서가 그 법칙을 바꿀 수 있을지 지켜볼 차례입니다.

> ⚠️ 상단 FY27 1분기 업데이트를 제외한 원 분석은 2026-11-23 KST까지 공개된 Micron 공시·IR 자료와 언론 보도를 바탕으로 했습니다(Research가 아닌 일반 웹 검색으로 작성). 주가·컨센서스·HBM4 점유율·SCA 장기 주문 \$1,500억·Apple/NVIDIA 현금 비교는 2차 보도이고, HBM4 단독 공급설과 점유율 0% 소문은 상충하는 미확인 보도입니다. 1978\~2023년 연혁 일부는 일반 공개정보이며, PER 등 배수는 개인 산술입니다. 내부자 거래·주식보상은 확인하지 못했고, 보유 수량·평단도 확인하지 않았습니다. <b>투자 권유가 아니며, 투자 판단의 책임은 본인에게 있습니다.</b>

#Micron #MU #마이크론 #HBM #DRAM #메모리반도체 #AI인프라 #미국주식 #기업분석

---

## 📎 출처 링크 모음

<details>
<summary>🆕 FY27 1분기 실적 업데이트</summary>

[Q1 실적 및 Q2 가이던스(SEC)](https://www.sec.gov/Archives/edgar/data/723125/000072312526000042/a2027q1ex991-pressrelease.htm) · [Q4 실적 및 당시 Q1 가이던스(Micron IR)](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Fiscal-Fourth-Quarter-and-Full-Year-2026-Results/default.aspx) · [실적 콜 발표문](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf) · [Marcy 투자 발표](https://investors.micron.com/news/press-release/2026/Micron-to-Invest-25-Billion-in-Marcy-New-York-for-its-First-U-S--Advanced-Packaging-Site-for-High-Bandwidth-Memory/default.aspx)

</details>

<details>
<summary>1. 기업 연혁</summary>

- [FY26 10-K(SEC)](https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000023/mu-20260903.htm), [FY26 2분기 10-Q(SEC)](https://www.sec.gov/Archives/edgar/data/723125/000072312526000006/mu-20260226.htm), [FY26 3분기 10-Q(SEC)](https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000015/mu-20260528.htm)
- [Benzinga 주가 이벤트](https://kr.benzinga.com/quote/MU/charts), [Benzinga 차트](https://www.benzinga.com/quote/MU/charts)
- HBM4: [Digitimes](https://apps.digitimes.com/news/a20260107PD236/nvidia-hbm4-micron-2026-rubin.html), [The Register](https://www.theregister.com/2026/02/13/samsung_and_micron_start_shipping/), [Korea Herald](https://mbiz.heraldcorp.com/article/10787653)
- 미국 공장: [Tom's Hardware(신규 팹)](https://www.tomshardware.com/pc-components/dram/micron-details-new-u-s-fab-projects-idaho-fab-1-comes-online-in-2h-2027-new-york-fabs-come-later-hbm-assembly-in-the-u-s), [Tom's Hardware(뉴욕 일정)](https://www.tomshardware.com/pc-components/dram/microns-new-york-chipmaking-fabs-by-five-years-but-accelerates-second-fab-in-idaho-and-reallocates-chips-act-funding), [Manufacturing Dive(투자)](https://www.manufacturingdive.com/news/micron-technology-semiconductor-investment-idaho-new-york-virginia-chips-funding/750555/?.tsrc=rss)

</details>

<details>
<summary>2. 주력 산업</summary>

- [FY26 4분기 보도자료(Finviz)](https://finviz.com/news/397277/micron-technology-inc-reports-record-fiscal-fourth-quarter-and-full-year-2026-results), [Earnings Whispers](https://www.earningswhispers.com/epsdetails/MU), [Unite.AI](https://www.unite.ai/?p=477116), [AlphaSense](https://www.alpha-sense.com/earnings/mu/), [HW Busters](https://hwbusters.com/?p=117879)
- 경쟁: [Motley Fool(CXMT)](https://www.fool.com/investing/2026/10/19/why-micron-stock-bounced-on-monday/?.tsrc=rss), [Motley Fool(SK hynix)](https://www.fool.com/investing/2026/10/28/why-micron-technology-stock-rallied-today/)

</details>

<details>
<summary>3. 향후 계획</summary>

- [Prepared Remarks(Micron IR)](https://s25.q4cdn.com/621799436/files/doc_financials/2026/q4/Q4-FY26-Prepared-Remarks.pdf), [Finviz(1분기 가이던스)](https://finviz.com/news/397483/micron-forecasts-first-quarter-revenue-above-expectations-on-ai-demand), [Stocktwits(capex)](https://stocktwits.com/news-articles/markets/equity/mu-stock-drops-after-hours-micron-s-heightened-capex-forecast-overpowers-q4-beat-expectation-beating-q1-guidance/cZMFVZfRBLS), [iTiger(콜)](https://www.itiger.com/hans/news/1195535404), [NewKerala](https://www.newkerala.com/news/a/micron-projects-usd-615-bn-q1fy27-revenue-as-780.htm)
- [Manufacturing Dive(Research Labs)](https://www.manufacturingdive.com/news/micron-announces-10b-houston-based-micron-research-labs/828429/)

</details>

<details>
<summary>4. 다른 기업과의 계약 관계</summary>

- SCA: [Zacks](https://www.zacks.com/stock/news/2998700/%7Bhttps:/www.zackstrade.com/2019-1-dollar%7D), [Herald](https://biz.heraldcorp.com/article/10890119), [iTiger](https://www.itiger.com/news/1195535404)
- NVIDIA·HBM: [Motley Fool(단독설)](https://www.fool.com/investing/2026/03/09/micron-investors-just-got-terrible-news-from-nvidi/), [Yahoo Finance](https://finance.yahoo.com/news/micron-investors-just-got-terrible-171105697.html), [Wccftech](https://wccftech.com/the-memory-industry-is-at-a-turning-point-with-hbm4/)
- [Tom's Hardware(GlobalWafers)](https://www.tomshardware.com/tech-industry/semiconductors/micron-takes-a-500-million-position-in-americas-only-300mm-wafer-plant)

</details>

<details>
<summary>5. 주가에 영향을 미칠만한 요인</summary>

- [Trefis(11/5)](https://www.trefis.com/stock/mu/articles/623345/what-sent-micron-stock-lower/2026-11-06), [Trefis(11/16)](https://www.trefis.com/stock/mu/articles/625793/why-did-micron-stock-fall-nearly-8/2026-11-17), [Webull/24/7(11/11)](https://www.webull.com/news/15911150122550272), [Gotrade(11/18)](https://www.heygotrade.com/en/news/micron-mu-stock-news-november-19-2026/), [AskTraders(11/4)](https://www.asktraders.com/analysis/micron-sinks-7-while-market-rallies/)
- [24/7 Wall St.(20% 하락)](https://247wallst.com/investing/2026/11/13/micron-is-down-20-in-a-month-what-will-it-take-to-get-mu-stock-back-to-1000/), [Motley Fool(저평가)](https://fool.com/investing/2026/11/18/is-micron-undervalued), [Motley Fool(Lynx)](https://fool.com/investing/2026/11/19/why-micron-stock-finally-popped-today), [InvestingLive](https://investinglive.com/stocks/memory-names-getting-smoked-micron-breaks-the-july-low-in-12-drop/)

</details>

<details>
<summary>6. 추가로 공부해야 할 내용</summary>

- 1차 자료: [FY26 10-K](https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000023/mu-20260903.htm), [Prepared Remarks](https://s25.q4cdn.com/621799436/files/doc_financials/2026/q4/Q4-FY26-Prepared-Remarks.pdf), DEF 14A·Form 4(직접 확인 필요)
- HBM 경쟁 심층: [Digitimes](https://apps.digitimes.com/news/a20260107PD236.html), [Wccftech](https://wccftech.com/the-memory-industry-is-at-a-turning-point-with-hbm4/)

</details>
