# Anthropic (2026.12.01)

## 11월 말 사업·시장 점검

![Anthropic 핵심 지표와 매출 · 억 달러 비교](./assets/Anthropic-overview.svg)

11월 30일 ANT 종가는 106.45 USD였습니다. 11월 19일 종가 대비 +9.6%입니다. 11월 30일 경영진은 새 첨단 모델을 후속 모델 개발에 투입하기 전 14일을 기다리는 방침을 설명했습니다. 다음 출시 일정을 평가할 때 이 대기 기간과 학습 비용을 함께 봐야 합니다.

[사업 자료](https://www.reuters.com/business/anthropic-adopt-waiting-period-before-using-frontier-ai-improve-future-ai-models-2026-11-30/) · [일별 종가 · Yahoo Finance](https://finance.yahoo.com/quote/ANT/history/)

**사업 흐름과 점검할 위험**

~~~mermaid
flowchart LR
    A["모델 훈련"] --> B["Claude API와 구독"] --> C["컴퓨트 비용 차감 후 이익"]
    B -.-> R["컴퓨트 약정과 현금 지출"]
~~~

아래 분석의 작성 기준일은 2026.11.28입니다.

---


2026년 11월 19일 Anthropic은 공모가 \$83에 \$813억을 조달하며 역사상 최대 IPO로 나스닥에 상장했고, 첫 거래는 \$111.50(+34%)에 체결됐습니다. 그런데 같은 날 종가는 \$97.17로 시초가보다 13% 낮았고, 3분기 매출 \$170억(전년 대비 +1,127%)을 낸 직후 분기에는 영업손실 \$5.67억으로 돌아섰습니다. Claude를 만드는 이 회사를, 나중에 다시 꺼내 볼 수 있도록 정리해 둡니다.

> 🎯 <b>핵심 한 줄:</b> Anthropic은 9개월 매출 \$332억, 연환산 매출 약 \$810억(회사 제시)으로 가장 빠르게 큰 AI 모델 회사이지만, <b>약 \$8,954억의 컴퓨트·인프라 약정, 분기마다 흔들리는 영업이익, 다섯 종류 주식으로 짜인 창업자·신탁 지배구조</b>가 함께 붙어 있습니다. <b>첫 분기 실적(4분기)에서 매출 성장 속도와 컴퓨트 비용의 균형, 그리고 단계적 보호예수 해제</b>가 다음 방향을 정할 변수입니다.

> 📐 <b>읽는 순서:</b> ① 어떤 회사인가 → ② 무엇으로 돈을 버나 → ③ 숫자로 보기 → ④ 누구와 계약했나 → ⑤ 향후 계획 → ⑥ 주가와 밸류에이션 → ⑦ 강세 논리 → ⑧ 약세 논리 → ⑨ 체크포인트 → 나의 대응

---

## 🏭 ① Anthropic은 어떤 회사인가요?

2021년 OpenAI 출신 7명(다리오·다니엘라 아모데이 남매 등)이 세운 AI 연구·제품 회사입니다. 2023년 1분기 Claude를 상업 출시했고, 기업용 API와 코딩 에이전트(Claude Code)로 빠르게 컸습니다. 델라웨어 공익법인(PBC)이라 주주 이익과 함께 "인류의 장기적 이익을 위한 책임 있는 AI 개발"이라는 공익 목적을 함께 고려해야 합니다.

쉽게 말하면, Anthropic은 <b>"거대한 발전소(컴퓨트)를 빌려 와서 그 전기로 '생각하는 일'을 팔아 쓰는 회사"</b>입니다. 기업은 토큰(처리한 글자 양)만큼, 또는 좌석 구독료와 사용량을 섞어 돈을 내고, 회사는 그 일을 하기 위해 Google·Amazon·Nvidia 계열의 칩을 대규모로 미리 예약해 둡니다. 매출과 약정이 동시에 폭발적으로 커지는 구조입니다.

| 시기 | 사건 | 의미 | 출처 성격 |
| --- | --- | --- | --- |
| 2021 | OpenAI 출신 7명이 Anthropic 설립, 공익법인 구조 | 안전 중심 AI 연구로 출발 | 2차 |
| 2023 1분기 | Claude 상업 출시 | 매출 \$0에서 출발 | 1차(S-1 문구) |
| 2023 | Long-Term Benefit Trust(LTBT) 설립 | 이사회 다수 선임권을 가진 신탁 | 2차 |
| 2023 | Amazon 첫 투자(이후 여러 차례 합계 약 \$80억, 상당 부분 전환사채) | 최대 전략 투자자 | 2차 |
| 2023-05 | Claude 컨텍스트 100,000 토큰으로 확대 | 기업 시장 진입의 쐐기 | 2차(Sacra) |
| 2025-04 | Claude Code 연환산 매출 약 \$1,800만 → 8월 약 \$4억 | 코딩 에이전트 급성장 | 2차(Sacra) |
| 2025-11 | Nvidia 파트너십, 최대 \$100억 투자 | GPU 공급사가 주주로 | 2차 |
| 2025-12 | 기업가치 약 \$1,830억(Fortune 커버 기사 시점) | | 2차 |
| 2026 초 | Series G \$300억(기업가치 \$3,800억) | | 2차 |
| 2026-04 | AWS에 2036년까지 최소 \$1,100억 지출 약정, Google·Broadcom 멀티GW TPU 계약 | 컴퓨트 대형 약정 | 2차(S-1 인용) |
| 2026-05 | 연환산 매출 \$470억 돌파(Claude Code 약 \$80억) | | 회사 발표, 2차 |
| 2026-05-06 | SpaceX Colossus 1 컴퓨트 전부 사용 계약 | 외부 GPU 클러스터 임차 | 2차 |
| 2026-05 말 | Series H \$650억(post-money \$9,650억) | 상장 전 마지막 사모 | 회사 발표, 2차 |
| 2026-06-01 | 비공개 S-1 제출 | IPO 절차 시작 | 회사 발표 |
| 2026-08-18 | 창업자 초다수 의결권 준비 보도(The Information) | | 2차 |
| 2026-09-17 | Class T 1,000:1 역분할(신탁 보유 1주) | 지배구조 정비 | 1차(S-1, Fortune 인용) |
| 2026-09-28 | Founder LLC 구조 보도(Reuters) | 창업자 50.1% 의결권 | 2차 |
| 2026-10-26 | 공개 S-1 제출, 티커 ANT | 상반기 매출 \$163억 공개 | 1차 |
| 2026-11-02 | S-1/A 1차: 3분기 매출 \$169.6억, 영업손실 \$5.67억, 약정 약 \$8,954억 | 분기 영업손실 전환 | 1차 |
| 2026-11-10 | 로드쇼 시작, 공모가 범위 \$70\~78, 8.25억 주 | | 1차, 2차 |
| 2026-11-12 | 수요가 공모 물량의 약 6배라는 보도(Bloomberg) | | 2차 |
| 2026-11-17 | S-1/A 3차: Google·Nvidia 등 7개사 \$260억 동시 사모 배정 공개 | 공급사들이 주주로 | 1차, 2차 |
| 2026-11-18 | 공모가 \$83 확정(범위 상단 초과), 9.8억 주, \$813억 조달 | 역사상 최대 IPO | 회사 발표 |
| 2026-11-19 | 나스닥 상장. 시초가 \$111.50, 장중 고가 \$115.10, 종가 \$97.17(+17.1%), 거래량 8.46억 주+ | 같은 날 Nvidia·AMD·Micron 하락 | 2차(CNBC 등) |
| 2026-11-20(예정) | 공모 결제 완료 | | 회사 발표 |

| 위기·논쟁 | 내용 | 상태 |
| --- | --- | --- |
| 분기 영업손실 전환 | 2분기 영업이익 \$9.74억 → 3분기 영업손실 \$5.67억. 단기 컴퓨트 \$50억과 직원 기부 매칭(비현금 약 \$20억) 비용 | 회사는 단기 약정 비용이 주된 원인이라고 설명(1차) |
| 대규모 순손실 | 3분기 순손실 \$232.9억 중 \$219억이 전환사채 등 공정가치 평가손실(비현금) | 기업가치 상승에 따른 회계 손실(1차) |
| 지배구조 비판 | 창업자 50.1% 의결권 + 신탁 이사회 다수 선임으로 일반 주주 영향력 제한, S-1도 주주 이익과 충돌 가능성을 위험으로 명시 | 상장 전부터 논쟁(2차) |
| 인력 이탈 | 10월 말 Claude Code 핵심 엔지니어 2명 같은 날 퇴사 보도 | ⚠️ 2차 보도 |
| AI 반대 시위 | 상장일 나스닥 앞에서 "AI 동결" 시위 | 사회적 리스크(2차) |

| 지배구조 항목 | 내용 |
| --- | --- |
| 경영진 | CEO 다리오 아모데이, 사장 겸 이사회 의장 다니엘라 아모데이, CFO 크리슈나 라오 |
| Class A | 상장 주식, 1주 1표 |
| Class E | 직원 보유, 경제권 없음, 특정 사안에만 1주 1표 |
| Class F | 1주, 7명 공동창업자의 Founder LLC 보유, 일반 주주 투표의 50.1% 의결권 |
| Class N | 전략 투자자(Amazon 등), 경제권 있음, 의결권 없음 |
| Class T | 1주, LTBT 보유, 이사 5명 중 3명 선임 |
| 창업자 지분 | 각자 Class A 약 2.4억 주(S-1, Fortune 인용) |
| Amazon | Class N 1,920,511,218주(11/17 수정 S-1 기준 보도), 전환사채 원금 \$62억(6/30)은 회사의 유일한 부채, 지분 상한 12%(부분 희석 기준) |
| Amazon + Google | 상장 후 합계 약 28% 보유 |
| VC | 5% 이상 보유 VC 없음(Menlo 약 1.5% 등) |
| 상장일 매도 | 직원은 보유 주식의 10%까지 상장일 매도 가능 |

> 🤔 <b>지배구조 메모:</b> 일반적인 차등의결권(창업자가 수십 배 의결권 주식을 대량 보유)과 달리, Anthropic은 <b>1주짜리 특수 주식 두 개</b>로 통제권을 나눴습니다. Founder LLC의 Class F가 주주 투표의 50.1%를, 신탁의 Class T가 이사회 과반 선임권을 가집니다. 일반 주주는 경제적 이익은 같지만 회사 방향에 대한 영향력은 거의 없습니다. 공익법인이라 이사회가 주가보다 공익 목적을 우선하는 결정을 내릴 수 있다는 점도 S-1에 위험으로 적혀 있습니다.

📰 참고: [S-1(SEC)](https://www.sec.gov/Archives/edgar/data/0002130357/000162828026067168/anthropicpbc-sx1.htm) · [주식 구조(Motley Fool)](https://www.fool.com/investing/2026/10/26/anthropics-ipo-keeps-founders-in-control/) · [Class F·T(Fortune)](https://fortune.com/2026/10/26/anthropic-ipo-dual-class-share-structure-zuckerberg-musk-new-york-times/) · [LTBT·Founder LLC(OfficeChai)](https://officechai.com/ai/who-controls-anthropic-after-the-ipo-inside-the-founder-llc-and-long-term-benefit-trust/) · [Amazon 전환사채(TechCrunch)](https://techcrunch.com/2026/10/27/vcs-will-make-billions-on-anthropics-ipo-but-amazon-is-set-to-make-much-much-more/)

---

## 🛠️ ② 무엇으로 돈을 버나요?

Anthropic은 공시상 단일 사업이지만, 돈을 받는 방식은 셋으로 나뉩니다.

| 수익 방식 | 내용 | 공개된 수치 |
| --- | --- | --- |
| API·클라우드 마켓플레이스 | 토큰 단위 과금. Claude Platform, Amazon Bedrock, Google Vertex AI, Microsoft Foundry | 매출의 거의 절반이 클라우드 마켓플레이스 경유(2차) |
| 기업 구독 | 좌석 요금 + 사용량 | 연 \$100만 이상 고객 1,900곳+, \$1,000만 이상 약 250곳(2차) |
| 에이전트 제품 | Claude Code, Cowork | Claude Code 연환산 약 \$80억(2026-05, 2차), Cowork가 Claude Code보다 빠르게 성장한다는 분석(2차) |

<b>단위경제성·지표</b>

| 지표 | 값 | 해석 |
| --- | --- | --- |
| 순매출유지율(NRR) | 약 900%(S-1, 2차 인용) | 기존 고객의 사용량이 1년 새 약 9배 |
| 연 \$10만 이상 고객 | 11,900곳+(1년 전 950곳+, 2026-09-30) | 고객 기반 확대 |
| 상위 5개 고객 비중 | 9개월 매출의 약 25% | 고객 집중 |
| 매출 대비 컴퓨트 비용 증가 | 3분기 매출 +1,127%, 컴퓨트·인프라 비용 +382%(전년 대비) | 규모의 경제가 작동 중 |
| 조정 영업이익 | 3분기 \$24.63억(회사 정의 비GAAP) | GAAP 영업손실과 차이 큼 |
| 칩 구성 | AWS Trainium, Google TPU, Nvidia GPU, AMD GPU를 하나의 풀로 운영 | 특정 칩 의존 완화 |

> 💡 <b>"매출보다 약정이 훨씬 큰" 구조:</b> 모델을 학습시키고 서비스하려면 수년치 컴퓨트를 미리 계약해야 합니다. 그래서 9개월 매출이 \$332억인데 약정은 약 \$8,954억입니다. 장기 계약은 싸고, 수요가 갑자기 늘 때 쓰는 단기 계약은 비쌉니다. 3분기 영업손실의 주된 원인이 바로 비싼 단기 컴퓨트 \$50억이었습니다.

| 경쟁 구도 | 상대 | Anthropic의 위치 |
| --- | --- | --- |
| 프런티어 모델 | OpenAI, Google(Gemini), xAI(SpaceX) | 기업 매출 비중이 높음(약 80%가 기업, PitchBook) |
| 코딩 에이전트 | OpenAI Codex, Cursor, GitHub Copilot | Claude Code가 고객사(Cursor 등)와 직접 경쟁 |
| 클라우드 유통 | 자체 플랫폼 vs 하이퍼스케일러 | Amazon·Google·Microsoft 세 곳 모두에서 판매 |
| 상장 비교 | OpenAI는 상장을 내년으로 미룸(2차) | 첫 상장 프런티어 AI 랩 |

📰 참고: [S-1 3분기(PPC Land)](https://ppc.land/anthropic-swings-to-567m-q3-operating-loss-on-5bn-of-short-term-compute/) · [고객 지표(AlphaSense)](https://www.alpha-sense.com/api/html-embed/file-4c88b5685d7120f5cdcdc99545773cca679d25fd-html/) · [S-1 분석(HackerNoon)](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt) · [Sacra](https://sacra.com/research/anthropics-s1/) · [PitchBook](https://pitchbook.brightspotcdn.com/fd/37/0395ac7847ec84a9a6efa0fe11d2/q2-2026-anthropic-the-s-1-expected-to-price-ai.pdf)

---

## 📊 ③ 숫자로 보는 Anthropic

| 지표 | 2025 3분기 | 2026 2분기 | 2026 3분기 | 2026 9개월 |
| --- | --- | --- | --- | --- |
| 매출 | \$13.82억 | \$115.55억 | \$169.56억(+1,127% YoY, +47% QoQ) | \$332.42억(+1,206%) |
| 영업이익(GAAP) | - | +\$9.74억 | <b>-\$5.67억</b> | 약 -\$12.6억 |
| 영업비용 | - | \$106억 | \$175.23억 | - |
| 조정 영업이익 | - | - | +\$24.63억 | - |
| 순손익 | - | - | -\$232.91억(이 중 \$219억 비현금 평가손실) | - |
| 상반기 순손실 | | | | \$807.48억(대부분 평가손실) |

- 분기 매출 성장률(QoQ)은 2분기 144%에서 3분기 47%로 내려왔습니다(Reuters).
- 회사 제시 연환산 매출은 약 \$810억(IPO 시점, 2차). 연말 \$1,100억을 기대한다는 보도(WSJ)가 있습니다.

<b>재무상태·조달</b>

| 항목 | 내용 |
| --- | --- |
| IPO 조달 | 9.8억 주 × \$83 = \$813억(일부는 기존 주주 매출이라 회사 순수입은 더 적음) |
| 초과배정 | 행사 시 약 \$120억 추가, 총 \$935억 가능(2차) |
| 동시 사모 | \$260억: Nvidia·Google 각 \$100억, AMD \$25억, Broadcom·Micron·Microsoft 각 \$10억, TSMC \$5억 |
| 부채 | Amazon 전환사채 원금 \$62억(6/30, 상장 시 전환 가능) |
| 약정 | 구매·리스 약정 합계 약 \$8,954억, 대부분 컴퓨트·인프라(2025년 말 \$550억에서 급증) |
| 이름 붙은 컴퓨트 계약 | 약 \$6,438억: Google TPU \$2,825억(43.9%), Nvidia GPU \$2,513억(39.0%), Amazon \$1,100억(17.1%)(2차 집계) |

> ❗ <b>두 가지 손실을 구분해야 합니다:</b> 순손실 \$232.9억은 숫자는 크지만 94%가 Amazon 전환사채 등의 공정가치 평가손실로, 현금이 나간 것이 아닙니다. 사업의 실제 체력은 영업손실 \$5.67억과 조정 영업이익 \$24.6억 사이 어딘가에 있습니다. 진짜로 볼 숫자는 <b>매출 성장률과 컴퓨트 비용 증가율의 차이</b>입니다.

📰 참고: [3분기 S-1/A(SiliconANGLE)](https://siliconangle.com/?p=852778) · [영업손실 원인(Northeast Times)](https://northeasttimes.com/2026/11/02/anthropic-s-amended-ipo-filing-shows-567-million-operating-loss-on-17-billion/) · [약정 \$8,954억(Let's Data Science)](https://letsdatascience.com/news/anthropic-reports-17-billion-q3-revenue-in-amended-s-1-9b752413) · [비GAAP(Neoteo)](https://www.neoteo.com/en/anthropic-reports-16956b-in-q3-revenue-and-8954b-in-commitments) · [동시 사모(FourWeekMBA)](https://fourweekmba.com/ai-nvidia-google-buy-10b-each-of-anthropics-26b-placement/)

---

## 🤝 ④ 누구와 계약했나요?

| 상대방 | 내용 | 규모/조건 | 상태 | 확인 수준 |
| --- | --- | --- | --- | --- |
| Google | TPU 컴퓨트, 지분 투자, Vertex AI 유통 | TPU 계약 약 \$2,825억(2차 집계), 동시 사모 \$100억 | 진행 중 | 1차(S-1), 2차 집계 |
| Broadcom | TPU 기반 장비 5년 마스터 리스 | 임대료 합계 약 \$1,612억(이자 제외) | 진행 중, 일부 금융사로 양도 | 1차(S-1 인용) |
| Amazon(AWS) | Trainium·AWS 컴퓨트, 전환사채·지분, Bedrock 유통 | 2036-04까지 최소 \$1,100억 지출, 지분 상한 12% | 진행 중 | 1차(S-1 인용) |
| Nvidia | 파트너십 투자 + 동시 사모 | 최대 \$100억(2025-11) + \$100억 | 완료 | 2차 |
| Microsoft | Nvidia GPU 클라우드, Foundry 유통, 동시 사모 | 사모 \$10억 | 진행 중 | 1차, 2차 |
| SpaceX(SpaceXAI) | Colossus 1 컴퓨트 임차 | S-1/A 기준 완전 인도 시 월 약 \$31억, 2029년까지 최대 \$1,205억, 해지 불가 기간 후 90일 통보 해지 | 진행 중 | ⚠️ SpaceX 문서 작성 시 원문 미검증 수치(2차) |
| Nscale, Lambda 등 | Nvidia GPU 클라우드 | 비공개 | 진행 중 | 1차(S-1 문구) |
| AMD, Micron, TSMC, Broadcom | 동시 사모 | \$25억, \$10억, \$5억, \$10억 | 상장과 동시 | 1차(S-1/A 3차) |
| 인수단 22개 은행 | IPO 주관 | 9.8억 주 | 완료 | 1차 |

> ⚠️ <b>공급사가 곧 주주인 구조:</b> Google·Amazon·Nvidia·Microsoft는 Anthropic의 주주이자 칩·클라우드 공급사이고, 일부는 Claude를 파는 유통사이며 동시에 경쟁 모델을 만드는 회사이기도 합니다. Anthropic이 커질수록 이들이 지분·컴퓨트·판매 수수료로 이중 삼중으로 버는 구조라, 이해관계가 복잡합니다. 또 약정 대부분이 장기 고정이라 수요가 꺾이면 비용은 그대로 남습니다.

📰 참고: [컴퓨트 배분(GeekWire)](https://www.geekwire.com/2026/whos-getting-anthropics-compute-spending-ipo-filing-shows-where-the-tech-giants-really-stand) · [칩별 계약(FourWeekMBA)](https://fourweekmba.com/ai-google-tpus-are-44-of-anthropics-644b-named-compute-deals/) · [\$260억 사모(VKTR)](https://www.vktr.com/ai-market/anthropic-lines-up-26b-from-nvidia-google-and-5-other-tech-firms-alongside-ipo/) · [빅테크 수혜(PPC Land)](https://ppc.land/amazon-google-and-microsoft-hold-269bn-of-anthropic-compute-contracts/)

---

## 🗺️ ⑤ 앞으로 무엇을 하려고 하나요?

| 항목 | 계획/현황 |
| --- | --- |
| 컴퓨트 | 임차 확대와 함께 자체 데이터센터 구축 계획(S-1) |
| 칩 다변화 | Trainium·TPU·Nvidia·AMD를 하나의 풀로 운영해 가격·성능 최적화 |
| 매출 | 연말 연환산 \$1,100억 기대(WSJ 보도, 회사 가이던스 아님) |
| 제품 | Claude 모델, Claude Code, Cowork 등 에이전트 제품 확대 |
| 조달 | IPO \$813억 + 동시 사모 \$260억 + 초과배정 최대 약 \$120억 |
| 공시 | 첫 10-Q(2026년 4분기 포함 여부는 일정 확인 필요) |

> 🤔 공모가 \$83 기준 완전 희석 기업가치 약 \$1.5조는 회사 제시 연환산 매출 \$810억의 약 18배이고, Finimize 기준 \$95.05에서는 약 21배입니다(2차 산술). 매출이 지금 속도로 계속 늘어나면 배수는 빠르게 낮아지지만, 분기 성장률이 이미 144%에서 47%로 내려온 점은 같이 봐야 합니다.

📰 참고: [자체 데이터센터·약정(SiliconANGLE)](https://siliconangle.com/?p=852778) · [연말 \$1,100억 기대(AlphaSense)](https://www.alpha-sense.com/api/html-embed/file-037a4037e03a4c06f42a72c2c7dfa251727bff93-html/) · [배수(Finimize)](https://finimize.com/content/ant-asset-snapshot) · [Series H(TechCrunch)](https://techcrunch.com/2026/06/01/anthropic-files-to-go-public/)

---

## 📉 ⑥ 주가와 밸류에이션

| 날짜 | 가격/변동 | 원인 |
| --- | --- | --- |
| 2026-11-10 | 공모가 범위 \$70\~78 | 로드쇼 시작 |
| 2026-11-18 | 공모가 \$83 | 수요 약 6배, 범위 상단 초과 |
| 2026-11-19 11:50 ET | 첫 거래 \$111.50(+34%), 약 1.08억 주 | 시초가 기준 기업가치 \$2조 돌파 |
| 2026-11-19 장중 | 고가 \$115.10, 저가 약 \$92.72 | 시장 전반 하락(Fed 인상 우려), Nvidia -3.3% |
| 2026-11-19 종가 | \$97.17(+17.1%) | 거래량 8.46억 주+, 개인 거래 약 \$14억(예상) |
| 2026-11-19 시간외 | 약 -2% | |
| 이후 | Finimize는 \$95.05 기준 배수를 제시 | ❔ 11/20 이후 일별 종가는 이번 조사에서 확인 못함 |

| 지표 | 값 |
| --- | --- |
| 상장 후 주식 수 | 약 132.2억 주(424B4 기준, 2차) |
| 완전 희석 기업가치 | 공모가 기준 약 \$1.5조, 첫날 종가 기준 약 \$1.8조(CNBC) |
| 연환산 매출 배수 | 약 18배(공모가), 약 21배(\$95.05)(2차 산술) |
| 9개월 매출 연환산 배수 | \$1.8조 / (\$332억 × 4/3 ≈ \$443억) ≈ 약 41배(제 산술) |
| 배당 | 없음 |
| 개인 배정 | 공모 물량의 약 15% |

<b>목표가(상장일 커버리지 개시, 모두 비인수단, 2차)</b>

| 날짜 | 기관 | 의견 | 목표가 |
| --- | --- | --- | --- |
| 2026-11-19 | Melius | Buy | \$155(장기 주당 이익력 \$5 이상, 영업이익률 30% 이상 전망) |
| 2026-11-19 | Needham | Buy | \$150 |
| 2026-11-19 | Wolfe Research | 긍정적 | \$135 |
| 2026-11-19 | Citizens | 긍정적 | \$125 |
| 2026-11 말\~12 중순 | 22개 인수단 | FINRA 규정상 최소 10일 침묵 후 커버리지 시작 예정 | 미정 |

> 💡 <b>싼가, 비싼가?</b> 연환산 매출 기준 약 20배는 고성장 소프트웨어 상위권 배수이고, 실제 9개월 매출을 연으로 늘려 보면 약 40배입니다(제 산술). 반대로 기존 고객 사용량이 1년에 약 9배 늘고 있다는 지표(NRR 약 900%)를 믿는다면 빠르게 낮아질 배수입니다. 결국 가격은 "성장 속도가 얼마나 오래 유지되나"와 "약정 \$9,000억이 매출로 채워지나"에 대한 베팅입니다.

<b>핵심 동인(중요도 순)</b>

1. <b>매출 성장 속도:</b> 분기 QoQ 47%가 유지되는지, 연환산 \$1,100억 달성 여부.
2. <b>컴퓨트 비용 관리:</b> 단기 컴퓨트 비중 축소, 영업이익 흑자 복귀.
3. <b>보호예수 단계 해제:</b> 공모 후 27·48·62·76일째 일부 해제, 나머지는 최대 1년(2차).
4. <b>AI 섹터 심리:</b> Nvidia·하이퍼스케일러 capex, 금리(12월 Fed 인상 우려).
5. <b>경쟁:</b> OpenAI 상장(내년 예정), Google Gemini, 코딩 에이전트 경쟁.
6. <b>지수 편입:</b> Russell 1000 편입 가능성(12/11 장 마감 후, 2차), 이후 S&P 500 요건.

📰 참고: [첫날 종가(FourWeekMBA)](https://fourweekmba.com/ai-anthropic-closes-day-one-at-97-17-up-17-from-83-ipo/) · [첫날 흐름(Value Add)](https://valueaddvc.com/pulse/anthropic-ipo-first-day-close-97-17-up-17-percent-2026) · [커버리지 개시(FourWeekMBA)](https://fourweekmba.com/ai-wall-street-starts-anthropic-at-buy-with-targets-up-to-155/) · [AI주 동반 하락(Decrypt)](https://decrypt.co/383669/nvidia-amd-micron-ai-stocks-sink-anthropic-ipo-price) · [보호예수 단계(RoboForex)](https://roboforex.com/blog/anthropic-ipo/anthropic-ipo-lockup/)

---

## 🟢 ⑦ 강세 논리(Bull case)

- <b>역사상 가장 빠른 기업용 확산.</b> 3분기 매출이 전년 대비 12배 이상, 9개월 매출 \$332억.
- <b>고객이 스스로 커집니다.</b> NRR 약 900%, 연 \$100만 이상 고객 1,900곳+.
- <b>규모의 경제가 보입니다.</b> 매출 +1,127%에 비해 컴퓨트 비용 +382%, 2분기에는 영업흑자도 냈습니다.
- <b>칩 다변화.</b> TPU·Trainium·Nvidia·AMD를 모두 써 특정 공급사 협상력에 덜 묶입니다.
- <b>자금 여력.</b> IPO와 동시 사모로 \$1,000억 이상을 확보했고, 공급사들이 주주로 들어왔습니다.
- <b>첫 상장 프런티어 랩.</b> 상장 AI 모델 순수 기업이 사실상 하나라 수요가 몰립니다.

## 🔴 ⑧ 약세 논리(Bear case)

- <b>약정이 매출보다 수십 배 큽니다.</b> 약 \$8,954억 대부분이 고정 컴퓨트·인프라 약정입니다.
- <b>성장률 둔화.</b> 분기 성장률이 144%에서 47%로 내려왔습니다.
- <b>수익성 변동.</b> 한 분기 만에 영업이익 \$9.7억에서 영업손실 \$5.7억으로 바뀌었습니다.
- <b>지배구조.</b> 일반 주주는 의결권이 사실상 없고, 공익 목적이 주가와 충돌할 수 있습니다.
- <b>공급 물량.</b> 상장 직후 직원 10% 매도 허용, 이후 4차례 단계 해제, 최대 1년 보호예수.
- <b>고객·유통 집중.</b> 상위 5개 고객 매출 약 25%, 매출 절반 가까이가 경쟁사이기도 한 클라우드 경유.

> ⚠️ <b>포트폴리오 관점:</b> Anthropic의 비용은 Nvidia·Google TPU·Micron 메모리·AWS로 흘러가고, 같은 AI capex 사이클 위에 있습니다. 상장일에도 Nvidia·AMD·Micron과 엇갈렸지만 결국 같은 금리·AI 심리에 묶입니다. MU·IREN·SOXL·TQQQ 비중이 높다면 ANT는 분산보다 AI 노출을 더 키우는 쪽에 가깝습니다.

📰 참고: [성장률 둔화(Nasdaq/Motley Fool)](https://www.nasdaq.com/articles/why-anthropic-stock-and-down-today) · [지배구조 위험(The Next Web)](https://thenextweb.com/news/anthropic-founder-llc-voting-control-ipo) · [직원 매도(The Next Web)](https://thenextweb.com/news/anthropic-ipo-amodei-nasdaq-bell-ant-debut-needham-staff-sales) · [고객 집중(Finimize)](https://finimize.com/content/ant-asset-snapshot)

---

## 🔭 ⑨ 앞으로 지켜볼 것들

| 시점 | 이벤트 | 체크 포인트 |
| --- | --- | --- |
| 2026-11-20 | 공모 결제 완료 | 초과배정 행사 여부 |
| 2026-11 말\~12 중순 | 인수단 22개 은행 커버리지 개시(침묵 기간 종료) | 목표가 분포 |
| 2026-12-11 | Russell 1000 편입 가능성(장 마감 후) | 지수 매수 |
| 2026-12 중순 | 공모 후 27일째 1차 보호예수 일부 해제(2차) | 거래량, Form 144 |
| 2026-12 | Fed 금리 결정(인상 우려) | 성장주 배수 |
| 2027-01\~02 | 48·62·76일째 추가 단계 해제 | 물량 소화 |
| 2027 초(예상) | 상장 후 첫 실적(2026년 4분기) | 매출 성장률, 영업이익, 연환산 매출, 컴퓨트 비용 |
| 2027 | OpenAI 상장 예정(보도) | 비교 평가 |
| 2027 3분기 실적 후 또는 상장 1년 | 나머지 보호예수 해제(최대) | 대형 물량 |

<b>분기마다 볼 숫자:</b> 매출과 QoQ 성장률, 연환산 매출, GAAP·조정 영업이익, 컴퓨트·인프라 비용(장기 vs 단기), 약정 잔액, NRR, 연 \$100만 이상 고객 수, 상위 고객 비중, 클라우드 마켓플레이스 비중, 주식보상과 평가손익.

> 💡 <b>용어 한 줄 정리</b>
>
> - <b>PBC:</b> 공익법인. 주주 이익과 공익 목적을 함께 고려해야 하는 회사
> - <b>LTBT:</b> Long-Term Benefit Trust, 이사회 과반을 뽑는 독립 신탁
> - <b>Founder LLC / Class F:</b> 공동창업자들이 함께 쓰는 1주짜리 50.1% 의결권 주식
> - <b>NRR:</b> 순매출유지율. 기존 고객이 1년 뒤 얼마나 더 쓰는지
> - <b>연환산 매출(Run-rate):</b> 최근 매출 속도를 1년으로 늘린 값
> - <b>TPU / Trainium:</b> Google / Amazon의 자체 AI 칩
> - <b>동시 사모:</b> IPO와 같은 가격으로 특정 투자자에게 따로 파는 주식
> - <b>보호예수(Lockup):</b> 기존 주주가 일정 기간 주식을 팔 수 없게 한 약속

---

## 💭 나의 시선

Anthropic을 공부하면서 든 생각은, 이 회사의 숫자가 "얼마나 빨리 크는가"와 "얼마를 미리 약속했는가" 두 축으로 읽힌다는 점입니다. 매출은 1년 새 12배가 됐고, 고객은 스스로 사용량을 늘리고 있습니다. 동시에 약 \$9,000억의 컴퓨트 약정은 회사가 이 속도가 수년간 이어진다고 보고 걸어 둔 판돈입니다.

결국 답은 상장 후 첫 실적에서 분기 성장률이 어디서 멈추는지, 그리고 단기 컴퓨트를 줄이면서 영업이익을 다시 흑자로 돌리는지에서 나올 것입니다.

## 🧭 대응 프레임(개인 메모)

보유 현황: 주식일지 시트를 이번에 확인하지 못해 <b>보유 여부 미확인</b>입니다.

<b>관찰 포인트</b>

1. 첫 실적의 매출 QoQ 성장률(3분기 47% 대비)
2. GAAP 영업이익 흑자 복귀 여부와 단기 컴퓨트 비중
3. 연환산 매출 \$1,100억 달성 여부
4. 보호예수 단계 해제일 전후 거래량과 주가
5. 인수단 커버리지 개시 후 목표가 분포
6. OpenAI 상장 일정과 경쟁 모델 출시

- <b>신규 진입 조건(예시):</b> 첫 실적에서 성장률이 유지되고 영업흑자가 확인되며, 1차 보호예수 해제 물량을 소화한 뒤 분할 접근. 상장 초기 변동성이 커서 비중은 작게.
- <b>비중 축소 조건(예시):</b> 분기 성장률 급락, 영업손실 확대, 약정 대비 매출 부진, 주요 고객 이탈 공시.

> ⚠️ 상장 직후 종목은 거래 이력이 짧고 보호예수 해제가 여러 번 남아 있어 하루 변동이 큽니다. 이미 AI 비중이 높다면 같은 방향의 추가 베팅이라는 점을 먼저 정해 두고, 이정표로 움직이려 합니다.

---

## ✍️ 정리하며

1. Anthropic은 <b>기업용 AI 모델과 에이전트(Claude, Claude Code)를 파는 첫 상장 프런티어 AI 랩</b>입니다.
2. 매출 성장은 역사적이지만, <b>약 \$9,000억 약정·성장률 둔화·수익성 변동·특수한 지배구조</b>가 함께 붙어 있습니다.
3. <b>상장 후 첫 실적과 단계적 보호예수 해제</b>가 다음 재평가의 열쇠입니다.

> 매출은 빠르게 늘고, 약속은 더 크게 걸려 있습니다. 이제 그 둘의 속도 차이를 볼 차례입니다.

> ⚠️ 본 글은 2026-11-28 KST까지 공개된 Anthropic S-1·S-1/A(SEC)와 언론 보도를 바탕으로 했습니다(Research가 아닌 일반 웹 검색으로 작성). 첫날 주가·거래량·목표가·연환산 매출·칩별 계약 집계·보호예수 일정은 2차 출처이고, 11/20 이후 일별 종가는 확인하지 못했습니다. SpaceX 컴퓨트 계약 수치, Claude Code 인력 이탈은 미확인 또는 미검증 보도이며, 매출 배수 일부는 개인 산술입니다. <b>이 글을 정리한 AI(Claude)는 Anthropic이 만든 모델이라 이해관계가 있으므로, 공시 수치 위주로 중립적으로 정리했으며 판단은 직접 원문으로 확인하시기 바랍니다.</b> 보유 포지션은 확인하지 않았습니다. <b>투자 권유가 아니며, 투자 판단의 책임은 본인에게 있습니다.</b>

#Anthropic #ANT #앤트로픽 #Claude #AI #IPO #미국주식 #기업분석

---

## 📎 출처 링크 모음

<details>
<summary>1. 기업 연혁</summary>

- 1차 자료: [S-1(SEC)](https://www.sec.gov/Archives/edgar/data/0002130357/000162828026067168/anthropicpbc-sx1.htm), [나스닥 상장 공지](https://nasdaqtrader.com/TraderNews.aspx?id=DTN2026-28)
- IPO 일정: [TMGM](https://www.tmgm.com/en/academy/trading-academy/when-is-anthropic-ipo-everything-you-need-to-know), [Pasquale Pillitteri](https://pasqualepillitteri.it/en/news/35210/anthropic-nasdaq-ant-complete-guide-ipo-stock), [Fast Company](https://www.fastcompany.com/91644956/w_32), [Al Jazeera](https://www.aljazeera.com/economy/2026/11/19/anthropic-starts-trading-in-the-us-after-blockbuster-ipo)
- 지배구조: [Fortune](https://fortune.com/2026/10/26/anthropic-ipo-dual-class-share-structure-zuckerberg-musk-new-york-times/), [Motley Fool](https://www.fool.com/investing/2026/10/26/anthropics-ipo-keeps-founders-in-control/), [OfficeChai](https://officechai.com/ai/who-controls-anthropic-after-the-ipo-inside-the-founder-llc-and-long-term-benefit-trust/), [The Star(Reuters)](https://www.thestar.com.my/tech/tech-news/2026/09/29/exclusive-anthropic-leaders-to-control-ai-lab-via-039founder-llc039-to-promote-public-good-over-market-forces)
- 상장 전 조달: [TechCrunch(비공개 S-1)](https://techcrunch.com/2026/06/01/anthropic-files-to-go-public/), [Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/anthropic-files-confidential-ipo-draft-195300192.html)
</details>

<details>
<summary>2. 주력 산업</summary>

- [Sacra](https://sacra.com/research/anthropics-s1/), [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt), [AlphaSense 1](https://www.alpha-sense.com/api/html-embed/file-4c88b5685d7120f5cdcdc99545773cca679d25fd-html/), [AlphaSense 2](https://www.alpha-sense.com/api/html-embed/file-037a4037e03a4c06f42a72c2c7dfa251727bff93-html/), [PitchBook](https://pitchbook.brightspotcdn.com/fd/37/0395ac7847ec84a9a6efa0fe11d2/q2-2026-anthropic-the-s-1-expected-to-price-ai.pdf)
</details>

<details>
<summary>3. 향후 계획</summary>

- 3분기 실적: [SiliconANGLE](https://siliconangle.com/?p=852778), [FourWeekMBA](https://fourweekmba.com/ai-anthropic-files-q3-17b-revenue-567m-operating-loss/), [OfficeChai](https://officechai.com/ai/anthropic-q3-2026-operating-loss-895-billion-compute-commitments/), [PPC Land](https://ppc.land/anthropic-swings-to-567m-q3-operating-loss-on-5bn-of-short-term-compute/), [Neoteo](https://www.neoteo.com/en/anthropic-reports-16956b-in-q3-revenue-and-8954b-in-commitments), [Let's Data Science](https://letsdatascience.com/news/anthropic-reports-17-billion-q3-revenue-in-amended-s-1-9b752413)
</details>

<details>
<summary>4. 다른 기업과의 계약 관계</summary>

- [GeekWire](https://www.geekwire.com/2026/whos-getting-anthropics-compute-spending-ipo-filing-shows-where-the-tech-giants-really-stand), [FourWeekMBA(칩별)](https://fourweekmba.com/ai-google-tpus-are-44-of-anthropics-644b-named-compute-deals/), [FourWeekMBA(사모)](https://fourweekmba.com/ai-nvidia-google-buy-10b-each-of-anthropics-26b-placement/), [VKTR](https://www.vktr.com/ai-market/anthropic-lines-up-26b-from-nvidia-google-and-5-other-tech-firms-alongside-ipo/), [TechCrunch(Amazon)](https://techcrunch.com/2026/10/27/vcs-will-make-billions-on-anthropics-ipo-but-amazon-is-set-to-make-much-much-more/), [PPC Land](https://ppc.land/amazon-google-and-microsoft-hold-269bn-of-anthropic-compute-contracts/)
</details>

<details>
<summary>5. 주가에 영향을 미칠만한 요인</summary>

- 첫날 거래: [Value Add](https://valueaddvc.com/pulse/anthropic-ipo-first-day-close-97-17-up-17-percent-2026), [FourWeekMBA](https://fourweekmba.com/ai-anthropic-closes-day-one-at-97-17-up-17-from-83-ipo/), [Neoteo](https://www.neoteo.com/en/anthropics-nasdaq-debut-leaves-the-ai-bubble-question-open), [AI Business Weekly](https://aibusinessweekly.net/p/anthropic-stock-first-day-trading-nasdaq), [Decrypt](https://decrypt.co/383669/nvidia-amd-micron-ai-stocks-sink-anthropic-ipo-price), [Kaohoon](https://www.kaohooninternational.com/?p=595124)
- 커버리지·보호예수: [FourWeekMBA(목표가)](https://fourweekmba.com/ai-wall-street-starts-anthropic-at-buy-with-targets-up-to-155/), [The Next Web](https://thenextweb.com/news/anthropic-ipo-amodei-nasdaq-bell-ant-debut-needham-staff-sales), [RoboForex](https://roboforex.com/blog/anthropic-ipo/anthropic-ipo-lockup/), [Augment](https://augment.market/pulse/anthropics-lock-up-can-last-a-year-for-some-shareholders)
- 배수·지수: [Finimize](https://finimize.com/content/ant-asset-snapshot), [Finimize(Fed)](https://finimize.com/content/anthropics-big-ipo-didnt-save-the-ai-trade)
</details>

<details>
<summary>6. 추가로 공부해야 할 내용</summary>

- 1차 자료(직접 확인 필요): [S-1](https://www.sec.gov/Archives/edgar/data/0002130357/000162828026067168/anthropicpbc-sx1.htm), S-1/A 1\~3차, 424B4 최종 투자설명서(2026-11-18), Form 8-A, 첫 10-Q
- 침묵 기간·보호예수 개념: [Financial Samurai](https://www.financialsamurai.com/ipo-quiet-period/), [Leverage Shares](https://leverageshares.com/us/insights/anthropic-lock-up/)
- SpaceX 컴퓨트 계약 원문: [Anthropic S-1/A(SEC)](https://www.sec.gov/Archives/edgar/data/0002130357/000162828026074338/anthropicpbc-sx1ax3.htm)(SpaceX 문서 작성 시 확인한 링크)
</details>
