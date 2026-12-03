@AGENTS.md

# VERNY 업무 규칙 (작업 전 필수)

- 베르니 관련 업무를 시작하기 전에 **항상 구글 시트 `VERNY_AI_작업허브`를 먼저 읽고** 확인한 다음 처리한다.
  - 시트 ID: `1XHFu0yN1tVCgzqCBkoEp9RJIMPc8KTTZt1w5ZV77Jhs` (Google Drive 커넥터의 read_file_content로 읽기)
  - 탭 구성: `1_전체_진행현황` / `2_이미지·영상_프롬프트` / `3_웹사이트_요청`
  - 클로드 코드 담당 업무는 주로 `3_웹사이트_요청` 탭에 있다. 담당이 "클로드 코드"이고 상태가 대기·예정인 행을 확인한다.
- 참고 기록: `VERNY_업무소통_진행기록` 시트 (ID `1ymQKg3BI3fmmXX-ufTqxH92enzejPye_aGIKZdyZDgo`)
- 시트는 커넥터로 수정할 수 없으므로(canEdit=false), 완료되면 상태 변경을 사용자에게 요청한다.
- 사이트 공개 금지 정보: 휴대폰 번호, 대표 실명. 오프라인 입점처 상호는 별표로 마스킹한다. 폐쇄몰·대량 단가표는 비공개.
- 네이버 스마트스토어는 폐쇄몰로 운영하므로 사이트에서 **링크하지 않는다**. 구매·주문 문의 CTA는 Instagram DM(`INSTAGRAM_DM_URL`)과 메일로 연결한다.
