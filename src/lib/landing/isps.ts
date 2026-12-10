import type { LandingEntry } from "./types";

const UPDATED = "2026-12-10";

/**
 * 통신사(ISP)별 랜딩 (/isp/[carrier]).
 * "KT IP 위치", "SK브로드밴드 IP 조회" 같은 통신사 키워드를 노린다.
 */
export const LANDING_ISPS: LandingEntry[] = [
  {
    slug: "kt",
    breadcrumbLabel: "KT IP 위치",
    metaTitle: "KT IP 위치 조회 — KORNET 대역 확인 | YourLocation",
    metaDescription:
      "KT(KORNET) IP 주소의 국가·지역·대역을 조회하세요. KT 유선 광대역 IP의 위치 신뢰도와 조회 시 유의점을 정리했습니다.",
    keywords: ["KT IP 위치", "KT IP 조회", "KORNET IP", "케이티 IP 위치", "올레 IP"],
    h1: "KT IP 위치 조회 (KORNET)",
    lede: "KT의 인터넷 대역은 공식 등록명 'KORNET'으로 관리됩니다. IP를 넣으면 국가·지역·대역과 함께 KT 회선 여부를 확인할 수 있습니다.",
    sections: [
      {
        h2: "KT 유선 IP의 특징",
        paragraphs: [
          "KT의 가정·사무실 유선 광대역(FTTH 등) IP는 상대적으로 안정적이라 시·구 단위 신뢰도가 높은 편입니다. 공식 등록 정보에는 국가(KR)와 통신사(KT)가 명확히 표시됩니다.",
          "다만 구·동 단위는 다른 통신사와 마찬가지로 추정값이라는 점은 동일합니다.",
        ],
      },
      {
        h2: "KT 모바일(olleh) 주의",
        paragraphs: [
          "같은 KT라도 휴대폰 데이터(모바일) IP는 전국 단위로 재할당되어 위치 신뢰도가 낮습니다. 유선과 모바일을 구분해서 보셔야 합니다.",
        ],
      },
    ],
    faq: [
      {
        q: "KT IP인지 어떻게 아나요?",
        a: "조회 결과의 통신사(ISP)에 KT 또는 KORNET이 표시되면 KT 대역입니다.",
      },
      {
        q: "KT IP로 정확한 동네를 알 수 있나요?",
        a: "유선이면 시·구까지는 비교적 신뢰할 수 있으나 구·동 단위는 추정값입니다.",
      },
    ],
    related: [
      { label: "SK브로드밴드 IP 위치", href: "/isp/sk-broadband" },
      { label: "LG유플러스 IP 위치", href: "/isp/lg-uplus" },
      { label: "IP 위치 정확도는 어디까지?", href: "/ip-location/accuracy" },
    ],
    updated: UPDATED,
  },
  {
    slug: "sk-broadband",
    breadcrumbLabel: "SK브로드밴드 IP",
    metaTitle: "SK브로드밴드 IP 위치 조회 | YourLocation",
    metaDescription:
      "SK브로드밴드 IP 주소의 국가·지역·대역을 조회하세요. SKB 유선 광대역 IP의 위치 신뢰도와 SKT 모바일 IP와의 차이를 정리했습니다.",
    keywords: [
      "SK브로드밴드 IP",
      "SKB IP 위치",
      "SK브로드밴드 IP 조회",
      "에스케이 IP 위치",
    ],
    h1: "SK브로드밴드 IP 위치 조회",
    lede: "SK브로드밴드는 SK 계열의 유선 인터넷 사업자입니다. IP를 넣으면 국가·지역·대역과 SKB 회선 여부를 확인할 수 있습니다.",
    sections: [
      {
        h2: "SK브로드밴드 vs SKT",
        paragraphs: [
          "이름이 비슷하지만 SK브로드밴드(유선 인터넷)와 SKT(이동통신)는 다릅니다. SK브로드밴드 IP는 유선 광대역이라 시·구 단위 위치가 비교적 안정적입니다.",
          "반면 SKT로 표시되는 IP는 휴대폰 데이터라 전국 단위로 재할당되어 위치 신뢰도가 낮습니다.",
        ],
      },
      {
        h2: "조회 시 유의점",
        paragraphs: [
          "통신사 표시가 'SK Broadband'이면 유선, 'SK Telecom'이면 모바일로 구분하면 됩니다. 구·동 단위는 추정값이라는 점은 공통입니다.",
        ],
      },
    ],
    faq: [
      {
        q: "SK브로드밴드와 SKT IP는 어떻게 구분하나요?",
        a: "조회 결과의 통신사가 'SK Broadband'이면 유선, 'SK Telecom'이면 모바일입니다. 위치 신뢰도가 다릅니다.",
      },
      {
        q: "SKB IP 위치는 정확한가요?",
        a: "유선이라 시·구 단위는 비교적 신뢰할 수 있지만 구·동은 추정입니다.",
      },
    ],
    related: [
      { label: "KT IP 위치", href: "/isp/kt" },
      { label: "SKT 모바일 IP 위치", href: "/isp/skt" },
      { label: "모바일 IP가 부정확한 이유", href: "/ip-location/mobile-ip" },
    ],
    updated: UPDATED,
  },
  {
    slug: "lg-uplus",
    breadcrumbLabel: "LG유플러스 IP",
    metaTitle: "LG유플러스 IP 위치 조회 | YourLocation",
    metaDescription:
      "LG유플러스(LG U+·파워콤) IP 주소의 국가·지역·대역을 조회하세요. 유선·모바일 구분과 위치 신뢰도를 정리했습니다.",
    keywords: [
      "LG유플러스 IP",
      "LG U+ IP 위치",
      "엘지유플러스 IP",
      "파워콤 IP",
      "LGU+ IP 조회",
    ],
    h1: "LG유플러스 IP 위치 조회",
    lede: "LG유플러스(옛 파워콤·데이콤 대역 포함)의 IP를 넣으면 국가·지역·대역과 LG U+ 회선 여부를 확인할 수 있습니다.",
    sections: [
      {
        h2: "LG유플러스 대역",
        paragraphs: [
          "LG유플러스 유선 대역은 과거 파워콤·데이콤에서 이어진 대역을 포함합니다. 조회 결과의 통신사에 LG U+, LG Powercomm, LG DACOM 등으로 표시될 수 있습니다.",
          "유선 광대역 IP는 시·구 단위 신뢰도가 상대적으로 높습니다.",
        ],
      },
      {
        h2: "모바일 구분",
        paragraphs: [
          "LG유플러스 휴대폰 데이터 IP는 전국 단위로 재할당되어 위치 특정이 어렵습니다. 유선과 모바일을 나눠서 해석하세요.",
        ],
      },
    ],
    faq: [
      {
        q: "파워콤 IP도 LG유플러스인가요?",
        a: "네. LG Powercomm·LG DACOM 표시는 모두 LG유플러스 계열 대역입니다.",
      },
      {
        q: "LG U+ IP 위치는 믿을 만한가요?",
        a: "유선이면 시·구까지는 비교적 신뢰할 수 있으나 구·동은 추정값입니다.",
      },
    ],
    related: [
      { label: "KT IP 위치", href: "/isp/kt" },
      { label: "SK브로드밴드 IP 위치", href: "/isp/sk-broadband" },
      { label: "IP 위치가 사이트마다 다른 이유", href: "/ip-location/why-different" },
    ],
    updated: UPDATED,
  },
  {
    slug: "skt",
    breadcrumbLabel: "SKT 모바일 IP",
    metaTitle: "SKT 모바일 IP 위치 — 왜 부정확한가 | YourLocation",
    metaDescription:
      "SK Telecom(SKT) 모바일 IP의 위치가 왜 잘 안 맞는지, 휴대폰 데이터 IP의 전국 단위 재할당 구조를 설명합니다. 조회 시 유의점 포함.",
    keywords: [
      "SKT IP 위치",
      "SK텔레콤 IP",
      "SKT 모바일 IP",
      "SK Telecom IP 위치",
      "셀룰러 IP 위치",
    ],
    h1: "SKT 모바일 IP 위치 — 왜 부정확한가",
    lede: "SK Telecom(SKT)으로 표시되는 IP는 대부분 휴대폰 데이터(LTE·5G)입니다. 이 IP는 위치가 잘 맞지 않는데, 구조적 이유가 있습니다.",
    sections: [
      {
        h2: "전국 단위로 재할당되는 모바일 IP",
        paragraphs: [
          "SKT 모바일 IP는 통신사 게이트웨이를 거쳐 나가고, 같은 IP가 전국의 여러 사용자에게 번갈아 할당·공유됩니다. 그래서 특정 동네에 고정되지 않습니다.",
          "조회 서비스가 특정 지역을 보여줘도 그 값은 추정이며, 실제 사용자는 다른 지역일 수 있습니다.",
        ],
      },
      {
        h2: "YourLocation의 처리 방식",
        paragraphs: [
          "모바일(셀룰러) IP로 판별되면 '오차 없음' 같은 확정 표시를 하지 않고, 위치는 참고용이며 관할 특정에 적합하지 않다고 경고합니다.",
          "SKT라도 'SK Broadband'로 표시되면 유선이므로 신뢰도가 다릅니다.",
        ],
      },
    ],
    faq: [
      {
        q: "SKT IP로 접속 지역을 알 수 있나요?",
        a: "모바일 IP는 전국 단위로 재할당되어 지역 특정이 어렵습니다. 시·구 단위도 신뢰하기 어렵습니다.",
      },
      {
        q: "SKT와 SK브로드밴드는 같은 건가요?",
        a: "아니요. SKT는 이동통신(모바일), SK브로드밴드는 유선 인터넷입니다. 위치 신뢰도가 다릅니다.",
      },
    ],
    related: [
      { label: "모바일 IP가 부정확한 이유", href: "/ip-location/mobile-ip" },
      { label: "SK브로드밴드 IP 위치", href: "/isp/sk-broadband" },
      { label: "IP 위치 정확도는 어디까지?", href: "/ip-location/accuracy" },
    ],
    updated: UPDATED,
  },
];

export function getIsp(slug: string): LandingEntry | undefined {
  return LANDING_ISPS.find((e) => e.slug === slug);
}
