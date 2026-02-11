# B-2: 격리 개발환경 (Isolated Dev Environments)

격리된 Python과 Node.js 개발환경을 Docker Compose로 관리합니다. 호스트 환경 오염 없이 프로젝트별 의존성을 깔끔하게 분리할 수 있습니다.

## 서비스 구성

### 1. python-dev
- **이미지**: python:3.12-slim
- **작업 경로**: /workspace (호스트: ./workspace/python)
- **포트**: 8000:8000 (개발 서버)
- **사전 설치 패키지**:
  - numpy, pandas - 데이터 처리
  - requests, httpx - HTTP 클라이언트
  - pytest - 테스트 프레임워크
  - ruff, black - 린트 및 포매팅

### 2. node-dev
- **이미지**: node:22-slim
- **작업 경로**: /workspace (호스트: ./workspace/node)
- **포트**: 3000:3000 (개발 서버)
- **글로벌 패키지**:
  - typescript, ts-node - TypeScript 환경
  - eslint, prettier - 린트 및 포매팅

## 사용법

### 1. 컨테이너 빌드 및 실행

```bash
# 처음 실행 시 이미지 빌드 (자동)
docker compose up -d

# 컨테이너 상태 확인
docker compose ps

# 컨테이너 중지
docker compose down
```

### 2. 개발 환경 진입

```bash
# Python 개발 환경 진입
docker compose exec python-dev bash

# Node 개발 환경 진입
docker compose exec node-dev bash
```

### 3. 명령 직접 실행

```bash
# Python 스크립트 실행
docker compose exec python-dev python script.py

# Node 스크립트 실행
docker compose exec node-dev node script.js

# TypeScript 실행
docker compose exec node-dev ts-node script.ts

# 패키지 설치
docker compose exec python-dev pip install numpy  # Python
docker compose exec node-dev npm install lodash    # Node (로컬)
```

### 4. 로그 확인

```bash
# 모든 서비스 로그
docker compose logs -f

# 특정 서비스 로그
docker compose logs -f python-dev
docker compose logs -f node-dev
```

## 디렉터리 구조

```
02-dev-env/
├── Dockerfile.python          # Python 이미지 정의
├── Dockerfile.node            # Node 이미지 정의
├── docker-compose.yml         # 서비스 정의
├── README.md                  # 이 문서
└── workspace/
    ├── python/                # Python 작업 디렉터리 (호스트)
    └── node/                  # Node 작업 디렉터리 (호스트)
```

## 주요 특징

### 1. 격리된 환경
- 호스트 머신에 패키지 설치 안 함
- 프로젝트별 독립적인 의존성 관리
- dev-network로 서비스 간 통신 지원

### 2. 영속성 보장
- `workspace/` 디렉터리를 호스트에 마운트
- 컨테이너 삭제해도 코드와 데이터 유지

### 3. 개발 편의성
- stdin_open + tty로 대화형 셸 지원
- 포트 포워딩으로 개발 서버 직접 접근
- PYTHONUNBUFFERED로 Python 출력 즉시 표시

## 패키지 추가 방법

### 방법 1: Dockerfile 수정 (영구적)

**Python 패키지 추가:**
```dockerfile
RUN pip install --no-cache-dir \
    numpy \
    pandas \
    requests \
    # 여기에 추가
    new-package
```

**Node 패키지 추가 (글로벌):**
```dockerfile
RUN npm install -g \
    typescript \
    # 여기에 추가
    new-package
```

수정 후 재빌드:
```bash
docker compose build --no-cache
docker compose up -d
```

### 방법 2: 컨테이너에서 직접 설치 (임시)

```bash
# Python - 임시 (컨테이너 재시작 후 소실)
docker compose exec python-dev pip install package-name

# Node - 로컬 프로젝트에 설치
docker compose exec node-dev npm install package-name
```

## VS Code Dev Container 연동

`.devcontainer/devcontainer.json` 생성:

```json
{
  "name": "Python Dev",
  "dockerComposeFile": "../docker/02-dev-env/docker-compose.yml",
  "service": "python-dev",
  "workspaceFolder": "/workspace",
  "customizations": {
    "vscode": {
      "extensions": [
        "ms-python.python",
        "charliermarsh.ruff"
      ]
    }
  }
}
```

VS Code: F1 > "Dev Containers: Reopen in Container" 선택

## 문제 해결

### 포트 이미 사용 중 에러
```bash
# 기존 컨테이너 확인
docker ps

# 포트 점유 프로세스 확인
lsof -i :8000  # Python
lsof -i :3000  # Node

# 기존 컨테이너 중지
docker compose down
```

### 권한 문제
```bash
# workspace 디렉터리 권한 확인
ls -la workspace/

# 필요 시 소유자 변경
sudo chown -R $USER:$USER workspace/
```

### 이미지 재빌드
```bash
# 캐시 무시하고 재빌드
docker compose build --no-cache

# 기존 이미지 삭제 후 재빌드
docker compose down --rmi all
docker compose up -d
```

## 성능 최적화

1. **이미지 크기**: slim 버전 사용으로 빠른 다운로드
2. **캐시 활용**: 자주 변경 안 되는 패키지는 Dockerfile 상단에 배치
3. **볼륨 성능**: WSL2에서 Windows 경로(/mnt/c) 마운트 피함

## 추가 정보

- [Python 공식 이미지](https://hub.docker.com/_/python)
- [Node.js 공식 이미지](https://hub.docker.com/_/node)
- [Docker Compose 문서](https://docs.docker.com/compose/)
