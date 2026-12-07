import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { LOOKUP_ABSORB_SOURCE } from "@/lib/crowd-ip-db";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

type AbsorbRow = {
  ip: string;
  sido: string | null;
  sigungu: string | null;
  dong: string | null;
  accuracyM: number;
  updatedAt: Date;
};

/**
 * LOOKUP_ABSORB(조회 자동저장)로 쌓인 crowd-db 항목 정리.
 *
 * 정합성 버그(좌표와 다른 시군구 저장) 시기에 흡수된 데이터를 제거한다.
 * source='lookup-absorb' 만 대상 → 원본 crowd DB(70k)·GPS 등록·mylocation
 * 임포트 데이터는 전혀 건드리지 않는다. 지워진 항목은 다음 조회 시 수정된
 * 로직으로 올바르게 재계산된다.
 *
 * GEO_DEBUG_KEY 미설정 시 404.
 * 미리보기:  GET /api/admin/cleanup-absorb?key=KEY
 * 실제 삭제: GET /api/admin/cleanup-absorb?key=KEY&mode=delete
 * 불일치만:  GET /api/admin/cleanup-absorb?key=KEY&mode=delete&only=mismatch
 */
export async function GET(request: NextRequest) {
  const debugKey = process.env.GEO_DEBUG_KEY?.trim();
  if (!debugKey) return new NextResponse("Not found", { status: 404 });

  const sp = request.nextUrl.searchParams;
  if (sp.get("key")?.trim() !== debugKey) {
    return new NextResponse("Not found", { status: 404 });
  }

  const mode = sp.get("mode") || "count";
  const only = sp.get("only") || "all";

  const total = await prisma.ipLocationEntry.count({
    where: { source: LOOKUP_ABSORB_SOURCE },
  });

  // 표본 + 의심(시도·시군구가 서로 다른 광역에 속하는 불가능 조합) 탐지용
  const rows = await prisma.ipLocationEntry.findMany({
    where: { source: LOOKUP_ABSORB_SOURCE },
    select: {
      ip: true,
      sido: true,
      sigungu: true,
      dong: true,
      accuracyM: true,
      updatedAt: true,
    },
    orderBy: { updatedAt: "desc" },
  });

  // 불가능 조합 휴리스틱: 광역시/도 이름과 흔한 교차 오류 패턴
  const mismatched = (rows as AbsorbRow[]).filter((r) =>
    isImpossibleSidoSigungu(r.sido, r.sigungu),
  );

  if (mode !== "delete") {
    return NextResponse.json({
      mode: "preview",
      source: LOOKUP_ABSORB_SOURCE,
      total,
      suspectedMismatch: mismatched.length,
      mismatchSample: mismatched.slice(0, 30),
      recentSample: rows.slice(0, 15),
    });
  }

  let deleted = 0;
  if (only === "mismatch") {
    const ips = mismatched.map((r: AbsorbRow) => r.ip);
    if (ips.length > 0) {
      const res = await prisma.ipLocationEntry.deleteMany({
        where: { source: LOOKUP_ABSORB_SOURCE, ip: { in: ips } },
      });
      deleted = res.count;
    }
  } else {
    const res = await prisma.ipLocationEntry.deleteMany({
      where: { source: LOOKUP_ABSORB_SOURCE },
    });
    deleted = res.count;
  }

  return NextResponse.json({
    mode: "delete",
    only,
    deleted,
    remaining: total - deleted,
  });
}

/**
 * 시도와 시군구가 명백히 다른 광역에 속하는 "불가능 조합"인지 판정.
 * 고유 시(市)명 → 소속 광역 매핑으로 교차 오류만 잡는다(중구·동구 등
 * 중복 명칭은 판정하지 않아 오탐 없음). 보수적으로 설계.
 */
function normSido(s?: string | null): string {
  if (!s) return "";
  return s
    .replace(/특별자치도|특별자치시|특별시|광역시|자치도|자치시/g, "")
    .replace(/도$/, "")
    .replace(/\s/g, "")
    .trim();
}

// 고유 시/군명 → 광역(정규화) 매핑 (중복 명칭 제외)
const UNIQUE_CITY_TO_SIDO: Record<string, string> = {
  // 경기
  성남시: "경기",
  수원시: "경기",
  고양시: "경기",
  용인시: "경기",
  부천시: "경기",
  안산시: "경기",
  안양시: "경기",
  남양주시: "경기",
  화성시: "경기",
  평택시: "경기",
  의정부시: "경기",
  시흥시: "경기",
  파주시: "경기",
  김포시: "경기",
  광명시: "경기",
  군포시: "경기",
  오산시: "경기",
  이천시: "경기",
  양주시: "경기",
  구리시: "경기",
  안성시: "경기",
  포천시: "경기",
  의왕시: "경기",
  하남시: "경기",
  여주시: "경기",
  동두천시: "경기",
  과천시: "경기",
  // 강원
  원주시: "강원",
  춘천시: "강원",
  강릉시: "강원",
  동해시: "강원",
  속초시: "강원",
  삼척시: "강원",
  태백시: "강원",
  // 충북
  청주시: "충북",
  충주시: "충북",
  제천시: "충북",
  // 충남
  천안시: "충남",
  아산시: "충남",
  서산시: "충남",
  논산시: "충남",
  당진시: "충남",
  공주시: "충남",
  보령시: "충남",
  계룡시: "충남",
  // 전북
  전주시: "전북",
  익산시: "전북",
  군산시: "전북",
  정읍시: "전북",
  남원시: "전북",
  김제시: "전북",
  // 전남
  여수시: "전남",
  순천시: "전남",
  목포시: "전남",
  광양시: "전남",
  나주시: "전남",
  // 경북
  포항시: "경북",
  구미시: "경북",
  경주시: "경북",
  경산시: "경북",
  안동시: "경북",
  김천시: "경북",
  영주시: "경북",
  영천시: "경북",
  상주시: "경북",
  문경시: "경북",
  // 경남
  창원시: "경남",
  김해시: "경남",
  진주시: "경남",
  양산시: "경남",
  거제시: "경남",
  통영시: "경남",
  사천시: "경남",
  밀양시: "경남",
  // 제주
  제주시: "제주",
  서귀포시: "제주",
};

function isImpossibleSidoSigungu(
  sido?: string | null,
  sigungu?: string | null,
): boolean {
  if (!sido || !sigungu) return false;
  const belongs = UNIQUE_CITY_TO_SIDO[sigungu.trim()];
  if (!belongs) return false; // 고유명 아님 → 판정 보류(오탐 방지)
  const s = normSido(sido);
  // 서울/부산/대구/인천/대전/울산/세종 등 광역시명도 normSido로 축약됨
  return !s.includes(belongs) && !belongs.includes(s) && s !== belongs;
}
