# Oracle (2026.12.16)

Oracle의 FY27 2분기(2026-09\~11) 매출은 \$220.9억으로 38% 늘었고, OCI 매출은 \$100억으로 146% 늘어 컨센서스를 넘었습니다. 그런데 같은 분기 FCF는 -\$244억이었고, 5년 CDS는 12월 4일 사상 최고 384.87bp를 찍었습니다. 주가는 2026년 최고 종가 \$248.15(6/1)에서 12월 15일 \$108.32까지 내려왔습니다. 실적보다 신용과 자금 조달이 방향을 정하는 이 회사를 나중에 다시 꺼내 볼 수 있도록 정리해 둡니다.

> 🎯 <b>핵심 한 줄:</b> 매출 +38%, OCI +146%, RPO \$6,380억으로 AI 인프라 수요는 강합니다. 하지만 분기 FCF -\$244억, S&P BBB-(정크 바로 위), CDS 385bp, <b>S&P가 RPO의 "roughly half"로 본 OpenAI 집중(2차)</b>이 주가를 누르고 있습니다. <b>2027년 3월 FY27 Q3에서 RPO가 \$6,640억 위로 회복하는지, FY27 하반기 FCF 약 -\$50억 가이던스를 지키는지, 신용등급이 버티는지</b>가 다음 방향을 정할 변수입니다.

> 📐 <b>읽는 순서:</b> ① 어떤 회사인가 → ② 무엇으로 돈을 버나 → ③ 숫자로 보기 → ④ 누구와 계약했나 → ⑤ 향후 계획 → ⑥ 주가와 밸류에이션 → ⑦ 강세 논리 → ⑧ 약세 논리 → ⑨ 체크포인트 → 나의 대응
>
> 표기 메모: Oracle 회계연도는 5월 31일에 끝납니다. 2026년 12월 발표분은 FY27 Q2이고, FY26 Q2는 2025-12-10에 발표됐습니다. 본문은 회사 표기를 따릅니다.

---

## 🏭 ① Oracle은 어떤 회사인가요?

1977년 Larry Ellison, Bob Miner, Ed Oates가 Software Development Laboratories(SDL)로 세운 관계형 데이터베이스 회사입니다. 1979년 Relational Software, 1982년 Oracle Systems를 거쳐 Oracle Corporation이 됐습니다. 제품명은 CIA 프로젝트명 "Oracle"에서 따왔습니다. 이후 PeopleSoft, Siebel, Sun, NetSuite, Cerner를 인수해 애플리케이션 회사가 됐고, 2016년부터 OCI 클라우드를 키웠습니다. 2024년부터는 OpenAI Stargate를 중심으로 AI 데이터센터를 짓고 있습니다. 2020년 본사를 텍사스 Austin으로 옮겼습니다.

쉽게 말하면, 지금의 Oracle은 <b>"오래된 데이터베이스 임대료로 신용을 쌓은 집주인이, 그 신용으로 돈을 빌려 AI 회사들에 GPU 아파트를 대규모로 짓고 있는 상황"</b>입니다. 세입자(OpenAI 등)가 월세를 제때 내면 큰 수익이 되지만, 공사비를 빌린 돈으로 대고 있어 금리와 신용등급에 매우 민감합니다.

| 시기 | 사건 | 의미 | 출처 성격 |
| --- | --- | --- | --- |
| 1977 | Ellison·Miner·Oates가 SDL 창업 | 관계형 DB 상용화 | 2차 |
| 1986-03-12 | NASDAQ 상장(Microsoft보다 하루 빠름). 210만 주, 주당 \$15, 약 \$3,150만 조달. 첫날 종가 약 \$20.75(일부 \$20). 상장 시 가치 약 \$2.7억, Ellison 지분 약 39% | 누적 분할 배수 324배 | 2차 |
| 1990 | 매출 조기 인식 문제로 실적 두 차례 재작성. FY1990 매출이 \$5,000만 넘게 줄어 \$9.16억, 첫 분기 적자, FY1991 연간 적자 \$1,240만, 약 400명 감원, CFO 사임. 주가 \$28.125(1990-03) → \$6.875(1990-09-17, 비조정) | 첫 대형 위기 | 1차(SEC)·2차 |
| 1993 | 증권 집단소송 \$2,325만 합의. SEC v. Oracle Systems(1993-10-01) 민사벌금 \$10만과 금지명령 | | 1차(SEC) |
| 2005\~2022 | PeopleSoft(2005, 약 \$103억), Siebel(2006, 약 \$58.5억), Sun(2010, 약 \$74억), NetSuite(2016, 약 \$93억), Cerner(2022, 약 \$283억) 인수 | 애플리케이션·하드웨어·헬스케어 확장(인수가 개략치) | 2차 |
| 2016\~ | Gen2 OCI, Clay Magouyrk(AWS 출신)가 설계 주도 | 클라우드 전환 | 1차 |
| 2025-06-30 | 8-K: FY28부터 연 \$300억 이상 매출 기여 예상 대형 클라우드 계약 공시 | 이후 OpenAI 건으로 보도(2차) | 1차·2차 |
| 2025-09-09 | FY26 Q1: RPO \$4,550억(+359%). OCI 경로 FY26 \$180억 → FY27 \$320억 → FY28 \$730억 → FY29 \$1,140억 → FY30 \$1,440억 | AI 인프라 회사로 재평가 | 1차 |
| 2025-09-10 | 하루 +36%(1992년 이후 최대), 시총 약 \$2,440억 증가, 사상 최고가 \$345.72. Ellison 일시 세계 1위 부자 | 정점 | 2차 |
| 2025-09-10 | WSJ: OpenAI가 약 5년간 \$3,000억 규모 컴퓨팅 구매, 2027년 시작, 4.5GW | | 2차 |
| 2025-09 | 회사채 \$180억 점보 발행 | | 2차 |
| 2025-09-22 | Safra Catz CEO 퇴임(Executive Vice Chair), Clay Magouyrk·Mike Sicilia 공동 CEO | 경영진 교체 | 1차(DEF 14A) |
| 2025-10 | Vantage 텍사스·위스콘신 캠퍼스 \$380억 은행단 대출(JPMorgan·MUFG 주관) | 프로젝트 금융 | 2차 |
| 2025-12-10 | FY26 Q2: RPO \$5,230억(+438%), 매출 \$161억(컨센서스 소폭 하회), FCF -\$100억, FY26 capex \$350억 → \$500억 | 다음 날 약 -11%(2차) | 1차·2차 |
| 2026-01 | 대규모 추가 차입 필요성을 숨겼다는 채권자 소송 | | 2차(Reuters) |
| 2026-01-22 | TikTok USDS 합작 종결: Oracle 15%(Silver Lake·MGX 각 15%, ByteDance 19.9%), 장부가 약 \$22억 | | 1차(10-Q) |
| 2026-02-01\~05 | 2026년 \$450억\~500억 조달 계획. 02-02 8개 트랜치 \$250억 채권, 02-05 6.50% 의무전환우선주 \$50억, ATM \$200억 | 대규모 자금 조달 | 1차 |
| 2026-03-10 | FY26 Q3: 매출 \$172억(+22%), RPO \$5,530억, FY27 매출 가이던스 \$900억으로 상향 | | 1차 |
| 2026-06-10 | FY26 Q4·연간: FY26 매출 \$674억(+17%), RPO \$6,380억, OCF \$320억 | 6월 주가 -35.1%, 1990년 이후 최악의 달(2차) | 1차·2차 |
| 2026-07-09 | S&P BBB → BBB-(단기 A-2 → A-3), OpenAI를 "key credit risk"로 지목 | 정크 바로 위 | 2차 |
| 2026-08 | Michael Burry 숏 포지션 확대 보도 | ⚠️ 미확인 성격 | 2차 |
| 2026-09-10 | FY27 Q1: 매출 \$193억(+30%), OCI \$74억(+121%), RPO \$6,640억(사상 최고). ATM \$200억(1.41억 주) 완료 | | 1차 |
| 2026-09-21 | 위임장 기준일: Ellison 11.58억 주(38.2%), 담보 4.13억 주 | | 1차(DEF 14A) |
| 2026-10-28 | Investor Day: FY30 매출 \$2,250억 이상, EPS \$21 이상, FY29 FCF \$300억 이상 | 주가 +10.73% | 1차 |
| 2026-11-02\~04 | 보통주 8,620만 주(주당 \$116, 약 \$100억) + 선순위채 \$100억 | 추가 조달 | 2차 |
| 2026-11-19 | 상무부 BIS 잠정최종규정(첨단 반도체 원격 접근 제한) | 일부 계약 RPO 제외 | 2차 |
| 2026-11-20 | 회사 성명: "OpenAI 계약 이행에 필요한 자금 전액 확보" | 11-23 주가 +12.34% | 1차 |
| 2026-12-04 | WSJ: OpenAI가 내부 4분기 매출 목표를 약 20% 하회(Reuters 요약). 주가 -9.44% \$97.52, CDS 384.87bp(하루 +21.27bp) | 신용 경색 | 2차 |
| 2026-12-14 | FY27 Q2: 매출 \$221억(+38%), RPO \$6,380억, Abilene 1GW급 캠퍼스 완공 | | 1차 |
| 2026-12-15 | 실적 반응 +9.86%, \$108.32 | | 2차 |

