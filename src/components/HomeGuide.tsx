import Link from "next/link";
import type { FaqItem } from "@/lib/structured-data";
import { LANDING_USE_CASES } from "@/lib/landing/use-cases";
import { LANDING_ISPS } from "@/lib/landing/isps";

/**
 * 홈 SEO 본문 (서버 렌더링).
 * 지도·조회 화면은 브라우저에서 채워지므로, 검색엔진이 첫 HTML에서
 * 읽을 수 있는 설명·FAQ·내부 링크를 여기서 제공한다.
 * FAQ 문구는 화면 표시와 FAQPage 구조화 데이터에 함께 쓰인다.
 */
export const HOME_FAQ: FaqItem[] = [
  {
    q: "IP 주소만으로 정확한 집 주소를 알 수 있나요?",
    a: "아니요. IP로 확실히 알 수 있는 것은 국가와 통신사(ISP)이고, 시·군·구 단위 위치는 추정값입니다. 동·번지 수준의 실제 주소는 통신사만 보유하며, 수사기관의 적법한 요청이 있어야 확인할 수 있습니다.",
  },
  {
    q: "모바일(LTE·5G)로 접속하면 위치가 다르게 나오는 이유는 무엇인가요?",
    a: "이동통신사는 여러 지역의 사용자를 소수의 게이트웨이를 통해 인터넷에 연결합니다. 그래서 모바일 IP는 실제 위치가 아니라 게이트웨이가 있는 도시로 표시되는 경우가 많습니다.",
  },
  {
    q: "VPN이나 프록시를 쓰면 어떻게 표시되나요?",
    a: "VPN·프록시를 사용하면 접속자의 실제 IP 대신 VPN 서버의 IP가 보이므로, 위치도 VPN 서버가 있는 곳으로 표시됩니다.",
  },
  {
    q: "조회한 IP 정보는 저장되나요?",
    a: "비회원은 하루 조회 횟수 제한을 위해 접속 IP와 당일 조회 횟수만 처리하고 조회 이력은 저장하지 않습니다. 회원은 마이페이지 조회 이력 기능을 위해 이력이 저장되며, 탈퇴하면 파기됩니다. 자세한 내용은 개인정보 처리방침에서 확인할 수 있습니다.",
  },
];

export default function HomeGuide() {
  return (
    <article className="mt-6 space-y-5 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-600">
      <section>
        <h2 className="text-base font-bold text-slate-900">
          IP 위치 조회로 확인할 수 있는 정보
        </h2>
        <p className="mt-2">
          YourLocation은 IP 주소를 입력하면 국가, 통신사(KT·SK브로드밴드·LG유플러스
          등), 시·군·구 단위의 추정 위치와 위도·경도를 카카오맵 위에 보여주는 무료
          IP 위치 조회 서비스입니다. 처음 접속하면 지금 사용 중인 내 IP 주소가
          자동으로 조회됩니다.
        </p>
        <p className="mt-2">
          국가와 통신사는 공식 할당 정보라 정확도가 높지만, 구·동 단위 위치는
          여러 데이터베이스를 종합한 추정값입니다. 화면에 표시되는 오차 범위를
          함께 참고하세요.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">용도별 가이드</h2>
        <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
          {LANDING_USE_CASES.map((e) => (
            <li key={e.slug}>
              <Link
                href={`/ip-location/${e.slug}`}
                className="text-blue-700 hover:underline"
              >
                {e.breadcrumbLabel}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">통신사별 IP 위치</h2>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {LANDING_ISPS.map((e) => (
            <li key={e.slug}>
              <Link href={`/isp/${e.slug}`} className="text-blue-700 hover:underline">
                {e.breadcrumbLabel}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">자주 묻는 질문</h2>
        <dl className="mt-2 space-y-3">
          {HOME_FAQ.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-slate-800">{f.q}</dt>
              <dd className="mt-1">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
