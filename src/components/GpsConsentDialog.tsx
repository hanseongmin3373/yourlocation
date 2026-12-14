"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

type GpsConsentDialogProps = {
  open: boolean;
  onAgree: () => void;
  onCancel: () => void;
};

/**
 * GPS 위치 이용 동의 — 브라우저 권한 창보다 먼저 목적·처리 내용을 안내하고 동의를 받는다.
 * 문구는 실제 처리(/api/geolocation/gps)와 일치하게 유지할 것.
 */
export default function GpsConsentDialog({
  open,
  onAgree,
  onCancel,
}: GpsConsentDialogProps) {
  const agreeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    agreeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gps-consent-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="gps-consent-title" className="text-lg font-bold text-slate-900">
          GPS 위치 정보 이용 동의
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          현재 기기의 위치로 더 정확한 위치를 보여드리기 위해 GPS 위치 정보를
          이용합니다. 내용을 확인하고 동의해 주세요.
        </p>

        <dl className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-slate-700">항목</dt>
            <dd className="text-slate-600">기기의 GPS 좌표(위도·경도)와 정확도</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-slate-700">목적</dt>
            <dd className="text-slate-600">
              좌표를 주소로 변환해 지도에 현재 위치 표시
            </dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-slate-700">보관</dt>
            <dd className="text-slate-600">
              비회원: 저장하지 않음 · 회원: 마이페이지 조회 이력에 저장(탈퇴 시
              파기)
            </dd>
          </div>
        </dl>

        <p className="mt-3 text-xs leading-relaxed text-slate-500">
          동의하지 않아도 IP 위치 조회는 그대로 이용할 수 있습니다. 동의 후
          브라우저의 위치 권한 창에서 &lsquo;허용&rsquo;을 눌러야 GPS가
          동작합니다. 자세한 내용은{" "}
          <Link href="/legal/privacy" className="underline" target="_blank">
            개인정보 처리방침
          </Link>
          을 확인하세요.
        </p>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            동의 안 함
          </button>
          <button
            ref={agreeRef}
            type="button"
            onClick={onAgree}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
          >
            동의하고 GPS 사용
          </button>
        </div>
      </div>
    </div>
  );
}
