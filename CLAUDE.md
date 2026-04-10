# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

할 일 관리(Todo List) 웹 애플리케이션. 프레임워크 없이 순수 HTML, CSS, JavaScript로 구축하며, Tailwind CSS를 스타일링에 사용한다.

## Tech Stack

- HTML5, CSS3, JavaScript (vanilla)
- Tailwind CSS (CDN)
- 빌드 도구 없음 — 정적 파일 기반 프로젝트

## Development

로컬에서 확인하려면 `index.html`을 브라우저로 직접 열거나, 간단한 로컬 서버를 사용:

```bash
npx serve .
```

## Architecture

단일 페이지 Todo 애플리케이션:

- `index.html` — 앱 전체 마크업 (Header, 입력 폼, 필터, 할 일 목록, 푸터)
- `css/style.css` — 커스텀 애니메이션 및 글래스모피즘 스타일
- `js/main.js` — 전체 앱 로직 (CRUD, 필터링, localStorage 저장, 드래그앤드롭, 다크모드)

## Features

- 할 일 추가/수정/삭제/완료 토글 (CRUD)
- 필터링 (전체/진행 중/완료)
- LocalStorage 기반 데이터 영속성
- 드래그 앤 드롭 순서 변경
- 다크모드/라이트모드 토글
- 모바일 우선 반응형 디자인
- 글래스모피즘 + 그라데이션 디자인

## Conventions

- 모바일 우선(mobile-first) 반응형 디자인
- 스타일링은 Tailwind 유틸리티 클래스 우선, 필요 시 커스텀 CSS 보조
- 시맨틱 HTML 태그 사용
- 한국어 콘텐츠 기반
- 데이터는 localStorage에 JSON 배열로 저장 (키: 'todos')
- 테마 설정은 localStorage에 저장 (키: 'theme')
