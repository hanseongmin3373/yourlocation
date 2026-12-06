/**
 * VPN·데이터센터(호스팅) IP 휴리스틱 탐지.
 *
 * 무료 ipinfo(Plus 미사용)는 isAnonymous/isHosting 같은 프라이버시 플래그를
 * 제공하지 않는다. 그런데 법적 증거 수집(관할 특정) 관점에서 VPN·데이터센터 IP는
 * "실제 사용자 위치"가 아니므로 반드시 구분해 표시해야 한다.
 *
 * 알려진 VPN 업체·클라우드/호스팅 사업자명을 ISP·org·AS 문자열에서 매칭한다.
 * (한국 주거/모바일 ISP — KT·SK브로드밴드·LG U+ 등 — 는 목록에 없으므로 오탐 없음)
 */

export type VpnHostingResult = {
  isVpn: boolean;
  isHosting: boolean;
  /** 감지된 서비스/호스팅명 (표시용) */
  provider?: string;
};

const VPN_PATTERNS: { re: RegExp; name: string }[] = [
  { re: /proton\s*ag|protonvpn|proton\s*vpn/i, name: "ProtonVPN" },
  { re: /\bmullvad\b/i, name: "Mullvad VPN" },
  { re: /nordvpn|nord\s*vpn|tefincom|nordsec/i, name: "NordVPN" },
  { re: /surfshark/i, name: "Surfshark" },
  { re: /express\s*vpn|expressvpn/i, name: "ExpressVPN" },
  { re: /private\s*internet\s*access|\bpia\s*vpn\b/i, name: "Private Internet Access" },
  { re: /cyberghost/i, name: "CyberGhost" },
  { re: /windscribe/i, name: "Windscribe" },
  { re: /tunnelbear/i, name: "TunnelBear" },
  { re: /ipvanish/i, name: "IPVanish" },
  { re: /vyprvpn|golden\s*frog/i, name: "VyprVPN" },
  { re: /\bhide\.?me\b/i, name: "hide.me VPN" },
  { re: /purevpn/i, name: "PureVPN" },
  { re: /\bvpn\b/i, name: "VPN 의심" }, // 일반 VPN 키워드 (광범위, 마지막)
];

const HOSTING_PATTERNS: { re: RegExp; name: string }[] = [
  { re: /amazon|\baws\b|amazon\s*data\s*services/i, name: "Amazon AWS" },
  { re: /google\s*cloud|google\s*llc/i, name: "Google Cloud" },
  { re: /microsoft|\bazure\b/i, name: "Microsoft Azure" },
  { re: /digitalocean|digital\s*ocean/i, name: "DigitalOcean" },
  { re: /\blinode\b|akamai\s*connected\s*cloud/i, name: "Linode/Akamai" },
  { re: /\bvultr\b|choopa|constant\s*company/i, name: "Vultr" },
  { re: /\bovh\b|ovhcloud/i, name: "OVH" },
  { re: /hetzner/i, name: "Hetzner" },
  { re: /leaseweb/i, name: "Leaseweb" },
  { re: /\bm247\b/i, name: "M247" },
  { re: /datacamp/i, name: "DataCamp" },
  { re: /g-?core\s*labs|gcore/i, name: "G-Core" },
  { re: /contabo/i, name: "Contabo" },
  { re: /oracle\s*cloud|oracle\s*corporation/i, name: "Oracle Cloud" },
  { re: /scaleway|online\s*s\.?a\.?s/i, name: "Scaleway" },
  { re: /alibaba|aliyun/i, name: "Alibaba Cloud" },
  { re: /tencent/i, name: "Tencent Cloud" },
  { re: /hostinger/i, name: "Hostinger" },
  { re: /zenlayer/i, name: "Zenlayer" },
  { re: /equinix|packet\s*host/i, name: "Equinix" },
  { re: /hosting|datacenter|data\s*center|\bidc\b|server\s*farm/i, name: "데이터센터/호스팅" },
];

export function detectVpnHosting(opts: {
  isp?: string | null;
  org?: string | null;
  as?: string | null;
}): VpnHostingResult {
  const hay = [opts.isp, opts.org, opts.as].filter(Boolean).join(" ").trim();
  if (!hay) return { isVpn: false, isHosting: false };

  for (const p of VPN_PATTERNS) {
    if (p.re.test(hay)) {
      return { isVpn: true, isHosting: false, provider: p.name };
    }
  }
  for (const p of HOSTING_PATTERNS) {
    if (p.re.test(hay)) {
      return { isVpn: false, isHosting: true, provider: p.name };
    }
  }
  return { isVpn: false, isHosting: false };
}
