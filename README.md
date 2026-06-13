# 골든래빗 일정 대시보드

2025년 12월 골든래빗 일정을 한눈에 확인할 수 있는 Next.js 대시보드입니다.

## 기능

- **요약 카드**: 전체 / 완료 / 미완료 / 이번 주 남은 일정
- **월간 캘린더**: 부서별 색상, 완료 상태, 날짜별 일정 미리보기
- **오늘 & 다가오는 일정**: 오늘 일정과 다음 7일 타임라인
- **필터 & 검색**: 부서, 진행 상태, 키워드 검색
- **리스트 뷰**: 날짜별 그룹 일정 목록
- **일정 상세**: 클릭 시 슬라이드 패널로 상세 정보 확인

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

## 데이터 갱신

스프레드시트 내용을 수정한 경우 [`data/schedule.json`](data/schedule.json) 파일을 업데이트한 뒤 개발 서버를 재시작하거나 다시 배포합니다.

## 기술 스택

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- date-fns

## 프로젝트 구조

```
app/                  # 페이지 및 전역 스타일
components/dashboard/ # 대시보드 UI 컴포넌트
components/ui/        # 공통 UI 요소
data/schedule.json    # 일정 스냅샷 데이터
lib/                  # 일정 파싱, 필터, 통계 유틸
types/                # TypeScript 타입 정의
```
