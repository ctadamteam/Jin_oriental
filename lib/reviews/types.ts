/**
 * 비로그인 클라이언트(브라우저)에 안전하게 전달할 수 있는 공개용 진료후기 요약 타입입니다.
 * 상세 본문(detailContent) 및 사진 경로는 포함하지 않습니다.
 */
export interface PublicReviewSummary {
  id: number;
  label: string;
  previewLine: string;
  meta: string;
}

/**
 * 2단계 로그인 연동 후 인증된 API 응답에서만 사용하는 상세 후기 타입입니다.
 */
export interface AuthenticatedReviewDetail extends PublicReviewSummary {
  detailContent: string;
}
