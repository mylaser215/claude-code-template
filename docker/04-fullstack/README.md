# 풀스택 배포 세팅 (React + FastAPI + PostgreSQL + Nginx)

## 개요

이 프로젝트는 4계층 아키텍처(4-tier architecture)로 구성된 풀스택 애플리케이션 템플릿입니다.

### 아키텍처

```
Client (Browser)
    ↓
[Nginx - 리버스 프록시] (포트 80)
    ├→ Frontend: React + Vite (포트 5173)
    └→ Backend API (포트 8000)
        ↓
    [FastAPI] (포트 8000)
        ↓
    [PostgreSQL] (포트 5432)
        ↓
    [Named Volume: pg_data]
```

## 스택

- **프론트엔드**: React 18 + Vite (핫 모듈 리로딩 지원)
- **백엔드**: FastAPI + SQLAlchemy ORM
- **데이터베이스**: PostgreSQL 16 (Alpine)
- **리버스 프록시**: Nginx (WebSocket 지원)
- **네트워킹**: Docker named volume (pg_data), bridge network

## 빠른 시작

### 사전 요구사항
- Docker 20.10+
- Docker Compose 5.0+

### 1. 환경 설정

```bash
# .env 파일 생성 (.env.example 기반)
cp .env.example .env
```

### 2. 서비스 시작

```bash
# 백그라운드에서 모든 서비스 시작
docker compose up -d

# 또는 로그를 보면서 시작 (테스트 용)
docker compose up
```

### 3. 헬스 체크

```bash
# 서비스 상태 확인
docker compose ps

# 로그 확인
docker compose logs -f
```

## 접속 URL

| 서비스 | URL | 설명 |
|-------|-----|------|
| Frontend (Nginx 경유) | http://localhost | React 앱 (Nginx 프록시) |
| Frontend (직접 접속) | http://localhost:5173 | React 개발 서버 (핫 리로드) |
| Backend API | http://localhost:8000 | FastAPI 서버 |
| API 문서 (Swagger UI) | http://localhost/api/docs | 또는 http://localhost:8000/docs |
| API 문서 (ReDoc) | http://localhost/api/redoc | 또는 http://localhost:8000/redoc |
| Backend Health | http://localhost/api/health | 헬스 체크 엔드포인트 |

## 개발 워크플로우

### 자동 리로드 (핫 모듈 리로딩)

**프론트엔드 개발**:
1. `frontend/src/` 디렉터리의 파일 수정
2. 브라우저에서 자동으로 리로드됨 (Vite 핫 리로드)

**백엔드 개발**:
1. `backend/app/` 디렉터리의 Python 파일 수정
2. 서버가 자동으로 재시작됨 (uvicorn --reload)

### 로그 확인

```bash
# 전체 로그
docker compose logs

# 특정 서비스 로그 (팔로우 모드)
docker compose logs -f frontend
docker compose logs -f backend
docker compose logs -f db
docker compose logs -f nginx
```

### 데이터베이스 접속

```bash
# PostgreSQL CLI 접속
docker compose exec db psql -U postgres -d app

# SQL 명령 예시:
# \dt                          -- 테이블 목록 조회
# SELECT * FROM information_schema.tables;  -- 모든 테이블 조회
```

### 컨테이너 접속

```bash
# 프론트엔드 컨테이너
docker compose exec frontend sh

# 백엔드 컨테이너
docker compose exec backend bash

# 데이터베이스 컨테이너
docker compose exec db sh

# Nginx 컨테이너
docker compose exec nginx sh
```

## 프로덕션 빌드

### 프론트엔드 빌드

```bash
# 프로덕션용 React 번들 생성
docker compose exec frontend npm run build

# 결과물: frontend/dist/ 디렉터리
```

### 프로덕션 배포를 위한 변경사항

1. **프론트엔드**: `docker-compose.yml`에서 React 개발 서버 대신 정적 파일 서빙 활성화
   ```yaml
   # Dockerfile.frontend 수정: npm run build 후 정적 파일만 제공
   ```

2. **백엔드**: `--reload` 플래그 제거
   ```yaml
   # Dockerfile.backend 수정: CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
   ```

3. **환경 변수**: ENVIRONMENT=production 설정

