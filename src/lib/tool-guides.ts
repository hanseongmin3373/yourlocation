import type { ToolGuideContent } from "@/components/ToolGuide";

/** 도구 페이지 하단 설명·FAQ (실제 동작과 일치하게 유지할 것) */

export const DNS_GUIDE: ToolGuideContent = {
  sections: [
    {
      h2: "DNS 조회로 확인할 수 있는 것",
      paragraphs: [
        "도메인을 입력하면 그 도메인이 연결된 IP 주소(A·AAAA 레코드), 메일 서버(MX), 네임서버(NS), 별칭(CNAME)을 한 번에 보여줍니다. IP 주소를 입력하면 역방향 조회(PTR)로 그 IP에 등록된 호스트명을 찾습니다.",
        "역방향 호스트명에는 통신사나 호스팅 업체 이름이 들어 있는 경우가 많아, IP가 어느 회사 소유인지 짐작하는 데 도움이 됩니다.",
      ],
      bullets: [
        "A: 도메인 → IPv4 주소",
        "AAAA: 도메인 → IPv6 주소",
        "MX: 이 도메인의 메일을 받는 서버",
        "NS: 도메인 정보를 관리하는 네임서버",
        "CNAME: 다른 도메인으로 연결되는 별칭",
        "PTR: IP 주소 → 호스트명 (역방향)",
      ],
    },
  ],
  faq: [
    {
      q: "역방향(PTR) 조회 결과가 비어 있으면 문제가 있는 건가요?",
      a: "아니요. PTR 레코드는 IP 관리자가 따로 등록해야 생기기 때문에, 등록하지 않은 IP는 결과가 비어 있는 것이 정상입니다.",
    },
    {
      q: "도메인 IP를 바꿨는데 예전 IP가 나와요.",
      a: "DNS 정보는 각 서버에 일정 시간(TTL) 동안 저장되므로, 변경 내용이 전 세계에 반영되기까지 몇 분에서 길게는 하루 이상 걸릴 수 있습니다.",
    },
  ],
  related: [
    { label: "ISP 조회", href: "/isp" },
    { label: "Ping 테스트", href: "/ping" },
    { label: "IP 주소로 위치 찾는 법", href: "/ip-location/how-to" },
  ],
};

export const PING_GUIDE: ToolGuideContent = {
  sections: [
    {
      h2: "Ping 테스트는 어떻게 동작하나요",
      paragraphs: [
        "입력한 IP나 도메인의 443번(HTTPS)과 80번(HTTP) 포트에 TCP 연결을 시도하고, 연결이 이루어지기까지 걸린 시간(ms)을 측정합니다. 웹 서버가 살아 있는지, 얼마나 빨리 응답하는지 확인할 때 유용합니다.",
        "측정은 YourLocation 서버에서 대상 서버까지의 시간이므로, 내 컴퓨터에서 직접 잰 속도와는 다를 수 있습니다.",
      ],
    },
    {
      h2: "일반 ping 명령과 다른 점",
      paragraphs: [
        "윈도우·맥의 ping 명령은 ICMP 패킷을 사용하지만, 많은 서버와 방화벽이 ICMP를 차단합니다. 이 도구는 실제 웹 접속과 같은 TCP 연결로 확인하기 때문에, ICMP가 막힌 서버도 응답 여부를 알 수 있습니다.",
      ],
    },
  ],
  faq: [
    {
      q: "응답이 없다고 나오면 서버가 꺼진 건가요?",
      a: "꼭 그렇지는 않습니다. 443·80번 포트를 쓰지 않는 서버이거나 방화벽이 외부 연결을 막고 있으면 서버가 켜져 있어도 응답 없음으로 표시됩니다.",
    },
    {
      q: "응답 시간은 몇 ms면 좋은 건가요?",
      a: "국내 서버는 보통 수 ms에서 수십 ms, 해외 서버는 거리에 따라 100ms 이상이 나올 수 있습니다. 같은 서버를 여러 번 측정해 비교하는 것이 정확합니다.",
    },
  ],
  related: [
    { label: "DNS 조회", href: "/dns" },
    { label: "ISP 조회", href: "/isp" },
    { label: "내 IP 확인", href: "/ip-location/my-ip" },
  ],
};

export const ISP_GUIDE: ToolGuideContent = {
  sections: [
    {
      h2: "ISP 조회로 확인할 수 있는 것",
      paragraphs: [
        "IP 주소를 입력하면 그 IP를 운영하는 인터넷 서비스 제공자(ISP), 등록 조직, AS 번호, 국가와 지역을 보여줍니다. 가정·사무실 인터넷인지, 클라우드나 호스팅 업체 서버인지 구분할 때 유용합니다.",
        "국내 IP는 대부분 KT, SK브로드밴드, LG유플러스 같은 통신사 소속이고, AWS·구글 클라우드 같은 업체 이름이 나오면 서버나 VPN에서 접속한 IP일 가능성이 높습니다.",
      ],
    },
    {
      h2: "AS 번호란",
      paragraphs: [
        "AS(자율 시스템) 번호는 인터넷에서 하나의 네트워크를 운영하는 조직에 부여되는 고유 번호입니다. 같은 AS 번호를 가진 IP들은 같은 회사가 관리하는 네트워크에 속합니다.",
      ],
    },
  ],
  faq: [
    {
      q: "ISP와 조직 이름이 다르게 나와요.",
      a: "통신사가 IP 대역을 기업이나 호스팅 업체에 임대한 경우, ISP에는 통신사가, 조직에는 실제로 사용하는 회사가 표시될 수 있습니다.",
    },
    {
      q: "ISP 정보로 사용자를 특정할 수 있나요?",
      a: "아니요. ISP 조회로는 어느 회사의 네트워크인지만 알 수 있고, 가입자 정보는 통신사만 보유합니다.",
    },
  ],
  related: [
    { label: "KT IP 위치", href: "/isp/kt" },
    { label: "SK브로드밴드 IP", href: "/isp/sk-broadband" },
    { label: "LG유플러스 IP", href: "/isp/lg-uplus" },
    { label: "VPN·프록시 확인", href: "/ip-location/vpn-check" },
  ],
};
