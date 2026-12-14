-- GPS 위치 이용 동의 (IP 단위, 한 번 동의하면 재요청하지 않음)
CREATE TABLE "GpsConsent" (
    "ip" TEXT NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "consentedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GpsConsent_pkey" PRIMARY KEY ("ip")
);