| 위기·분쟁 | 내용 | 결과/상태 |
| --- | --- | --- |
| 1990 회계 문제 | 매출 조기 인식, 실적 재작성, 첫 적자 | 감원·CFO 사임 후 회복 |
| 1993 소송·SEC | 집단소송 \$2,325만 합의, SEC 민사벌금 \$10만 | 종결 |
| 2026-01 채권자 소송 | 추가 차입 필요성 은폐 주장 | 계류(2차) |
| 2026-08 공매도 | Burry 숏 확대 보도 | ⚠️ 미확인 성격 |
| 2026 신용 | S&P BBB-(2026-07-09), Moody's Baa2 부정적, CDS 사상 최고 384.87bp(2026-12-04) | 진행 중 |

| 지배구조 항목 | 내용 |
| --- | --- |
| 경영진 | Larry Ellison(회장 겸 CTO, 82세), 공동 CEO Clay Magouyrk·Mike Sicilia, CFO Hilary Maxson, Executive Vice Chair Safra Catz |
| Ellison 지분 | 1,158,375,174주, 38.2%(DEF 14A, 2026-09-21) |
| 담보 | 4.13억 주를 개인 대출 담보로 제공(2024년 2.77억 → 2025년 3.46억 → 4.13억), 보유분의 35.7%(제 산술). 회사는 마진 계좌가 아니며 헤지 목적이 아니라고 설명 |
| 내부자 매도 | Catz가 2025년 상반기 1분기 \$7.06억, 2분기 \$18.3억, 합계 \$25억 매도(10b5-1, 미국 내부자 매도 1위, Bloomberg 2차). Ellison은 2026년 9월 매도 계획 취소(2차) |
| 주식보상 | FY27 Q2 \$11.4억, 상반기 \$22.67억(매출의 약 5.5%, 제 산술). Sicilia 공동 CEO 승진 시 \$1억 규모 스톡옵션 |
| 희석 | 희석 주식수 30.92억 주(Q2, 전년 대비 +6%), Q3 가정 31.5억 주 |
| 배당 | 분기 \$0.50, FY26 보통주 배당 총 \$57억. 다음 기준일 2027-01-08, 지급일 2027-01-25. 우선주 배당 분기 약 \$8,100만 |
| 자사주 | 자본 배분 우선순위가 투자등급 유지 → 배당 → 성장 투자 순이라 사실상 후순위 |

> 🤔 <b>지배구조 메모:</b> 82세 창업자가 지분 38.2%를 가진 회사이고, 그중 약 1/3이 개인 대출 담보로 잡혀 있습니다. 주가가 급락하는 국면에서는 담보 문제가 시장 불안 요인이 될 수 있습니다. 또 2026년 한 해 동안 ATM·보통주·우선주로 희석 주식수가 6% 늘어, 과거의 "자사주로 주식 수를 줄이는 Oracle"과는 정반대 방향으로 가고 있습니다.