## 서비스 관리

### 서비스 중지 및 시작

```bash
# 모든 서비스 중지 (데이터 유지)
docker compose down

# 모든 서비스 중지 및 볼륨 삭제
docker compose down -v

# 특정 서비스만 중지/시작
docker compose stop backend
docker compose start backend

# 특정 서비스 재시작
docker compose restart frontend
```

### 이미지 재빌드

```bash
# 모든 이미지 재빌드
docker compose build

# 캐시 무시하고 재빌드
docker compose build --no-cache

# 특정 서비스만 재빌드
docker compose build frontend
```

## 네트워킹

### 서비스 간 통신

- **Frontend → Backend**: `http://backend:8000/api/*` (컨테이너 내부)
- **Nginx → Frontend**: `http://frontend:5173` (Docker 내부 DNS)
- **Nginx → Backend**: `http://backend:8000` (Docker 내부 DNS)
- **Backend → Database**: `postgresql://postgres:postgres@db:5432/app`

네트워크 이름: `fullstack-app-fullstack-net` (compose 자동 생성)

## 데이터 영속성

**PostgreSQL 데이터**는 `pg_data` named volume에 저장됩니다:

```bash
# 모든 볼륨 확인
docker volume ls

# 볼륨 상세 정보
docker volume inspect pg_data

# 볼륨 삭제 (데이터 삭제)
docker volume rm pg_data
```

## 문제 해결

### Nginx 연결 거부

```bash
# Nginx 설정 확인
docker compose exec nginx nginx -t

# Nginx 재시작
docker compose restart nginx
```

### 포트 충돌

기존 포트 사용 중인 경우 `docker-compose.yml`에서 포트 매핑 변경:

```yaml
ports:
  - "8080:5173"  # 5173 대신 8080 사용
```

### 데이터베이스 연결 오류

```bash
# DB 서비스 헬스 체크
docker compose exec db pg_isready -U postgres

# DB 로그 확인
docker compose logs db
```

### 메모리 부족

Docker 리소스 제한 설정 (프로덕션):

```yaml
services:
  frontend:
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
```

## 개발 팁

### API 테스트

```bash
# 백엔드 헬스 체크
curl http://localhost:8000/api/health

# API 정보
curl http://localhost:8000/api/info

# Swagger UI로 테스트 (브라우저)
http://localhost:8000/docs
```

### 프론트엔드 디버깅

브라우저 개발자 도구 (F12) 사용:
- Console: JavaScript 에러 확인
- Network: API 요청/응답 확인
- Sources: 소스 코드 디버깅 (Vite 소스맵 지원)

### 환경 변수 확인

```bash
# 컨테이너 환경 변수 확인
docker compose exec backend env
```

## 파일 구조

```
04-fullstack/
├── docker-compose.yml       # 서비스 정의
├── Dockerfile.frontend      # React 빌드 설정
├── Dockerfile.backend       # FastAPI 빌드 설정
├── .env.example             # 환경 변수 템플릿
├── README.md                # 이 파일
├── frontend/
│   ├── package.json         # npm 의존성
│   ├── vite.config.js       # Vite 설정
│   ├── index.html           # HTML 진입점
│   └── src/
│       ├── main.jsx         # React 진입점
│       └── App.jsx          # 메인 컴포넌트
├── backend/
│   ├── requirements.txt      # Python 의존성
│   └── app/
│       ├── __init__.py       # 패키지 초기화
│       └── main.py          # FastAPI 앱
└── nginx/
    └── nginx.conf           # Nginx 설정
```

## 확장 가능한 항목

1. **SQLAlchemy 모델 추가**: `backend/app/models.py` 생성
2. **마이그레이션**: Alembic 설정 (`alembic init migrations`)
3. **인증**: JWT 토큰 기반 인증 추가
4. **테스트**: pytest (백엔드), Vitest (프론트엔드)
5. **CI/CD**: GitHub Actions 워크플로우

## 라이센스

MIT

## 참고

- [FastAPI 문서](https://fastapi.tiangolo.com/)
- [React 문서](https://react.dev/)
- [Vite 문서](https://vitejs.dev/)
- [PostgreSQL 문서](https://www.postgresql.org/docs/)
