# Google (2026.12.01)

## 11월 말 사업·시장 점검

![Google 핵심 지표와 YouTube 광고 매출 · 억 달러 비교](./assets/Google-overview.svg)

11월 30일 GOOGL 종가는 295.16 USD였습니다. 11월 2일 종가 대비 +5.8%입니다. 11월 30일 Google과 말레이시아 전력회사 TNB는 청정전력 공급과 전력망 AI 협력을 발표했습니다. 미래 데이터센터의 후보지와 전원 구성을 평가하는 단계로, 발표만으로 가동 용량이나 클라우드 매출을 더할 수 없습니다.

[사업 자료](https://www.tnb.com.my/assets/press_releases/20261130_31_bi.pdf) · [일별 종가 · Yahoo Finance](https://finance.yahoo.com/quote/GOOGL/history/)

**사업 흐름과 점검할 위험**

~~~mermaid
flowchart LR
    A["검색 광고 현금 창출"] --> B["데이터센터 투자"] --> C["클라우드 서비스 공급"]
    B -.-> R["설비 투자와 잉여현금흐름"]
~~~

아래 분석의 작성 기준일은 2026.11.12입니다.

---


10월 28일 실적 발표 다음 날, 구글 주가는 하루 만에 10% 넘게 빠졌습니다. 그런데 같은 분기 Google Cloud 매출은 1년 전의 두 배가 되었고, 회사는 "연 5,000억 달러 매출 속도"에 올랐다고 말했습니다.

<b>구글은 지금 무엇이 되어 가는 회사인가?</b>

검색 광고 회사에서 AI 인프라(클라우드·TPU) 회사로 무게중심이 옮겨가는 이 회사를, 나중에 다시 꺼내 볼 수 있도록 정리해 둡니다.

> 🎯 <b>핵심 한 줄:</b> Alphabet은 검색·YouTube 광고로 번 돈을 AI 인프라에 역대급으로 투입하는 회사입니다. Cloud는 +103%로 폭주 중이지만 <b>검색 성장 둔화(17%→12%), 잉여현금흐름 적자, 부채 급증</b>이 겹쳐 주가는 7월 말 대비 약 -20%입니다. <b>2027년 capex 규모(4분기 실적 발표)와 검색 성장률 회복 여부</b>가 다음 방향을 가를 변수입니다.

> 📐 <b>읽는 순서:</b> ① 어떤 회사인가 → ② 무엇으로 돈을 버나 → ③ 숫자로 보기 → ④ 누구와 계약했나 → ⑤ 향후 계획 → ⑥ 주가와 밸류에이션 → ⑦ 강세 논리 → ⑧ 약세 논리 → ⑨ 체크포인트 → 나의 대응

---

## 🏭 ① 구글은 어떤 회사인가요?

1998년 스탠퍼드 대학원생 래리 페이지와 세르게이 브린이 세운 검색엔진 회사가 출발점입니다. 2015년 지주회사 <b>Alphabet</b>을 만들어 검색·광고·YouTube·Android는 Google 아래에, 자율주행(Waymo) 같은 신사업은 Other Bets로 분리했습니다.

쉽게 말하면, 이 회사의 본업은 <b>"사람들이 무언가를 찾는 순간에 광고를 붙이는 것"</b>입니다. 지금은 여기에 "AI 회사들에게 연산 능력(클라우드·TPU)을 빌려주는 것"이 두 번째 엔진으로 붙고 있습니다.

| 시기 | 사건 | 의미 |
| --- | --- | --- |
| 1998-09 | 래리 페이지·세르게이 브린, Google Inc. 설립 | 검색엔진으로 출발 |
| 2004-08-19 | 나스닥 상장(더치 옥션, 공모가 \$85) | 창업자 차등의결권(B주) 구조 도입 |
| 2005 | Android 인수 | 모바일 OS 장악의 출발 |
| 2006 | YouTube 인수(약 \$16.5억) | 동영상 광고·구독 사업 기반 |
| 2008 | DoubleClick 인수 | 광고기술(ad tech) 스택 확보, 이후 반독점 쟁점 |
| 2014 | 무의결권 C주 발행(GOOG), DeepMind·Nest 인수 | 창업자 통제 유지 + AI 연구 기반 |
| 2015-08 | 지주회사 Alphabet 재편 발표 | Google과 Other Bets 분리 |
| 2021-01 | Fitbit 인수 완료 | 하드웨어 확장 |
| 2022-07 | 20:1 주식 분할 |  |
| 2024-04 | 첫 배당 도입 | 현금 환원 시작 |
| 2024-08 | 미 법원(Mehta 판사), 검색 독점 위법 판결 | 반독점 리스크 본격화 |
| 2025-03-18 | Wiz \$320억 인수 발표 | 역대 최대 인수 |
| 2025-04 | 광고기술(ad tech) 독점 위법 판결(Brinkema 판사) |  |
| 2025-09 | 검색 소송 구제책: Chrome·Android 매각 기각, 데이터 공유·배타적 기본값 계약 금지 | 양측 항소 |
| 2025-10-23 | Anthropic에 최대 100만 TPU 공급 확대 발표 | TPU 외부 판매 본격화 |
| 2025-11-18 | Gemini 3 출시 | AI 경쟁력 재평가, 주가 급등 |
| 2025-11 | DOJ, Wiz 인수 승인 |  |
| 2026-01-12 | Apple과 Gemini 기반 Siri 다년 계약 발표 | iOS에도 Gemini 탑재 |
| 2026-02 초 | Waymo \$160억 조달(기업가치 \$1,260억) |  |
| 2026-02-24 | Waymo 10개 도시로 확장 |  |
| 2026-02-26 | Meta의 TPU 임대 계약 보도(2차 보도) |  |
| 2026-03-11 | Wiz 인수 완료 | Google Cloud 보안 강화 |
| 2026-04-06 | Anthropic·Broadcom과 2027년 가동 멀티GW TPU 계약 |  |
| 2026-05 | 52주 고점(약 \$402\~408) |  |
| 2026-07-08 | Waymo 라스베이거스 무인 운행, 덴버·샌디에이고·탬파 예정 |  |
| 2026-07 말 | Q2 실적: Cloud 약 \$250억(+82%), capex 가이던스 \$1,950\~2,050억으로 상향 |  |
| 2026-09-02 | 광고기술 구제책: 매각 기각, 컴플라이언스 모니터·6년 감독 | 구조 분할 리스크 해소 |
| 2026-10-28 | Q3 실적: 매출 \$1,276억(+25%)이나 EPS·검색 매출 예상 하회, Gemini 4 Carbon 출시 | 다음 날 약 -10\~12% |
| 2026-11-09 | 신규 TPU 2종 공개 | GOOG +3.2% |

> 🤔 <b>지배구조 메모:</b> A주(1주 1표), B주(1주 10표, 창업자 중심), C주(무의결권, GOOG) 3개 클래스 구조입니다. 창업자 의결권이 강해 외부 견제는 약하지만, 자사주 매입과 배당으로 주식보상 희석을 상쇄해 왔습니다. 다만 2026년 3분기에는 자사주 매입이 0이었습니다(전년 동기 \$115억).

📰 참고: [Wiz 인수 완료(Nasdaq/PRNewswire)](https://www.nasdaq.com/press-release/google-completes-acquisition-wiz-2026-03-11) · [Apple Gemini Siri(The Register)](https://www.theregister.com/2026/01/12/apple_taps_google_gemini_siri/) · [검색 구제책(Outlook Business)](https://www.outlookbusiness.com/technology/google-keeps-chrome-android-intact-as-judge-orders-search-data-access-for-rivals-ends-some-exclusive-tie-ups) · [광고기술 구제책(PYMNTS)](https://www.pymnts.com/cpi-posts/google-dodges-ad-tech-breakup-as-judge-imposes-six-year-oversight/)

---

## 🛠️ ② 무엇으로 돈을 버나요?

| 부문 | 내용 | Q3 2026 매출 | 전년 동기 |
| --- | --- | --- | --- |
| Google 검색 & 기타 | 검색 광고(AI Overviews·AI Mode 포함) | \$633.5억(+12%) |  |
| YouTube 광고 | 동영상 광고 | \$112.1억 | \$102.6억 |
| Google Network | 외부 사이트 광고(AdSense·AdX) | \$74.6억 | \$73.5억 |
| 구독·플랫폼·디바이스 | YouTube 구독, Play, Pixel 등 | \$142.9억 | \$128.7억 |
| <b>Google Services 합계</b> |  | <b>\$963.0억(+11%)</b> | 영업이익 \$391.6억 |
| <b>Google Cloud</b> | GCP, Workspace, TPU 시스템 판매, Wiz | <b>\$307.1억(+103%)</b> | \$151.6억 |
| Other Bets | Waymo 등 | \$3.72억 | 영업손실 \$20.4억 |

> 💡 <b>두 개의 엔진:</b> 검색은 여전히 "이익을 만드는 엔진"이고(서비스 영업이익 \$391.6억), Cloud는 "성장을 만드는 엔진"입니다. Cloud 영업이익은 1년 새 \$35.9억에서 \$111.2억으로 3배가 되었고, 이제 전체 매출의 약 1/4입니다.

| 경쟁 구도 | 상대 | 구글의 위치 |
| --- | --- | --- |
| 검색·AI 어시스턴트 | OpenAI(ChatGPT), Microsoft | Gemini 앱 10억 사용자, Android·iOS(Siri) 양쪽에 Gemini 탑재 |
| 클라우드 | AWS(+37%), Azure(+48%) | Cloud +103%로 성장률 최고(2차 보도 비교) |
| AI 칩 | Nvidia GPU | 자체 TPU를 외부(Anthropic, Meta 등)에 판매 |
| 디지털 광고 | Meta, Amazon | 검색 광고 지배력 유지, 광고기술은 법원 감독 |
| 자율주행 | Tesla, Zoox | Waymo가 상용 무인 로보택시 선두 |

📰 참고: [Q3 실적 요약(Verdict)](https://www.verdict.co.uk/?p=404597) · [Q3 실적(9to5Google)](https://9to5google.com/2026/10/28/alphabet-q3-2) · [Cloud vs Azure·AWS(CoinCentral)](https://coincentral.com/?p=216112)

---

## 📊 ③ 숫자로 보는 구글

| 지표 | 값(Q3 2026, 2026-09 분기) |
| --- | --- |
| 총매출 | \$1,275.8억(+25%, 13분기 연속 두 자릿수 성장) |
| 영업이익 | \$405.8억(+30%, 마진 31.8%) |
| 순이익 | \$261.7억(전년 \$349.8억) |
| 희석 EPS | \$2.12(전년 \$2.87, 컨센서스 약 \$3.01) |
| 지분증권 평가손실 | \$87억(EPS -\$0.55 영향) |
| 설비투자(capex) | \$513.6억(전년 \$239.5억) |
| 영업현금흐름 | \$422.9억(전년 \$484.1억) |
| 잉여현금흐름 | -\$90.7억(전년 +\$245.5억, Q2도 약 -\$59억) |
| 장기부채 | \$1,251억(2025년 말 \$465억) |
| 분기 중 회사채 발행 | 순조달 \$287억 |
| 자사주 매입 | \$0(전년 동기 \$115억) |
| 직원 수 | 204,757명 |

> ❗ <b>EPS 미스의 정체:</b> EPS 하락 대부분은 \$87억 지분평가손실(비영업) 때문입니다. 다만 영업이익(\$405.8억)도 시장 예상(약 \$430억)에 못 미쳤고, 더 큰 문제는 <b>현금</b>입니다. capex가 영업현금흐름을 넘어서 잉여현금흐름이 2분기 연속 마이너스가 됐고, 그 차이를 회사채로 메우고 있습니다.

- <b>AI 사용량:</b> 자체 모델 API 처리량 분당 약 320억 토큰(전년 대비 4배), Gemini 앱 사용자 10억 명.
- <b>검색 질의:</b> 피차이 CEO는 AI 투자로 검색 질의 증가율이 최근 5년 중 가장 높았다고 밝혔습니다(절대 수치는 미공개).
- <b>검색 매출 둔화 이유(회사 설명):</b> 환율, 그리고 FIFA 월드컵으로 유난히 강했던 Q2의 기저효과. 시장은 "AI Mode는 많이 쓰이지만 아직 광고 수익화가 낮다"는 점을 함께 봅니다.

📰 참고: [Q3 실적 8-K 요약(Unite.AI)](https://www.unite.ai/?p=496723) · [실적 미스 분석(SiliconANGLE)](https://siliconangle.com/?p=852340) · [현금흐름·부채(Let's Data Science)](https://letsdatascience.com/blog/google-cloud-doubled-alphabet-burned-9-billion-cash) · [검색 둔화 원인(Stocktwits)](https://stocktwits.com/news-articles/markets/equity/is-google-losing-search-momentum-to-ai-analysts-weigh-in-as-management-blames-fx-fifa-world-cup/cZUQawrR9bE)

---

## 🤝 ④ 누구와 계약했나요?

| 상대방 | 내용 | 규모/조건 | 상태 |
| --- | --- | --- | --- |
| Anthropic | Google Cloud TPU 최대 100만 개 사용 | 수백억 달러(Anthropic 측 표현), 2026년 1GW+ 가동 | 발표(2025-10-23) |
| Anthropic + Broadcom | 2027년 가동 멀티GW TPU 컴퓨트 | 비공개, 미국 내 | 3사 확인(2026-04-06) |
| Anthropic(지분) | 구글의 지분 확대 검토 | 미정 | ⚠️ 보도(미확정) |
| Meta | Google Cloud TPU 임대(차세대 LLM 학습·추론) | 수십억 달러 | ⚠️ The Information 보도(2026-02-26) |
| Meta | 자체 데이터센터용 TPU 수백만 개 구매 협의 | 미정 | ⚠️ 협의 중 보도, 합의 없음 |
| Apple | Gemini 기반 Siri·Apple Intelligence 다년 계약 | 연 약 \$10억(보도 기준) | 발표(2026-01-12) |
| Apple | 최신 TPU로 기반 모델 사전학습 확대 | 비공개 | Q3 콜에서 Kurian 언급 |
| Citadel Securities, Jump Trading, Caltech 등 | TPU 고객 | 비공개 | Q3 콜에서 언급 |
| Wiz | 클라우드 보안 인수 | \$320억 전액 현금 | 완료(2026-03-11) |
| Waymo 투자자(Sequoia, DST, Dragoneer) | Waymo 펀딩(Alphabet 주도) | \$160억, 기업가치 \$1,260억 | 완료(2026-02) |
| GFiber + Astound(Stonepeak) | 구글 파이버 합병, Alphabet 소수지분 유지 | 비공개 | 2026년 4분기 종결 예정 |
| SpaceX(지분) | 보유 지분 | 평가액 \$837억 | 유지(Q3 13F) |
| 회사채 투자자 | 선순위 무담보채 | Q3 순조달 \$287억 | 발행 |

> ⚠️ <b>백로그 읽는 법:</b> Cloud 백로그 \$5,610억 중 상당 부분이 TPU 계약이고, 회사는 TPU 계약 매출 대부분이 2027년에 인식된다고 밝혔습니다. 또 관계사 성격의 벤처 한 건이 3분기 백로그 증가분의 1/3 이상이라는 보도도 있어, 숫자를 그대로 믿기보다 구성을 확인해야 합니다.

📰 참고: [Anthropic 100만 TPU(SCMP)](https://www.scmp.com/tech/big-tech/article/3330143/google-anthropic-unveil-cloud-deal-worth-tens-billions-dollars) · [Anthropic·Broadcom(Constellation Research)](https://www.constellationr.com/insights/news/anthropic-inks-deal-google-broadcom-tpu-capacity) · [Meta TPU 보도(SiliconANGLE)](https://siliconangle.com/2026/02/26/google-meta-reportedly-strike-new-multibillion-dollar-ai-chip-deal/) · [Apple Gemini \$10억(Let's Data Science)](https://letsdatascience.com/blog/apple-partners-with-google-to-power-siri-the-gemini-era-of-apple-intelligence-begins) · [Waymo 펀딩(TTNews)](https://www.ttnews.com/articles/waymo-eyes-1-million-rides)

---

## 🗺️ ⑤ 앞으로 무엇을 하려고 하나요?

| 항목 | 계획/현황 |
| --- | --- |
| 2026 capex | \$1,950\~2,050억 유지(Q2에 \$1,800\~1,900억에서 상향) |
| 2027 capex | "크게 증가" 예상, 구체 수치는 4분기 실적 때 공개. "\$3,000억 이상"은 시장 추정이지 가이던스가 아님 |
| Cloud 백로그 | \$5,610억(Q2 \$5,140억에서 +\$471억) |
| 구매 약정 | \$9,244억(Cloud 백로그의 약 1.65배, 2차 보도 산술) |
| 수익성 | CFO, 감가상각·데이터센터 운영비(전력) 증가와 외부 컴퓨트 의존 확대로 Cloud 마진 단기 압박 예고 |
| TPU | 자체 클라우드 밖으로 TPU 시스템 판매 확대, 11/9 신규 TPU 2종 공개 |
| Waymo | 2026년 말 주간 유료 승차 100만 회 목표, 20개+ 도시, 런던·도쿄 |
| 해외 데이터센터 | 말레이시아 \$150억 투자 보도 |
| 국방 | 미국 Golden Dome(\$1,850억) 초기 협의 보도 |

<b>Waymo 진행 경과</b>

| 시점 | 주간 유료 승차 / 도시 |
| --- | --- |
| 2024-05 | 약 5만 회 |
| 2025년 | 연간 1,500만 회(3배), 누적 2,000만 회+ |
| 2026-02 | 약 40만 회, 6개 도시 → 2/24 10개 도시 |
| 2026-03 | 약 50만 회, 10개 도시 |
| 2026-07-08 | 라스베이거스 무인 운행, 덴버·샌디에이고·탬파 예정 |
| 2026년 말 목표 | 100만 회+ |

> 🤔 FY26 capex 중간값 \$2,000억을 Q3 연환산 매출 약 \$5,100억과 비교하면 매출의 약 40%를 설비에 쓰는 셈입니다(제 산술). 과거 구글의 capex 비중과 비교하면 완전히 다른 회사가 되어 가고 있습니다.

📰 참고: [백로그·capex(Zacks)](https://www.zacks.com/stock/news/3023048/%7Bhttps:/www.zackstrade.com/2019-1-dollar%7D) · [구매 약정 \$9,244억(FourWeekMBA)](https://fourweekmba.com/ai-googles-commitments-hit-924b-1-65x-its-cloud-backlog/) · [capex 가이던스 정리(Luminix)](https://www.useluminix.com/reports/industry-analysis/hyperscaler-capex-q3-2026/source/1) · [Waymo 라스베이거스(Electrek)](https://electrek.co/2026/07/08/waymo-driverless-las-vegas-four-new-cities/) · [Waymo 50만 회(Noqta)](https://noqta.tn/en/news/waymo-500k-weekly-rides-robotaxi-10-cities-2026)

---

## 📉 ⑥ 주가와 밸류에이션

| 날짜 | 주가/변동 | 원인 |
| --- | --- | --- |
| 2025-11 | 한 달 +13.9% | Gemini 3 출시, 버크셔 해서웨이 신규 편입 |
| 2026-04-30 | GOOGL \$384.32 |  |
| 2026-05 | 52주 고점(GOOGL 약 \$408.61) |  |
| 2026-07-31 | GOOGL \$355.90 |  |
| 2026-10-28 | GOOG 종가 \$321.89 → 시간외 약 -8\~10% | Q3 EPS·매출·검색 미스, FCF 적자 |
| 2026-10-29 | GOOGL 약 -12%, \$285.31 | 12분기 연속 서프라이즈 종료 |
| 2026-11-04 | GOOGL \$288.93(7/31 대비 -18.8%) | PER 축소가 주된 요인 |
| 2026-11-06 | GOOG \$283.93(+0.78%) | AI 공급망 매도세 속 보합 |
| 2026-11-09 | GOOG +3.19% | 신규 TPU 2종 공개 |

| 지표 | 값 |
| --- | --- |
| 52주 범위(GOOGL) | \$270.70\~\$408.61 |
| 시가총액 | 약 \$3.5\~3.6조 |
| PER(후행) | 약 15배(Fox Business) |
| 포워드 PER | 약 18배(2027 EPS 기준, Goldman Sachs·Barron's) |
| 컨센서스 목표가 | 평균 \$400.37(58명, Strong Buy) |
| 실적 후 조정 | Goldman Sachs \$435→\$385(Buy 유지) |
| 베타 | 약 1.23 |
| 내부자 지분 | 약 11.6\~13.0%(데이터 제공처별 상이) |

> 💡 <b>싼가, 비싼가?</b> 포워드 PER 약 18배는 S&P 500(약 19배)보다 낮고 Apple(약 36배)의 절반 수준입니다(Barron's 인용, 2차 출처). 시장은 구글을 "AI 승자"보다 "현금을 태우는 설비투자 회사"로 다시 보기 시작했고, 그만큼 배수가 내려왔습니다. 2026년 초 대비 주가는 약 -9%입니다.

<b>핵심 동인(중요도 순)</b>

1. <b>검색 성장률:</b> 12%에서 다시 가속하는지. CFO는 4분기에도 높은 기저 부담을 예고했습니다.
2. <b>2027 capex와 FCF:</b> 4분기 실적에서 나올 2027 capex 수치, 잉여현금흐름 회복 시점.
3. <b>Cloud·TPU:</b> 백로그가 매출로 전환되는 속도, Cloud 마진 유지 여부.
4. <b>AI 수익화:</b> AI Mode·Gemini 광고 단가, 구독 매출.
5. <b>반독점:</b> 검색·광고기술 구제책 항소, EU 규제.
6. <b>AI 섹터 심리:</b> Nvidia·하이퍼스케일러 capex 뉴스, AI 거품 논쟁.
7. <b>기타:</b> 증권 집단소송(대상 기간 2026-05-19\~07-16, 대표원고 신청 마감 12/1), 지분증권 평가손익 변동.

📰 참고: [주가 하락 요인(Trefis)](https://www.trefis.com/data/companies/GOOGL?from=section_ticker) · [목표가·집단소송(StockAnalysis)](https://stockanalysis.com/stocks/googl/?ksid=3031576619) · [Goldman 하향(CoinCentral)](https://coincentral.com/?p=216112) · [시간외 하락(Beinsure)](https://beinsure.com/news/alphabet-googl-stock-drops-as-q3-earnings-miss-revenue/) · [11/9 반등(TradingKey)](https://www.tradingkey.com/news/market-movers/262296445-market-movers-googl-20261109) · [지표(Fox Business)](https://www.foxbusiness.com/quote?stockTicker=googl)

---

## 🟢 ⑦ 강세 논리(Bull case)

- <b>Cloud가 진짜 엔진이 됐습니다.</b> 매출 +103%, 영업이익 3배, 백로그 \$5,610억. 경쟁사보다 성장률이 높습니다.
- <b>TPU라는 두 번째 칩 회사.</b> Anthropic·Meta·Apple 같은 최상위 AI 고객이 Nvidia 대안으로 TPU를 씁니다.
- <b>유통망 장악.</b> Android와 iOS(Siri) 양쪽에 Gemini가 들어갑니다. 검색 기본값 계약과 비슷한 구조가 AI에서 재현될 수 있습니다.
- <b>반독점 최악 시나리오 해소.</b> Chrome·Android·광고기술 모두 강제 매각을 피했습니다.
- <b>배수 부담 완화.</b> 포워드 PER 약 18배로 시장 평균 수준입니다.
- <b>Waymo 옵션.</b> 유료 무인 로보택시 1위, 기업가치 \$1,260억.

## 🔴 ⑧ 약세 논리(Bear case)

- <b>검색 잠식 우려.</b> 성장률이 17%→12%로 둔화했고, AI Mode의 광고 수익화가 낮다는 지적이 나옵니다.
- <b>현금을 태우는 구조.</b> FCF 2분기 연속 적자, 자사주 매입 중단, 장기부채 1년 새 약 2.7배.
- <b>약정 리스크.</b> 구매 약정 \$9,244억이 Cloud 백로그보다 큽니다. 수요가 꺾이면 고정비 부담이 됩니다.
- <b>감가상각 폭탄.</b> CFO가 감가상각·전력비 증가로 마진 압박을 예고했습니다.
- <b>AI 사이클 동조화.</b> AI 공급망 매도 국면에서 함께 흔들립니다.
- <b>규제 잔존.</b> 6년간 광고기술 법원 감독, 검색 데이터 공유 의무, EU 과징금(3분기 납부).

> ⚠️ 구글은 이제 순수 광고주가 아니라 AI 설비투자 사이클에 크게 노출된 종목입니다. 다만 Nvidia·Micron 같은 공급망 종목과 달리 "AI를 사는 쪽"이자 "파는 쪽"이라는 이중 위치가 있습니다. AI 비중이 높은 포트폴리오라면 분산 효과는 제한적이라는 점을 기억해야 합니다.

📰 참고: [검색 둔화 논쟁(MarketBeat)](https://www.marketbeat.com/instant-alerts/zacks-research-downgrades-alphabet-nasdaqgoogl-to-hold-2026-08-13/) · [약정 \$1조 이상(Let's Data Science)](https://letsdatascience.com/news/alphabet-filing-shows-computing-and-data-centre-commitments-56513fbc) · [광고기술 구제책(TechPolicy.Press)](https://techpolicy.press/a-deep-dive-into-the-antitrust-remedies-that-spared-googles-ad-tech-business) · [Q3 반응(InvestingLive)](https://investinglive.com/stocks/alphabet-q3-google-cloud-revenue-jumps-103-but-search-and-ad-sales-miss-forecasts/)

---

## 🔭 ⑨ 앞으로 지켜볼 것들

| 시점 | 이벤트 | 체크 포인트 |
| --- | --- | --- |
| 2026-11-17 | Nvidia 실적 | AI capex 심리 |
| 2026-12-01 | 증권 집단소송 대표원고 신청 마감 | 소송 진행 |
| 2026-12-07 | 배당락일 | 주당 \$0.22 |
| 2026년 4분기 | GFiber-Astound 합병 종결 |  |
| 2026년 말 | Waymo 주간 100만 회 목표 | 달성 여부 |
| 2027년 2월 초(예상) | Q4 실적 | <b>2027 capex 수치</b>, 검색 성장률, FCF |
| 2027년 | Anthropic·Broadcom TPU 가동, TPU 계약 매출 인식 | 백로그 전환 |
| 진행 중 | 검색·광고기술 구제책 항소 | 판결 변화 |

<b>분기마다 볼 숫자:</b> 검색 매출 성장률, YouTube 광고 성장률, Cloud 매출·영업이익률, Cloud 백로그, capex, 잉여현금흐름, 장기부채, 자사주 매입 재개 여부, Gemini 사용자, Waymo 주간 승차.

> 💡 <b>용어 한 줄 정리</b>
>
> - <b>TAC:</b> 트래픽 획득 비용. 검색 기본값 대가로 Apple 등에 지급하는 돈.
> - <b>TPU:</b> 구글 자체 AI 가속기. Nvidia GPU의 대안.
> - <b>백로그:</b> 계약됐지만 아직 매출로 인식되지 않은 금액.
> - <b>FCF:</b> 영업현금흐름 - 설비투자.
> - <b>AI Mode / AI Overviews:</b> 검색 결과에 AI 답변을 보여주는 기능.

---

## 💭 나의 시선

구글을 공부하면서 든 생각은, 이 회사의 질문이 "AI에 밀리느냐"에서 <b>"AI에 쓰는 돈을 회수할 수 있느냐"</b>로 바뀌었다는 점입니다. Cloud와 TPU는 수요가 넘치고, 검색도 무너지지 않았습니다. 대신 연 \$2,000억 규모의 설비투자가 현금흐름을 마이너스로 돌렸습니다.

결국 답은 2027년 capex 숫자와, 그 돈이 Cloud 백로그를 얼마나 빨리 매출로 바꾸는지에서 나올 것입니다.

## 🧭 대응 프레임(개인 메모)

보유 현황: 주식일지 시트를 이번에 확인하지 못해 <b>보유 여부 미확인</b>입니다.

- <b>관찰 포인트:</b> ① 11/17 Nvidia 실적 ② Q4 실적의 2027 capex 수치 ③ 검색 성장률 12% 이상 유지 여부 ④ FCF 플러스 전환·자사주 매입 재개 ⑤ Cloud 마진 30%대 유지 ⑥ 반독점 항소 결과.
- <b>신규 진입 조건(예시):</b> 2027 capex 발표 후 FCF 경로가 확인되고, 검색 성장률이 안정될 때 분할 접근.
- <b>비중 축소 조건(예시):</b> 검색 성장률 한 자릿수 진입, Cloud 마진 급락, 약정 부담 확대.

> ⚠️ 이미 미장 AI·반도체 비중이 높다면, 구글은 "분산"이 아니라 "같은 방향의 추가 베팅"에 가깝습니다. 조건을 미리 정해 두고 이정표로 움직이려 합니다.

---

## ✍️ 정리하며

1. 구글은 <b>검색 광고로 번 돈을 AI 인프라(Cloud·TPU)에 쏟는 회사</b>로 바뀌고 있습니다.
2. Cloud +103%, 백로그 \$5,610억은 강하지만, <b>검색 둔화·FCF 적자·부채 급증</b>이 주가를 누르고 있습니다.
3. <b>2027 capex 수치와 FCF 회복 경로</b>가 다음 재평가의 열쇠입니다.

> 많이 버는 회사에서, 많이 쓰는 회사로. 이제 증명할 것은 회수입니다.

> ⚠️ 본 글은 2026-11-12 KST까지 공개된 회사 실적 자료와 언론 보도를 바탕으로 했습니다. 다수 수치(백로그 구성, 구매 약정 비율, 포워드 PER, Apple 계약 금액, Meta TPU 계약)는 2차 보도 기준이며, Meta TPU 구매 협의와 Anthropic 지분 확대는 미확정 보도입니다. capex 비중 계산은 개인 산술이고, 보유 포지션은 확인하지 않았습니다. 주식 분할 등 오래된 연혁 일부는 일반 공개 정보 기준입니다. <b>투자 권유가 아니며, 투자 판단의 책임은 본인에게 있습니다.</b>

#Google #Alphabet #구글 #GoogleCloud #TPU #Gemini #Waymo #미국주식 #기업분석

---

## 📎 출처 링크 모음

<details>
<summary>1. 기업 연혁</summary>

- Wiz 인수 완료: [Nasdaq/PRNewswire](https://www.nasdaq.com/press-release/google-completes-acquisition-wiz-2026-03-11), [Google Cloud Press Corner](https://www.googlecloudpresscorner.com/2026-03-11-Google-Completes-Acquisition-of-Wiz), [Serrari Group(DOJ 승인)](https://serrarigroup.com/?p=34651)
- GFiber-Astound 합병: [Rallies.ai](https://rallies.ai/news/alphabet-completes-32b-wiz-acquisition-and-merges-google-fiber-with-astound)
- Apple Gemini Siri 계약: [The Register](https://www.theregister.com/2026/01/12/apple_taps_google_gemini_siri/), [Android Authority](https://www.androidauthority.com/apple-siri-google-gemini-deal-3631890)
- 검색 소송 구제책: [Outlook Business](https://www.outlookbusiness.com/technology/google-keeps-chrome-android-intact-as-judge-orders-search-data-access-for-rivals-ends-some-exclusive-tie-ups), [TechPolicy.Press](https://techpolicy.press/search-remedies-in-google-antitrust-case-can-work-even-if-company-stays-on-top)
- 광고기술 구제책: [JOPR](https://jopr.org/news/detail/google-keeps-adtech-business), [PYMNTS](https://www.pymnts.com/cpi-posts/google-dodges-ad-tech-breakup-as-judge-imposes-six-year-oversight/), [Silicon UK](https://www.silicon.co.uk/e-regulation/legal/google-adtech-ruling-631352/amp)
- Gemini 3·2025년 11월 랠리: [Motley Fool](https://www.fool.com/investing/2025/11/28/magnificent-seven-stocks-buy-2026-alphabet), [Nasdaq](https://www.nasdaq.com/articles/alphabet-stock-jumped-139-november-whats-next)

</details>

<details>
<summary>2. 주력 산업</summary>

- Q3 2026 실적: [Verdict](https://www.verdict.co.uk/?p=404597), [Unite.AI(8-K 요약)](https://www.unite.ai/?p=496723), [9to5Google](https://9to5google.com/2026/10/28/alphabet-q3-2)
- 검색 질의 성장: [Let's Data Science](https://letsdatascience.com/news/alphabet-says-ai-drives-highest-search-query-growth-in-five-b90f4816)
- 경쟁사 성장률 비교: [CoinCentral](https://coincentral.com/?p=216112)

</details>

<details>
<summary>3. 향후 계획</summary>

- capex·백로그: [Zacks](https://www.zacks.com/stock/news/3023048/%7Bhttps:/www.zackstrade.com/2019-1-dollar%7D), [FourWeekMBA(Q3)](https://fourweekmba.com/ai-google-cloud-revenue-doubles-to-30-7b-as-capex-hits-51-4b/), [Luminix](https://www.useluminix.com/reports/industry-analysis/hyperscaler-capex-q3-2026/source/1), [AI Weekly](https://aiweekly.co/alerts/alphabet-posts-1276b-q3-with-google-cloud-up-103-to-307b-as-2027-capex-set-to)
- Q2 2026 실적·capex 상향: [Saanya Ojha](https://saanyaojha.substack.com/p/beat-build-bleed)
- 구매 약정: [FourWeekMBA](https://fourweekmba.com/ai-googles-commitments-hit-924b-1-65x-its-cloud-backlog/), [Let's Data Science](https://letsdatascience.com/news/alphabet-filing-shows-computing-and-data-centre-commitments-56513fbc)
- Waymo: [eWeek](https://www.eweek.com/news/waymo-16-billion-robotaxi-expansion-2026/), [TTNews](https://www.ttnews.com/articles/waymo-eyes-1-million-rides), [TechCentral](https://www.techcentral.ie/waymo-robot-taxis-now-running-in-10-us-cities/), [Noqta](https://noqta.tn/en/news/waymo-500k-weekly-rides-robotaxi-10-cities-2026), [Electrek](https://electrek.co/2026/07/08/waymo-driverless-las-vegas-four-new-cities/)

</details>

<details>
<summary>4. 다른 기업과의 계약 관계</summary>

- Anthropic TPU: [SCMP](https://www.scmp.com/tech/big-tech/article/3330143/google-anthropic-unveil-cloud-deal-worth-tens-billions-dollars), [Data Center Frontier](https://www.datacenterfrontier.com/machine-learning/article/55335703/inside-anthropics-multi-cloud-ai-factory), [Constellation Research](https://www.constellationr.com/insights/news/anthropic-inks-deal-google-broadcom-tpu-capacity)
- Meta TPU(보도): [SiliconANGLE](https://siliconangle.com/2026/02/26/google-meta-reportedly-strike-new-multibillion-dollar-ai-chip-deal/)
- Apple Gemini 금액(보도): [Let's Data Science](https://letsdatascience.com/blog/apple-partners-with-google-to-power-siri-the-gemini-era-of-apple-intelligence-begins)
- TPU 고객(Apple·Citadel 등): [Let's Data Science](https://letsdatascience.com/blog/google-cloud-doubled-alphabet-burned-9-billion-cash)

</details>

<details>
<summary>5. 주가에 영향을 미칠만한 요인</summary>

- 실적 후 주가: [SiliconANGLE](https://siliconangle.com/?p=852340), [Techloy](https://www.techloy.com/google-stock-down-alphabet-q3-earnings/), [Beinsure](https://beinsure.com/news/alphabet-googl-stock-drops-as-q3-earnings-miss-revenue/), [InvestingLive](https://investinglive.com/stocks/alphabet-q3-google-cloud-revenue-jumps-103-but-search-and-ad-sales-miss-forecasts/)
- 검색 둔화 원인: [Stocktwits](https://stocktwits.com/news-articles/markets/equity/is-google-losing-search-momentum-to-ai-analysts-weigh-in-as-management-blames-fx-fifa-world-cup/cZUQawrR9bE)
- 주가·지표: [Fox Business GOOGL](https://www.foxbusiness.com/quote?stockTicker=googl), [Fox Business GOOG](https://www.foxbusiness.com/quote?stockTicker=GOOG), [Trefis](https://www.trefis.com/data/companies/GOOGL?from=section_ticker), [StockAnalysis](https://stockanalysis.com/stocks/googl/?ksid=3031576619)
- 11/9 TPU 반등: [TradingKey](https://www.tradingkey.com/news/market-movers/262296445-market-movers-googl-20261109)
- 뉴스 헤드라인(말레이시아·Golden Dome): [MarketBeat](https://www.marketbeat.com/instant-alerts/zacks-research-downgrades-alphabet-nasdaqgoogl-to-hold-2026-08-13/)

</details>

<details>
<summary>6. 추가로 공부해야 할 내용</summary>

- 광고기술 판결 심층: [TechPolicy.Press](https://techpolicy.press/a-deep-dive-into-the-antitrust-remedies-that-spared-googles-ad-tech-business), [Everything PR](https://everything-pr.com/google-ad-tech-antitrust-remedies)
- 하이퍼스케일러 capex 비교: [Luminix](https://www.useluminix.com/reports/industry-analysis/hyperscaler-capex-q3-2026/source/1)
- 1차 자료(직접 확인 필요): Alphabet Q3 2026 8-K(Exhibit 99.1), 10-Q(2026-10-29 제출), 실적 콜 녹취(2026-10-28), 2025 10-K, DEF 14A

</details>