📰 참고: [FY27 Q2 실적 보도자료(SEC)](https://www.sec.gov/Archives/edgar/data/0001341439/000119312526495937/orcl-ex99_1.htm) · [2025 위임장(SEC)](https://www.sec.gov/Archives/edgar/data/1341439/000119312525220801/d72066ddef14a.htm) · [1993 SEC 다이제스트](https://www.sec.gov/news/digest/1993/dig100193.pdf) · [Ellison 담보 증가(Company Chronicle)](https://thecompanychronicle.com/story/ellison-pledged-oracle-shares-413-million-up-from-277-million-35-percent-of-stake-proxy) · [공동 CEO(SiliconANGLE)](https://siliconangle.com/2025/09/22/oracle-appoints-clay-magouyrk-mike-sicilia-co-ceos-amid-ai-growth/)

---

## 🛠️ ② 무엇으로 돈을 버나요?

<b>부문별 매출(FY27 Q2, 2026-11-30 종료)</b>

| 부문 | 매출 | 전년 대비 | 비중 | 해석 |
| --- | --- | --- | --- | --- |
| 클라우드 합계(IaaS+SaaS) | \$143.3억 | +80% | 65% | 성장 엔진 |
| └ OCI(IaaS) | \$100억 | +146% | 45% | AI GPU 임대가 주도 |
| └ SaaS(Fusion·NetSuite 등) | \$43억 | +10% | 19% | 안정적 성장 |
| 소프트웨어(라이선스·지원) | \$56.4억 | -4% | 26% | 고마진 캐시카우, 클라우드로 이전되며 감소 |
| 하드웨어 | \$7.2억 | -7% | 3% | 축소 |
| 서비스 | \$14.0억 | -2% | 6% | 정체 |
| <b>합계</b> | <b>\$220.9억</b> | <b>+38%</b> | 100% | |

연간(FY26, 2026-05-31 종료): 매출 \$674억(+17%), 클라우드 \$340억(+39%), SaaS \$159억(+11%).

<b>OCI 매출 궤적</b>

| 분기 | OCI 매출 | 전년 대비 |
| --- | --- | --- |
| FY26 Q1(2025-08) | \$33억 | +55% |
| FY26 Q3(2026-02) | \$49억 | +84% |
| FY26 Q4(2026-05) | \$58억 | +93% |
| FY27 Q1(2026-08) | \$74억 | +121% |
| FY27 Q2(2026-11) | \$100억 | +146% |

- FY27 상반기 OCI 매출은 \$174억입니다.
- 2025-09에 제시한 FY27 OCI 목표 \$320억은 하반기에 분기당 약 \$73억만 나와도 달성돼, 초과 달성 경로에 있습니다(제 산술).
- 성장이 가속하는 것은 용량을 일정보다 빨리 인도했기 때문입니다. Abilene 캠퍼스가 조기 완공됐습니다.

<b>단위경제성</b>

| 지표 | FY26 Q2 | FY27 Q2 | 해석 |
| --- | --- | --- | --- |
| 클라우드·SW 비용/매출 | 25% | 35% | 인프라 비용 급증, 매출총이익률 희석 |
| 클라우드+SW 매출총이익률(제 산술) | 약 71% | 약 61% | GPU 임대 비중 상승 |
| non-GAAP 영업이익률 | 42% | 42% | 판관비 -15%로 상쇄 |
| GAAP 영업이익률 | 29% | 34% | 무형자산 상각 감소 |
| 이자비용 | \$10.6억 | \$15.3억(+45%) | 연환산 약 \$61억(제 산술) |

- <b>GPU 임대 수익성(2차):</b> The Information은 2025-10-07 내부 문서를 근거로 다음과 같이 보도했습니다(CNBC·Morningstar 인용).
  - 2025년 8월 종료 분기에 Nvidia GPU 임대 매출은 약 \$9억, 매출총이익은 \$1.25억이었습니다(매출 \$1당 14센트).
  - 같은 분기 Blackwell 임대에서는 약 \$1억 손실이 났습니다.
  - 회사는 2025-10에 AI 인프라 매출총이익률 목표를 약 35%로 제시했습니다(2차).
- <b>회사 측 반박 근거:</b> Microsoft가 갱신하지 않은 Bing용 GPU 클러스터를 기존보다 12% 높은 가격에 재임대했고, 반환 6.5시간 만에 새 고객에게 넘겼다고 FY27 Q2 콜에서 밝혔습니다. GPU 가동률은 98%라고 했습니다(2차). 다만 사례 1건이라 일반화하기는 어렵습니다.

<b>자산·설비</b>

| 사이트 | 개발사·파트너 | 용량 | 상태(2026-12-14 콜 기준) |
| --- | --- | --- | --- |
| Abilene, TX(Stargate I) | Crusoe·Blue Owl·Primary Digital | 1.2GW 계획, IT 부하 832MW, GB200 45.5만 개(2차) | <b>완공·인도 완료</b>(일정보다 앞당김) |
| Shackelford County, TX(Frontier) | Vantage | 1.4GW, 10개 동(2차) | 인허가 완료, <b>2027년 1월 인도 시작</b> |
| Saline Township, MI | Related Digital, Blackstone 계열 자금 | 1GW 이상 | 인허가 완료, <b>2027년 여름 인도 시작</b> |
| Port Washington, WI | Vantage | 미공개 | 승인 대기, 인도 일정 미제시 |
| Doña Ana County, NM(Project Jupiter) | STACK/Blue Owl | 미공개 | 승인 대기, 가스관 6개월 지연 보도(2차) |

- <b>규모:</b> OpenAI 계약은 최대 4.5GW입니다(2025-07 OpenAI 발표, 2차). FY27 Q1 한 분기에 신규 용량 850MW를 인도했고, FY26 Q4 이후 GPU 30만 개 이상을 인도했습니다(8-K).
- <b>자산:</b> 유형자산 순액은 2026-05-31 \$1,000억에서 2026-11-30 \$1,528억으로 6개월 만에 53% 늘었습니다. 운용리스 사용권자산은 \$417억입니다.
- <b>멀티클라우드:</b> Azure·AWS·Google Cloud 안에서 Oracle Database를 제공합니다. 이 매출은 FY26 Q1에 +1,529%, Q3에 +531% 늘었습니다. 2026-12에는 Google과 쌍방향 계약을 맺었습니다. OCI에서 Google TPU를 제공하고, Google은 Gemini용으로 OCI GPU를 임차합니다.

> 💡 <b>고마진 DB에서 저마진 GPU 임대로:</b> 라이선스·지원(매출총이익률이 매우 높은 사업)은 줄고, 마진이 낮은 GPU 임대가 매출의 절반 가까이를 차지해 가고 있습니다. 그래서 매출은 38% 늘어도 매출총이익률은 약 10%p 내려갔습니다(제 산술). 영업이익률 42%를 지킨 것은 판관비 절감 덕분입니다. 앞으로는 GPU 임대 마진이 회사 목표(약 35%)에 실제로 도달하는지가 이익의 질을 정합니다.

<b>경쟁 구도</b>

| 구분 | Oracle OCI | AWS | Azure | GCP | CoreWeave |
| --- | --- | --- | --- | --- | --- |
| AI 인프라 모델 | 대형 AI 랩 전용 클러스터 임대 + DB·SaaS 결합 | 범용 클라우드, 자체 칩(Trainium) | OpenAI 전략 파트너, 범용 | 자체 TPU, Gemini | GPU 전문 네오클라우드 |
| capex 조달 | 차입·지분·고객 선수금·벤더 금융 | 영업현금 중심 | 영업현금 중심 | 영업현금 중심 | 차입 의존도 높음 |
| 신용등급 | BBB-/Baa2(부정적) | AA급(모회사) | AAA급(모회사) | AA급(모회사) | 투기등급 |
| 고객 집중 | 높음(S&P: OpenAI가 RPO의 "roughly half", 2차) | 낮음 | 중간 | 낮음 | 높음 |
| 차별점 | DB 고착성, 멀티클라우드, 빠른 구축 | 규모 | 기업 고객 기반 | 칩 내재화 | 속도·GPU 전문성 |

Oracle은 하이퍼스케일러와 네오클라우드의 중간에 있습니다. 사업 모델과 신용 위험은 CoreWeave 쪽에 가깝고, 고객 기반과 DB 해자는 하이퍼스케일러 쪽에 가깝습니다(제 판단). 실적 다음 날 CoreWeave·Nebius가 함께 오른 것처럼, 시장도 Oracle을 점점 네오클라우드처럼 거래하고 있습니다.

📰 참고: [FY27 Q2 보도자료(SEC)](https://www.sec.gov/Archives/edgar/data/0001341439/000119312526495937/orcl-ex99_1.htm) · [FY27 Q2 분석(456x Research)](https://456xresearch.substack.com/p/oracle-oci-146-burns-244b-fcf-456x) · [Microsoft GPU 재임대(TechCrunch)](https://techcrunch.com/2026/12/14/oracle-said-it-immediately-sold-microsofts-abandoned-gpus/) · [Abilene 832MW(Tech Times)](https://www.techtimes.com/articles/332592/20261215/oracle-says-abilene-data-center-done-server-load-832-mw-under-one-gigawatt.htm) · [5개 사이트 현황(FourWeekMBA)](https://fourweekmba.com/ai-oracle-finished-1-of-5-openai-sites-2-still-have-no-date/) · [Google·Meta 계약(Quartz)](https://qz.com/oracle-backlog-and-the-big-contracts-behind-it-from-openai-to-google-and-meta)

---

## 📊 ③ 숫자로 보는 Oracle

| 지표(FY27 Q2, 2026-12-14 발표) | 실적 | 컨센서스·비교 | 판정 |
| --- | --- | --- | --- |
| 매출 | \$220.9억(+38%) | \$213.1억(Zacks, 10명), 회사 가이던스 +30\~34% | 상회(가이던스 대비 약 \$10억 초과) |
| non-GAAP EPS | \$2.04 | \$1.89(2차), 가이던스 \$1.85\~1.93 | 상회. Ampere 일회성 포함 전년 \$2.26 대비 -10% |
| GAAP EPS | \$1.58 | 전년 \$2.10 | 일회성 이익 소멸 |
| RPO | \$6,380억 | 직전 분기 \$6,640억, 시장 기대 약 \$6,920억(2차) | <b>하회</b>(규제로 계약 제외) |
| 12개월 내 인식 RPO | 15% | - | 약 \$957억(제 산술) |
| capex | \$308억 | \$202억(Bloomberg, 2차) | 크게 상회(조기 집행) |
| 영업현금흐름 | \$64억(+210%) | - | |
| FCF | <b>-\$244억</b> | - | 분기 기준 사상 최대 유출 |

- <b>RPO 감소 설명(CFO Maxson):</b> 2026-11-19 상무부 규정으로 일부 계약을 해지하거나 RPO에서 뺐습니다. 제외분의 과반은 분기 중 "유사하거나 더 나은 조건"으로 다시 채웠고, 나머지는 12월 첫 몇 주에 신규 계약으로 메웠다고 밝혔습니다. 12월 계약분은 \$6,380억에 들어 있지 않습니다.
- <b>제외 규모:</b> 회사는 밝히지 않았습니다. 애널리스트 DiFucci는 제외가 없었다면 약 \$6,870억이었을 것으로 추정했습니다(약 \$490억 제외, 2차 추정).
- ⚠️ <b>미확인 보도:</b> 10-Q에 고객 선수금 \$133억 환불이 기재됐다는 단일 2차 보도가 있습니다. 해당 고객이 중국계라는 관측도 미확인입니다.

<b>가이던스 변화</b>

| 발표일 | 항목 | 내용 |
| --- | --- | --- |
| 2025-09-09 | FY26 capex | 약 \$350억 |
| 2025-12-10 | FY26 capex | \$500억(+\$150억), 매출 \$670억 유지 |
| 2026-03-10 | FY27 매출 | \$900억으로 상향 |
| 2026-06-10 | FY27 | 매출 \$900억 확인, EPS \$8.05. FY26 실제 capex \$557억(2차) |
| 2026-09-10 | FY27 | 매출 \$900억 이상, EPS \$8.10, capex \$900억\~950억, 순현금 capex \$700억 이하 |
| 2026-10-28 | 중장기(Investor Day) | FY30 매출 \$2,250억 이상(FY26\~30 연평균 35% 이상), non-GAAP 영업이익률 40% 이상, EPS \$21 이상. FCF 흑자 전환 FY28 하반기, FY29 FCF \$300억 이상. FY30까지 추가 외부 조달 상한 \$200억 |
| 2026-12-14 | <b>FY27·Q3</b> | <b>FY27 매출 \$900억 초과, EPS \$8.10 초과, capex 재확인, 하반기 FCF 약 -\$50억. Q3 매출 +36\~40%, 클라우드 +75\~81%, EPS \$2.03\~2.11</b> |

<b>FCF 흐름</b>

| 기간 | 영업현금흐름 | capex | FCF |
| --- | --- | --- | --- |
| FY26 Q2 | \$21억 | \$120억 | -\$100억 |
| FY26 연간 | \$320억 | \$557억(2차) | -\$237억(제 산술, 보도치와 일치) |
| FY27 Q1 | - | \$280억(순현금 capex \$180억) | -\$50억 |
| FY27 Q2 | \$64억 | \$308억 | -\$244억 |
| FY27 하반기(가이던스) | - | - | 약 -\$50억 |
| FY28 하반기 | - | - | 흑자 전환 목표 |
| FY29 | - | - | \$300억 이상 목표 |

<b>재무상태</b>

| 항목 | 2026-11-30 | 2026-05-31 |
| --- | --- | --- |
| 현금·유가증권 | \$347억 | \$319억 |
| 단기 차입 | \$99억 | \$72억 |
| 총차입금 | 약 \$1,350억(2차) | 약 \$1,300억(2차) |
| 유형자산 순액 | \$1,528억 | \$1,000억 |
| 총자산 | \$3,396억 | \$2,618억 |

| 신용평가사 | 등급/전망 | 트리거 |
| --- | --- | --- |
| S&P | BBB- / 안정적(2026-07-09 강등) | 부채/EBITDA 4.5배 지속 초과 시 추가 강등. S&P는 정점을 4.4배로 예상(2차) |
| Moody's | Baa2 / 부정적 | 중기 강등 가능성 |
| Fitch | BBB / 안정적 | EBITDA 레버리지 3.5배(리스 포함 4배) 지속 초과 시 부정적 조치(2차) |

회사는 FY29에 순부채/조정 EBITDA를 3.5배 아래로 낮추겠다고 밝혔습니다(2차).

> ❗ <b>가장 중요한 숫자:</b> FY27 Q2 FCF -\$244억은 고객 선수금과 벤더 금융이 반영되기 전 수치이고, 회사는 이를 "타이밍 효과"라고 설명합니다. 첫 검증은 FY27 하반기 FCF 약 -\$50억 가이던스입니다. S&P 등급이 한 단계만 더 내려가면 정크가 됩니다. 그러면 투자등급 채권 지수에서 빠지면서 조달 비용이 급등하고, 이것이 이 주식의 최대 꼬리위험입니다.

📰 참고: [FY27 Q2 실적(CNBC)](https://www.cnbc.com/2026/12/14/oracle-orcl-q2-earnings-report-2027.html) · [RPO 감소(Yahoo Finance)](https://finance.yahoo.com/markets/stocks/articles/oracle-backlog-just-shrank-26-132254581.html) · [현금 소진(Benzinga)](https://www.benzinga.com/trading-ideas/movers/26/12/64151032/oracles-ai-business-is-booming-but-its-24-4-billion-cash-burn-is-hard-to-ignore) · [Investor Day(Oracle IR)](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Investor-Day-2026-Accelerating-Value-Creation/default.aspx) · [신용 위험(Investing.com)](https://www.investing.com/analysis/oracles-credit-spread-says-what-its-earnings-wont-200693616) · [등급 도박(Global Banking & Finance)](https://www.globalbankingandfinance.com/analysis-oracle-corp-goes-high-stakes-ratings-gamble-ai/)

---

## 🤝 ④ 누구와 계약했나요?

| 상대방 | 내용 | 규모/조건 | 상태 | 확인 수준 |
| --- | --- | --- | --- | --- |
| <b>OpenAI</b>(Stargate) | 사이트 5곳(Abilene·Shackelford·Doña Ana·Port Washington·Saline). Abilene 이후 사이트는 고객 선수금·BYOH 구조로 보도 | WSJ: 약 5년 \$3,000억, 2027년 시작, 4.5GW(2차). 8-K(2025-06-30): FY28부터 연 \$300억 이상 기대 계약 | Abilene 완공. 2026-11-20 "필요 자금 전액 확보". S&P는 RPO의 "roughly half"이자 "key credit risk"로 분석(2차). OpenAI 내부 4분기 매출 목표 약 20% 하회 보도(2차) | 1차·2차 |
| <b>Meta</b> | GPU 10만 개 이상 제공(Muse 에이전트용) | 비공개. ⚠️ 2025년 약 \$200억 규모 보도(미확인) | FY26 Q2 RPO 증가분과 FY27 Q2 신규 \$420억 계약에 포함 | 1차·미확인 |
| <b>Google</b> | OCI에서 TPU 클러스터 제공, Google은 Gemini용 GPU 임차, Oracle은 Gemini 재판매 | 비공개(FY27 Q2 신규 \$420억의 일부) | 2026-12 신규 체결 | 1차 |
| <b>NVIDIA</b> | 고객(FY26 Q2 RPO 기여)이자 GPU 공급사 | 비공개. 벤더 금융 \$250억에 공급사 금융 포함 추정(제 추정) | 진행 | 1차·추정 |
| <b>AMD</b> | 2026년 자금 계획 발표문에 OCI 고객으로 명시. MI450 슈퍼클러스터 계약 보도 | 비공개 | 진행 | 1차·2차(원문 미확인) |
| <b>xAI</b> | 2026년 자금 계획 발표문에 OCI 고객으로 명시 | 비공개 | 진행 | 1차 |
| <b>Microsoft</b> | 3년 전 Bing용 대형 GPU 클러스터 | 비공개 | <b>갱신 안 함</b>, 12% 프리미엄 재임대 | 1차(콜) |
| <b>SoftBank</b> | Stargate 공동 주체. Ampere 지분 매각(세전 이익 \$27억). Lordstown·Milam은 SoftBank 주도로 Oracle과 무관 | | 매각 완료(FY26 Q2) | 1차 |
| <b>Crusoe / Blue Owl / Primary Digital</b> | Abilene 개발(Crusoe), Oracle 임차 | 프로젝트 자금 약 \$150억(2차) | 완공 | 2차 |
| <b>Vantage Data Centers</b> | 텍사스 \$232.5억 + 위스콘신 \$147.5억 은행단 대출 | \$380억, JPMorgan·MUFG 주관, 20여 곳 이상, SOFR+2.5%, 4년+연장, 비소구 | 2026-10 미배정분 \$10억 미만 | 2차 |
| <b>Blue Owl / STACK</b>(뉴멕시코) | 프로젝트 대출, Blue Owl 지분 투자 | \$180억 | 승인 대기·가스관 지연 | 2차 |
| <b>Related Digital / Blackstone</b>(미시간) | 캠퍼스 \$160억 + 장비 \$300억\~400억 | Blue Owl은 2025-12 참여 거절(FT) | 2026-04 자금 확보, 2026-06 착공 | 2차 |
| <b>TikTok USDS JV</b> | 미국 사용자 데이터·알고리즘 보안 호스팅, 이사회 1석 | 지분 15%, 장부가 약 \$22억 | 2026-01-22 종결 | 1차(10-Q) |
| <b>채권자</b> | 선순위 무담보. 2031년물 수익률 8.47%, 2036년물 8.91%(2026-12-04 최고) | FY26 \$430억 + FY27 \$100억 | 2026-01 채권자 소송 계류(2차) | 1차·2차 |
| <b>우선주 투자자</b> | 6.50% Series D 의무전환, 2029-01-15에 보통주 499.8\~624.8주/주로 전환 | \$50억 | 발행 완료 | 1차 |
| ⚠️ <b>중국 관련 고객(추정)</b> | 2026-11-19 BIS 규정으로 라이선스 필요, 유예 기한 약 2027-02-17 | 약 \$490억 제외 추정(애널리스트, 2차) | RPO에서 제외. 고객명·금액·\$133억 환불 모두 미확인 | 미확인 |

> ⚠️ <b>계약 쪽 리스크:</b> RPO \$6,380억의 상당 부분이 OpenAI 한 곳에 몰려 있고(S&P 분석, 2차), OpenAI는 매출 정체와 IPO 연기 보도가 나오고 있습니다. 데이터센터는 약 19년 리스로 빌리는데 고객 계약은 약 5년이라, 계약이 갱신되지 않으면 빈 건물 임대료를 Oracle이 떠안는 만기 불일치가 있습니다(S&P, 2차). Microsoft의 클러스터 미갱신과 재임대 사례는 이 위험이 실제로 일어날 수 있다는 것과 동시에, 아직은 재임대 수요가 있다는 것을 함께 보여 줍니다.

📰 참고: [OpenAI 자금 확보 성명(Oracle)](https://www.oracle.com/news/announcement/oracle-statement-2026-11-20/) · [\$380억 대출(Sherwood)](https://sherwood.news/tech/banks-prepare-record-usd38-billion-debt-financing-to-fund-oracle-tied-data/) · [TikTok 지분(CNBC)](https://www.cnbc.com/2026/03/11/oracle-tiktok-us-stake-outages.html) · [S&P 강등과 OpenAI(Medium)](https://medium.com/@fahey_james/oracle-just-got-downgraded-and-openai-is-the-reason-why-4c1841fae011) · [\$133억 환불 보도(Archyde)](https://www.archyde.com/oracle-to-refund-13-3-billion-after-us-restricts-chinese-ai-chip-access/) · [Stargate 사이트(LLM Pulse)](https://llmpulse.ai/blog/stargate-data-centers/)

---

## 🗺️ ⑤ 앞으로 무엇을 하려고 하나요?

| 구분 | 규모 | 비고 |
| --- | --- | --- |
| FY27 capex | \$900억\~950억 | 순현금 capex 약 \$700억 |
| 이연되는 선행 현금 | 약 \$1,100억 | 고객 선수금 \$400억, 고객 제공 하드웨어(BYOH) \$450억, 벤더 금융 \$250억. 모두 계약 완료라고 밝힘 |
| 자본 소요 절감 | 약 50% | Investor Day 제시. 처음 2년간 자체 자본 소요 \$180억으로 축소 |
| 회사채(FY26) | \$430억 | 2025-09 \$180억, 2026-02 \$250억(8개 트랜치, 2029\~2066년 만기, 쿠폰 4.55\~6.85%) |
| 주식·우선주 | FY26 \$50억, FY27 약 \$300억 | 의무전환우선주 \$50억, ATM \$200억, 보통주 \$100억(주당 \$116) |
| 회사채(FY27) | \$100억 | 2026-11, 5개 트랜치, 쿠폰 7.000\~8.650%(2차) |
| 프로젝트 파이낸싱 | \$380억 + \$180억 | 개발사 차입, Oracle 임차 |
| 리스 | 운용리스 사용권자산 \$417억 | 약 19년 리스 대 약 5년 계약 만기 불일치(S&P, 2차) |
| 추가 조달 상한 | FY30까지 \$200억 | 2026-11 발행으로 소진, 기존 부채 차환 제외 |
| 인도 일정 | Shackelford 2027-01, Saline 2027 여름 | 위스콘신·뉴멕시코 일정 없음 |

| 장기 목표 | 내용 |
| --- | --- |
| 2025-09-09 | FY30 OCI 매출 \$1,440억 경로, 대부분 이미 RPO에 반영(당시 CEO Catz) |
| 2025-10 애널리스트 미팅 | FY30 OCI \$1,660억, AI 인프라 매출총이익률 약 35%(2차). FY30 총매출 \$2,250억·EPS \$21도 이때 처음 제시된 것으로 보임 |
| 2026-10-28 Investor Day | 총매출 \$2,250억 이상, non-GAAP 영업이익률 40% 이상, EPS \$21 이상, FY29 FCF \$300억 이상 재확인. OCI 단독 FY30 목표는 이번 조사에서 최신 수치 미확인 |
| 지연 여부 | 회사 차원의 목표 하향은 없음. 5개 OpenAI 사이트 중 완공 1곳, 위스콘신·뉴멕시코는 일정 없음. 2025-12에 일부 사이트가 2028년으로 밀린다는 Bloomberg 보도가 있었으나 회사는 부인(2차) |

> 🤔 <b>자금 구조 읽는 법:</b> Oracle의 데이터센터 자금은 네 층입니다. ① Oracle 신용으로 빌리는 회사채, ② 개발사가 빌리고 Oracle 리스료로 갚는 프로젝트 금융, ③ 고객이 미리 내거나 GPU를 직접 가져오는 선수금·BYOH, ④ 공급사가 외상으로 깔아 주는 벤더 금융입니다. 회사는 ③과 ④로 자체 부담을 절반으로 줄였다고 말합니다. 대신 재무상태표 밖 약정(리스·공급사 금융)이 커지므로, 10-Q의 리스 약정 주석을 같이 봐야 전체 부담이 보입니다.

📰 참고: [Investor Day 녹취(StockAnalysis)](https://stockanalysis.com/stocks/orcl/transcripts/780561-investor-day-2026/) · [2026 자금 계획(Investing.com)](https://www.investing.com/news/stock-market-news/oracle-plans-to-raise-45-billion-to-50-billion-in-2026-4477731) · [2026-02 채권 FWP(SEC)](https://www.sec.gov/Archives/edgar/data/1341439/000119312526033882/d44245dfwp.htm) · [조달 구조(BTW Media)](https://btw.media/en/oracle-financing-stack-effective-conditional-break-points) · [은행 대출(Luminix)](https://www.useluminix.com/reports/industry-analysis/banks-ai-data-center-loans/source/1) · [FY27 Q1 보도자료(Oracle IR)](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Announces-Q1-Results-Driven-by-Triple-Digit-Growth-in-Cloud-Infrastructure-Revenues/default.aspx)

---

## 📉 ⑥ 주가와 밸류에이션

| 날짜 | 종가/변동 | 원인 |
| --- | --- | --- |
| 2026-06-01 | \$248.15 | 2026년 최고 종가, AI 소프트웨어 랠리 |
| 2026-06-11 | 약 -8.5\~-12.6% | FY26 Q4: capex \$557억, \$400억 조달 계획, 클라우드 매출 소폭 미달 |
| 2026-06-15 | \$192.64(약 +5%) | 금리 하락 반등 |
| 2026-07-15 | \$132.49 | S&P 강등(07-09), OpenAI IPO 2027년 연기 보도(2차) |
| 2026-08-14 | \$150.52(-3.76%) | 뉴멕시코 가스관 6개월 지연, Burry 숏 확대 보도(2차) |
| 2026-09-11 | \$150.28(-1.74%) | FY27 Q1 후 장중 +7.5% 갭 상승 뒤 반락 |
| 2026-10-15 | \$134.47(+3.00%) | 전일 -8.83% 후 반등 |
| 2026-10-28 | \$144.54(+10.73%) | Investor Day |
| 2026-11-02 | \$119.22(-8.76%) | \$200억 주식·채권 동시 발행 |
| 2026-11-20 | \$101.19(-8.48%) | AI 신용 우려, 주간 약 -19% |
| 2026-11-23 | \$113.68(+12.34%) | "OpenAI 계약 자금 전액 확보" 성명, AI 반도체 랠리 |
| <b>2026-12-04</b> | <b>\$97.52(-9.44%)</b> | OpenAI 매출 정체 보도, CDS 사상 최고 |
| 2026-12-14 | \$98.60(+1.46%) | 실적 발표일(장 마감 후) |
| <b>2026-12-15</b> | <b>\$108.32(+9.86%)</b> | FY27 Q2 실적 상회, 거래량 9,710만 주(3개월 평균의 약 2.7배) |

- 2025년 말 종가는 \$194.91로, 2026년 들어 -44.4%입니다(제 산술). 사상 최고가 \$345.72(2025-09) 대비로는 -69%입니다.
- 52주 범위는 \$92.27\~250.25입니다(StockAnalysis).
- 종가는 비조정 기준이고, 데이터 공급사마다 소폭 차이가 있습니다(예: 12-04 \$97.52 vs \$97.43).

| 지표(2026-12-15 종가 \$108.32, 제 산술) | 값 | 산식 |
| --- | --- | --- |
| 시가총액 | 약 \$3,380억 | 약 31.2억 주 × \$108.32 |
| 선행 P/E(FY27 non-GAAP) | 약 13.4배 | \$108.32 ÷ \$8.10 |
| 후행 P/E(GAAP) | 약 17배 | MarketBeat 15.46배(\$98.60 기준) 환산 |
| FY30 목표 EPS 기준 P/E | 약 5.2배 | \$108.32 ÷ \$21(목표 달성 가정, 낙관 시나리오) |
| EV | 약 \$4,380억 | 시총 + 순차입 약 \$1,000억(총차입 약 \$1,350억(2차) − 현금 \$347억) |
| EV / TTM non-GAAP 영업이익 | 약 13배 | TTM 약 \$334억 = FY26 \$289억 + FY27 상반기 \$175억 − FY26 상반기 \$130억(EV/EBITDA 대용) |
| 5년 CDS | 384.87bp(2026-12-04 사상 최고, Reuters·Markit) | 2026-10 초 약 151bp(2009년 이후 최고, 2차) → 2.5배 |
| 배당수익률 | 약 1.85% | \$2.00 ÷ \$108.32 |
| 공매도 | 5,126만 주, 유통주식의 2.62%, 커버 일수 1.31일(StockAnalysis, 2026-12-14) | |
| 베타(5년) | 1.81 | 일평균 변동폭 약 2.5%(2차) |
| 컨센서스 | 중앙값 \$205, 범위 \$100\~400(24\~25명, price-target.com). MarketBeat 평균 \$225.93(Moderate Buy), StockAnalysis \$209.93(Strong Buy) | |

<b>실적 전후 목표가 변경(2차)</b>

| 증권사 | 변경 | 의견 | 일자 |
| --- | --- | --- | --- |
| Citi | \$330 → \$270 | Buy | 2026-12-08 |
| Oppenheimer | \$275 → \$225 | Outperform | 2026-12-09 |
| Truist | 신규 \$150 | Buy | 2026-12-09 |
| TD Cowen | \$240 → \$180 | Buy | 2026-12-10 |
| Mizuho | \$320 → \$250 | Outperform | 2026-12-11 |
| Piper Sandler | \$225 → \$175 | Overweight | 2026-12-15 |
| Baird | \$215 → \$150 | Outperform | 2026-12-15 |
| BMO | \$195 → \$135 | 보도마다 Underperform/Outperform 엇갈림 | 2026-12-15 |
| UBS | \$250 → \$215 | Buy | 2026-12-15 |
| Stifel | \$200 → \$160 | Buy | 2026-12-15 |
| Citizens JMP | \$285 → \$205 | Market Outperform | 2026-12-15 |
| Freedom Broker | \$205 → \$190 | Buy | 2026-12-15 |
| 미상(CNBC 인용) | \$245 → \$200 | Buy | 2026-12-15 |
| RBC | \$100 유지 | Sector Perform | 2026-12-15 |
| Guggenheim | \$400 유지 | Buy | 2026-12-10 |
| KeyBanc | \$300 유지 | Overweight | 2026-12-15 |
| JPMorgan | \$200 유지 | Overweight | 2026-11-23 |

> 💡 <b>싼가, 비싼가?</b> 선행 P/E 약 13배, EV/영업이익 약 13배는 Oracle 역사에서도 낮은 편이고, FY30 목표(EPS \$21)가 맞다면 5배 수준입니다(제 산술). 즉 주식시장은 FY30 목표를 거의 믿지 않습니다. 반면 채권시장은 CDS 385bp로 투기등급에 가까운 위험을 매기고 있습니다. 주식이 싼 이유는 이익이 아니라 신용입니다. 실적이 컨센서스를 넘었는데 목표가가 일제히 내려간 것도, 셀사이드가 EPS보다 FCF·RPO·신용을 무겁게 보기 시작했다는 신호입니다.

<b>핵심 동인(중요도 순)</b>

1. <b>신용·조달 비용:</b> S&P 추가 강등 여부, CDS, 회사채 수익률. 정크로 떨어지면 주가 재평가
2. <b>OpenAI의 지불 능력:</b> 매출 성장, 2027년 IPO, 추가 자금 조달
3. <b>FCF 궤적:</b> FY27 하반기 약 -\$50억, FY28 하반기 흑자 전환
4. <b>RPO 순증과 다변화:</b> Google·Meta 등 비 OpenAI 계약 비중, 2027년 3월 RPO \$6,640억 회복 여부
5. <b>인도 속도:</b> Shackelford(2027-01), Saline(2027 여름), 위스콘신·뉴멕시코 인허가
6. <b>AI 인프라 업종 심리:</b> NVIDIA·CoreWeave·반도체와 동조화
7. <b>희석:</b> 2029-01 우선주 전환, 추가 주식 발행 가능성(상한 \$200억은 소진)

📰 참고: [ORCL 시세(StockAnalysis)](https://stockanalysis.com/stocks/orcl/) · [12/15 상승(GuruFocus)](https://www.gurufocus.com/news/9257357/why-is-oracle-orcl-stock-up-today-earnings-beat-cloud-growth-lift-shares) · [CDS 385bp(Dealroom)](https://dealroom.co/news/179191-oracle-debt-insurance-hits-record-385bp-as-openai-growth-stalls/) · [CDS·채권 최고(KELO)](https://kelo.com/2026/12/04/oracles-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high/) · [목표가(Benzinga)](https://www.benzinga.com/analyst-stock-ratings/price-target/26/12/64174898/oracle-posts-q2-beat-revenue-growth-accelerates-to-38) · [12/4 하락(Motley Fool)](https://www.fool.com/investing/2026/12/04/why-oracle-stock-is-falling-today/)

---

## 🟢 ⑦ 강세 논리(Bull case)

- <b>성장이 가속하고 있습니다.</b> 매출 +38%, OCI +146%, Q3 가이던스 매출 +36\~40%, 클라우드 +75\~81%.
- <b>실행력 확인.</b> Abilene 1GW급 캠퍼스 조기 완공, 한 분기 850MW 인도, FY27 OCI 목표 \$320억 초과 경로(제 산술).
- <b>GPU 수요 견조.</b> Microsoft 반납 클러스터를 6.5시간 만에 12% 프리미엄으로 재임대, 가동률 98%(2차).
- <b>고객 다변화 시작.</b> Google(TPU·Gemini), Meta, xAI, AMD가 OCI 고객으로 합류했습니다.
- <b>자금 구조 개선.</b> 선수금·BYOH·벤더 금융 약 \$1,100억으로 자체 자본 소요 약 50% 절감, "OpenAI 자금 전액 확보".
- <b>밸류에이션.</b> 선행 P/E 약 13배, FY30 목표 기준 약 5배(제 산술), 배당수익률 약 1.85%.

## 🔴 ⑧ 약세 논리(Bear case)

- <b>현금이 대량으로 빠져나가고 있습니다.</b> 분기 FCF -\$244억, 이자비용 +45%(연환산 약 \$61억, 제 산술).
- <b>신용 사다리 끝.</b> S&P BBB-, Moody's Baa2 부정적, CDS 385bp. 한 단계 더 내려가면 정크입니다.
- <b>OpenAI 집중.</b> S&P는 RPO의 "roughly half"로 분석했습니다(2차). OpenAI 매출 정체와 IPO 연기 보도가 있습니다.
- <b>RPO 첫 감소.</b> 규제로 \$6,640억 → \$6,380억. 유예 종료(약 2027-02-17) 후 추가 제외 가능성이 있습니다.
- <b>마진 희석과 만기 불일치.</b> 클라우드·SW 비용/매출 25% → 35%, 약 19년 리스 대 약 5년 계약.
- <b>희석과 지배구조.</b> 희석 주식수 +6%, 우선주 전환(2029-01), Ellison 담보 4.13억 주, 채권자 소송.

> ⚠️ <b>포트폴리오 관점:</b> MU·IREN·SOXL·TQQQ는 이미 AI capex 사이클에 크게 노출돼 있습니다. ORCL은 이 위험을 분산하지 않고, 같은 사이클 위험에 신용 위험을 더하는 자산입니다(베타 1.81). 특히 IREN과는 "GPU를 빌려주는 사업"이라는 같은 경제학을 공유하므로, AI 인프라 심리가 꺾이는 날 함께 크게 빠질 가능성이 높습니다.

📰 참고: [Abilene 완공·사이트 일정(FourWeekMBA)](https://fourweekmba.com/ai-oracle-finished-1-of-5-openai-sites-2-still-have-no-date/) · [12% 재임대(247 Wall St.)](https://247wallst.com/investing/2026/12/15/microsoft-walked-away-from-an-oracle-gpu-cluster-oracle-resold-it-for-12-more-within-hours/) · [투자자 관점(CycleDesk)](https://cycledesk.substack.com/p/oracle-orcl-when-an-equity-story) · [Bloomberg 지출 우려](https://www.bloomberg.com/news/articles/2026-07-16/oracle-risks-falling-behind-in-ai-race-as-spending-binge-bites) · [2001년 이후 최악의 해(Motley Fool)](https://www.fool.com/investing/2026/11/09/oracle-stock-is-on-pace-for-its-worst-year-since-2001-here-s-what-followed-its-only-2-worse-years/)

---

## 🔭 ⑨ 앞으로 지켜볼 것들

| 시점 | 이벤트 | 체크 포인트 |
| --- | --- | --- |
| 2027-01-08 / 01-25 | 배당 기준일 / 지급일 | 배당 유지 |
| 2027-01 | Shackelford 인도 시작 | 일정 준수 |
| 2027-02-17 전후 | BIS 규정 90일 유예 종료 | 추가 계약 제외 여부 |
| 2027-03 중순(⚠️ 예상) | FY27 Q3 실적 | RPO 회복, 매출 +36\~40%, FCF |
| 2027 상반기 | OpenAI 자금 조달·IPO 관련 보도 | 지불 능력 |
| 2027 여름 | Saline(미시간) 인도 시작 | 일정 |
| 2027-06(⚠️ 예상) | FY27 Q4·연간, FY28 가이던스 | FY28 capex 정점 확인 |
| 수시 | S&P·Moody's 리뷰 | 등급·전망 |
| 2029-01-15 | 의무전환우선주 전환 | 약 0.25억\~0.31억 주 희석(제 산술) |

<b>분기마다 볼 지표</b>

| 지표 | 최근값(FY27 Q2) | 경고 신호 |
| --- | --- | --- |
| 총매출 성장률 | +38% | 가이던스 하단 미달 |
| OCI 매출·성장률 | \$100억, +146% | 전분기 대비 성장 둔화 |
| RPO / 순증 | \$6,380억 / -\$260억 QoQ | 2분기 연속 감소 |
| 12개월 내 인식 RPO 비율 | 15% | 하락 지속 |
| capex / 순현금 capex | \$308억 / 미공개 | 가이던스 상향 |
| 영업현금흐름 / FCF | \$64억 / -\$244억 | 하반기 -\$50억 가이던스 이탈 |
| 이자비용 | \$15.3억(+45%) | 영업이익 대비 비중 상승 |
| 클라우드·SW 비용/매출 | 35% | 40% 돌파 |
| 희석 주식수 | 30.92억 | 추가 발행 |
| 인도 용량(MW·GPU) | Q1 850MW | 사이트 지연 |
| 신용등급·CDS | BBB- / 385bp | 강등, 400bp 돌파 |
| Ellison 담보 주식 | 4.13억 주 | 증가, 마진콜 관련 보도 |

> 💡 <b>용어 한 줄 정리</b>
>
> - <b>RPO:</b> 잔여이행의무. 계약됐지만 아직 인식하지 않은 매출(해지·규제·고객 신용으로 줄 수 있음)
> - <b>OCI:</b> Oracle Cloud Infrastructure(IaaS)
> - <b>Stargate:</b> OpenAI·Oracle·SoftBank의 미국 AI 데이터센터 프로그램
> - <b>BYOH:</b> 고객이 GPU를 직접 공급하는 방식
> - <b>순현금 capex:</b> capex에서 선수금·공급사 금융 등을 뺀 Oracle 정의
> - <b>ATM:</b> 시장가로 수시 발행하는 주식 프로그램
> - <b>의무전환우선주:</b> 만기에 보통주로 자동 전환되는 우선주
> - <b>CDS:</b> 신용부도스와프. 스프레드가 넓을수록 부도 보호 비용이 높음
> - <b>BBB-:</b> S&P 투자등급 최하단. 그 아래는 투기등급(정크)
> - <b>멀티클라우드 DB:</b> AWS·Azure·GCP 데이터센터 안에서 운영되는 Oracle DB
> - <b>BIS 잠정최종규정:</b> 미 상무부 산업안보국이 의견 수렴 전에 발효시킨 규정
> - <b>TPP:</b> 반도체 연산 성능 지표(Total Processing Performance)

---

## 💭 나의 시선

Oracle을 공부하면서 든 생각은, 이 회사의 주가가 손익계산서가 아니라 채권시장을 따라 움직이고 있다는 점입니다. 매출과 OCI는 가속하고, 사이트도 일정보다 빨리 완공되고 있습니다. 그런데 주가는 CDS와 OpenAI 뉴스에 더 크게 반응합니다.

답이 나올 지점은 2027년 상반기입니다. 3월 FY27 Q3에서 RPO가 다시 늘고 하반기 FCF가 회사 말대로 약 -\$50억에서 멈추면, "타이밍 효과"라는 설명이 숫자로 증명됩니다. 반대로 등급이 한 단계 더 내려가거나 OpenAI의 자금 조달이 막히면, 지금의 낮은 배수가 오히려 정당화될 것입니다.

## 🧭 대응 프레임(개인 메모)

보유 현황: 주식일지 시트를 이번에 확인하지 못해 <b>보유 여부 미확인</b>입니다.

<b>관찰 포인트</b>

1. FY27 Q3(2027-03)에서 RPO가 \$6,640억을 넘는지
2. FY27 하반기 FCF가 약 -\$50억 가이던스에 맞는지
3. CDS가 300bp 아래로 내려오는지, Moody's 전망이 안정적으로 바뀌는지
4. S&P 등급 유지 여부(정크 강등은 회피 신호)
5. Shackelford(2027-01)·Saline(2027 여름) 인도 일정 준수
6. 비 OpenAI 계약(Google·Meta·xAI·AMD) 비중 확대

- <b>신규 진입 조건(예시):</b> 관찰 포인트 1·2가 함께 확인되거나, 3이 확인될 때 포트폴리오의 소규모 비중으로 분할 검토. AI 인프라 비중이 이미 높다면 기존 AI 인프라 비중 일부를 대체하는 범위에서만.
- <b>회피·축소 조건(예시):</b> S&P 정크 강등, RPO 2분기 연속 감소, OpenAI 지급 관련 부정적 공시.

> ⚠️ 베타 1.81에 하루 ±10% 움직임이 잦은 종목입니다. 실적 당일 반응보다 미리 정한 신용·현금흐름 이정표로 움직이려 합니다.

---

## ✍️ 정리하며

1. Oracle은 <b>DB·SaaS 회사에서 투자등급 하단 신용으로 AI 데이터센터를 짓는 인프라 회사</b>로 바뀌고 있고, 매출 +38%, OCI +146%로 성장은 가속하고 있습니다.
2. 그러나 <b>분기 FCF -\$244억, BBB-, CDS 385bp, OpenAI 집중</b> 때문에 주가는 2026년 최고 종가 대비 약 56% 낮습니다(제 산술).
3. <b>2027년 3월 RPO 회복과 하반기 FCF, 신용등급 유지</b>가 다음 재평가의 열쇠입니다.

> 주식은 이익을 보고 채권은 현금을 봅니다. 지금 Oracle의 가격을 정하는 쪽은 채권입니다.

> ⚠️ 본 글은 2026-12-16 KST까지 공개된 Oracle 공시(10-K, 10-Q, 8-K, DEF 14A, FWP)와 Research 조사 및 언론 보도를 바탕으로 했습니다. 총차입금, OpenAI의 RPO 비중, GPU 마진, 프로젝트 대출 조건, Abilene GPU 수, 컨센서스·목표가 등은 2차 출처입니다. \$133억 환불, 중국계 고객, Meta \$200억 계약, Burry 숏 보도는 미확인입니다. 시가총액·P/E·EV·매출총이익률·담보 비율·희석 규모는 개인 산술이고, 종가는 비조정 기준이며 공급사별로 소폭 차이가 있습니다. OCI 단독 FY30 목표의 최신 수치는 확인하지 못했습니다. 보유 포지션은 확인하지 않았습니다. <b>투자 권유가 아니며, 투자 판단의 책임은 본인에게 있습니다.</b>

#Oracle #ORCL #오라클 #OCI #Stargate #OpenAI #AI인프라 #미국주식 #기업분석

---

## 📎 출처 링크 모음

<details>
<summary>1. 기업 연혁</summary>

- 상장·초기: [Bitget(주가 이력)](https://www.bitget.com/wiki/oracle-stock-price-history), [Net Worth Post](https://networthpost.com/how-larry-ellison-built-his-fortune-from-cia-databases-to-owning-an-island/), [Lekhny](https://english.lekhny.com/viewposts/73499-lekhnypost/Larry%20Ellison%20-%20the%20Oracle%20of%20Oracle), [Begin To Invest](https://www.begintoinvest.com/march-12/)
- 1990 위기·소송: [Motley Fool(최악의 해)](https://www.fool.com/investing/2026/11/09/oracle-stock-is-on-pace-for-its-worst-year-since-2001-here-s-what-followed-its-only-2-worse-years/), [Stratrix](https://www.stratrix.com/founder-doctrine/larry-ellison-s-combative-strategy-doctrine), [SEC 1993 다이제스트](https://www.sec.gov/news/digest/1993/dig100193.pdf), [SEC 1994 공시](https://www.sec.gov/Archives/edgar/data/0000777676/000089161894000011/0000891618-94-000011.txt)
- 최근 이정표: [FY26 Q2 보도자료(Oracle)](https://www.oracle.com/news/announcement/q2fy26-earnings-release-2025-12-10/), [2025-09 급등(Slashdot)](https://developers.slashdot.org/story/25/09/10/2047235/oracles-best-day-since-1992-puts-ellison-on-top-of-the-worlds-richest-list), [2025-09 시간외(Benzinga)](https://www.benzinga.com/markets/equities/25/09/47612881/oracle-surges-in-after-hours-trading-after-popping-36-larry-ellison-briefly-becomes-richest-person), [6주 반토막(Channelchek)](https://www.channelchek.com/news-channel/why-oracle-stock-has-lost-half-its-value-in-six-weeks), [Burry 숏(MarketBeat)](https://www.marketbeat.com/instant-alerts/oracle-nyseorcl-shares-down-38-heres-why-2026-08-14/), [6월 최악의 달(Yahoo)](https://finance.yahoo.com/markets/stocks/articles/oracle-stocks-worst-month-since-150115654.html)
- 지배구조: [2025 위임장(SEC)](https://www.sec.gov/Archives/edgar/data/1341439/000119312525220801/d72066ddef14a.htm), [2026 위임장 요약(StockTitan)](https://www.stocktitan.net/sec-filings/ORCL/def-14a-oracle-corp-definitive-proxy-statement-79178c066627.html), [Ellison 담보(Company Chronicle)](https://thecompanychronicle.com/story/ellison-pledged-oracle-shares-413-million-up-from-277-million-35-percent-of-stake-proxy), [지분 구조(FourWeekMBA)](https://fourweekmba.com/who-owns-oracle/), [Sicilia 옵션 8-K(SEC)](https://www.sec.gov/Archives/edgar/data/1341439/000119312525210089/d921500d8k.htm), [공동 CEO(SiliconANGLE)](https://siliconangle.com/2025/09/22/oracle-appoints-clay-magouyrk-mike-sicilia-co-ceos-amid-ai-growth/)
</details>

<details>
<summary>2. 주력 산업</summary>

- 실적 자료: [FY27 Q2 보도자료(SEC)](https://www.sec.gov/Archives/edgar/data/0001341439/000119312526495937/orcl-ex99_1.htm), [FY27 Q1 보도자료(SEC)](https://www.sec.gov/Archives/edgar/data/0001341439/000119312526387905/orcl-ex99_1.htm), [FY26 Q4 보도자료(SEC)](https://www.sec.gov/Archives/edgar/data/0001341439/000119312526265848/orcl-ex99_1.htm), [FY26 Q3 보도자료(SEC)](https://www.sec.gov/Archives/edgar/data/1341439/000119312526100148/orcl-ex99_1.htm), [456x Research](https://456xresearch.substack.com/p/oracle-oci-146-burns-244b-fcf-456x), [FY26 Q1(The Register)](https://www.theregister.com/2025/09/10/oracle_q1_results/), [FY27 Q1 콜(Yahoo)](https://finance.yahoo.com/markets/stocks/articles/oracle-corp-orcl-q1-2027-090101356.html), [FY26 Q4(TradingView)](https://www.tradingview.com/news/zacks:a8c6c958c094b:0-oracle-shares-tank-despite-q4-earnings-beat-hold-the-stock-now/), [FY26 Q4(TradingKey)](https://www.tradingkey.com/analysis/stocks/us-stocks/261959450-oracle-record-q4-2026-earnings-report-cloud-data-center-stock-tradingkey)
- 설비: [Abilene(Tech Times)](https://www.techtimes.com/articles/332592/20261215/oracle-says-abilene-data-center-done-server-load-832-mw-under-one-gigawatt.htm), [5개 사이트(FourWeekMBA)](https://fourweekmba.com/ai-oracle-finished-1-of-5-openai-sites-2-still-have-no-date/), [Stargate(LLM Pulse)](https://llmpulse.ai/blog/stargate-data-centers/), [Stargate(Intelligence Disrupt)](https://intelligencedisrupt.com/guides/stargate-data-centers), [Abilene 전력(Inside Deep Tech)](https://www.insidedeeptech.com/openai-stargate-abilene-sites-power-full-guide/), [Stargate 상세(IntuitionLabs)](https://intuitionlabs.ai/articles/openai-stargate-datacenter-details), [뉴멕시코 지연(Yahoo)](https://finance.yahoo.com/technology/ai/articles/orcl-stock-drops-6-month-220153314.html)
- GPU 경제성: [Microsoft 재임대(TechCrunch)](https://techcrunch.com/2026/12/14/oracle-said-it-immediately-sold-microsofts-abandoned-gpus/), [12% 프리미엄(247 Wall St.)](https://247wallst.com/investing/2026/12/15/microsoft-walked-away-from-an-oracle-gpu-cluster-oracle-resold-it-for-12-more-within-hours/), [capex \$308억(The Next Web)](https://thenextweb.com/news/oracle-results-q2-cash-30-8bn-capex-abilene-microsoft-gpus)
</details>

<details>
<summary>3. 향후 계획</summary>

- 가이던스·목표: [Investor Day(Oracle IR)](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Investor-Day-2026-Accelerating-Value-Creation/default.aspx), [Investor Day 녹취(StockAnalysis)](https://stockanalysis.com/stocks/orcl/transcripts/780561-investor-day-2026/), [FY27 Q1(Oracle IR)](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Announces-Q1-Results-Driven-by-Triple-Digit-Growth-in-Cloud-Infrastructure-Revenues/default.aspx), [FY27 Q1 슬라이드(Investing.com)](https://www.investing.com/news/company-news/oracle-q1-fy2027-slides-cloud-infrastructure-surges-121-guides-90b-93CH-4897025), [FY27 Q1 콜(Motley Fool)](https://www.fool.com/earnings/call-transcripts/2026/09/11/oracle-orcl-q1-2027-earnings-call-transcript/), [FY27 Q1 콜(BigGo)](https://finance.biggo.com/quote/ORCL/earnings-call/US_ORCL_2026-09-10), [OCI 경로(FXStreet)](https://www.fxstreet.com/news/why-analysts-are-in-shock-and-blown-away-by-oracle-202509110530), [FY26 Q2 콜(Investing.com)](https://www.investing.com/news/transcripts/earnings-call-transcript-oracles-q2-2026-earnings-beat-expectations-stock-rises-93CH-4402062), [FY26 Q2(Nikhs)](https://nikhs.substack.com/p/oracle-2qfy26-earnings-the-capital), [Smartkarma](https://www.smartkarma.com/home/news/earnings/oracle-corp/2026-10-28), [StreetInsider](https://www.streetinsider.com/dr/news.php?id=27248370), [S&P 500 기록(BBN Times)](https://www.bbntimes.com/financial/oracle-s-ai-driven-surge-ignites-wall-street-propels-s-p-500-and-nasdaq-to-record-highs)
- FY27 Q2: [CNBC](https://www.cnbc.com/2026/12/14/oracle-orcl-q2-earnings-report-2027.html), [Yahoo(스냅샷)](https://finance.yahoo.com/markets/stocks/articles/oracle-fiscal-q2-earnings-snapshot-214927557.html), [Yahoo(콜)](https://finance.yahoo.com/markets/stocks/articles/oracle-orcl-q2-2027-earnings-151552801.html), [RPO 감소(Yahoo)](https://finance.yahoo.com/markets/stocks/articles/oracle-backlog-just-shrank-26-132254581.html), [BigGo](https://finance.biggo.com/news/US_ORCL_2026-12-14), [Kiosk News](https://kiosknews.app/article/1176cc49b46c76b9), [Timothy Sykes](https://www.timothysykes.com/news/oracle-corporation-orcl-news-2026-12-15/), [PivotNews](https://pivotnews.ai/five/oracle-strips-chip-rule-contracts-from-ai-cloud-backlog)
- 조달·재무: [FY26 10-K(SEC)](https://www.sec.gov/Archives/edgar/data/0001341439/000119312526277521/orcl-20260531.htm), [FY26 Q3 10-Q(SEC)](https://www.sec.gov/Archives/edgar/data/1341439/000119312526101045/orcl-20260228.htm), [채권 FWP(SEC)](https://www.sec.gov/Archives/edgar/data/1341439/000119312526033882/d44245dfwp.htm), [우선주 FWP(SEC)](https://www.sec.gov/Archives/edgar/data/1341439/000119312526032650/d36096dfwp.htm), [2026-11 FWP(SEC)](https://www.sec.gov/Archives/edgar/data/0001341439/000119312526443918/d87441dfwp.htm), [자금 계획(Investing.com)](https://www.investing.com/news/stock-market-news/oracle-plans-to-raise-45-billion-to-50-billion-in-2026-4477731), [조달 구조(BTW Media)](https://btw.media/en/oracle-financing-stack-effective-conditional-break-points), [\$200억 조달(SOTKN)](https://sotkn.com/p/oracle-openai-build-fully-funded-after-20b-raise), [자금 확보(Unite.AI)](https://www.unite.ai/oracle-says-funding-for-openai-infrastructure-contract-is-secured/), [자금 확보(Neoteo)](https://www.neoteo.com/en/oracle-says-it-secured-funding-for-its-openai-contract), [Blue Owl 철수(TIKR)](https://www.tikr.com/blog/oracle-stock-fell-5-as-blue-owl-capital-pulls-out-of-10-billion-data-center-investment), [\$400억 조달(Yahoo)](https://finance.yahoo.com/markets/stocks/articles/oracle-stock-drops-while-40-195208041.html), [AI 지출 우려(ECIKS)](https://eciks.org/12111-31914-oracle-stock-24-percent-ai-spending-concerns), [레버리지(Longbridge)](https://longbridge.com/en/topics/44539274), [등급 도박(Global Banking & Finance)](https://www.globalbankingandfinance.com/analysis-oracle-corp-goes-high-stakes-ratings-gamble-ai/), [Debt(Yahoo, 신용 위험)](https://finance.yahoo.com/markets/stocks/articles/oracles-credit-risk-nears-18-151000986.html)
</details>

<details>
<summary>4. 다른 기업과의 계약 관계</summary>

- [Oracle 성명(2026-11-20)](https://www.oracle.com/news/announcement/oracle-statement-2026-11-20/), [OpenAI 자금(The Daily Scout)](https://thedailyscout.com/s/IWVLKhvVopA), [S&P 강등과 OpenAI(Medium)](https://medium.com/@fahey_james/oracle-just-got-downgraded-and-openai-is-the-reason-why-4c1841fae011), [계약 정리(Quartz)](https://qz.com/oracle-backlog-and-the-big-contracts-behind-it-from-openai-to-google-and-meta), [TikTok(CNBC)](https://www.cnbc.com/2026/03/11/oracle-tiktok-us-stake-outages.html)
- 프로젝트 금융: [\$380억 대출(Sherwood)](https://sherwood.news/tech/banks-prepare-record-usd38-billion-debt-financing-to-fund-oracle-tied-data/), [은행 대출(Luminix)](https://www.useluminix.com/reports/industry-analysis/banks-ai-data-center-loans/source/1)
- 미확인 보도: [\$133억 환불(Archyde)](https://www.archyde.com/oracle-to-refund-13-3-billion-after-us-restricts-chinese-ai-chip-access/), [12/4 OpenAI 매출 보도(Around Prague)](https://aroundprague.cz/en/news/us/why-is-oracle-stock-down-today-shares-fall-8-6-to-98-43-as-openai-revenue-miss)
</details>

<details>
<summary>5. 주가에 영향을 미칠만한 요인</summary>

- 주가: [StockAnalysis](https://stockanalysis.com/stocks/orcl/), [GuruFocus(12/15)](https://www.gurufocus.com/news/9257357/why-is-oracle-orcl-stock-up-today-earnings-beat-cloud-growth-lift-shares), [Gotrade(12/16)](https://www.heygotrade.com/en/news/oracle-orcl-stock-news-december-16-2026/), [Gotrade(10/29)](https://www.heygotrade.com/en/news/oracle-orcl-stock-news-october-29-2026/), [TradingKey(11/24)](https://www.tradingkey.com/analysis/stocks/us-stocks/262319819-oracle-jumps-12-percent-fully-funded-pledge-orcl-114-25-pivot-november-24-2026-tradingkey), [Invezz(11/23)](https://invezz.com/news/2026/11/23/why-oracle-shares-are-up-13-on-monday/), [Motley Fool(12/4)](https://www.fool.com/investing/2026/12/04/why-oracle-stock-is-falling-today/), [Bit.com(9/11)](https://www.bit.com/market-headlines/oracle-stock-dell-hpe)
- 신용: [CDS 385bp(Dealroom)](https://dealroom.co/news/179191-oracle-debt-insurance-hits-record-385bp-as-openai-growth-stalls/), [CDS·채권(KELO)](https://kelo.com/2026/12/04/oracles-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high/), [신용 스프레드(Investing.com)](https://www.investing.com/analysis/oracles-credit-spread-says-what-its-earnings-wont-200693616), [Bloomberg](https://www.bloomberg.com/news/articles/2026-07-16/oracle-risks-falling-behind-in-ai-race-as-spending-binge-bites)
- 목표가: [Benzinga(Q2 목표가)](https://www.benzinga.com/analyst-stock-ratings/price-target/26/12/64174898/oracle-posts-q2-beat-revenue-growth-accelerates-to-38), [Benzinga(현금 소진)](https://www.benzinga.com/trading-ideas/movers/26/12/64151032/oracles-ai-business-is-booming-but-its-24-4-billion-cash-burn-is-hard-to-ignore), [CycleDesk](https://cycledesk.substack.com/p/oracle-orcl-when-an-equity-story)
</details>

<details>
<summary>6. 추가로 공부해야 할 내용</summary>

- 1차 자료: FY26 10-K(리스 약정, 부채 만기, 등급 연동 금리), FY27 Q2 10-Q(RPO 주석, 고객 선수금 환불 여부, TikTok, 공급사 금융), 8-K(2026-12-14, 2026-10-28, 2025-09-22), FWP·424B5(2026-02, 2026-11), DEF 14A(2026-09-25), 2026-12-14 실적 콜 녹취
- 비교 대상: CoreWeave, Nebius, Microsoft(Azure), Amazon(AWS), Alphabet(GCP), Meta, IREN(GPU 임대 소형 비교)
- 업계·신용 자료: S&P Oracle 강등 보고서(2026-07), Moody's·Fitch 의견, Epoch AI 데이터센터 추적, OpenAI Stargate 발표문
</details>
