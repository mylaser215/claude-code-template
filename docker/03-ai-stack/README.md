# Self-hosted AI Stack (Ollama + Open WebUI + OpenCode)

로컬 환경에서 LLM(대형언어모델)을 실행하고 관리하는 완전한 AI 스택입니다.
GPU가 없는 CPU 환경에 최적화되어 있습니다.

## Compose 파일 2종
| 파일 | 용도 |
|------|------|
| `docker-compose.yml` | Ollama + Open WebUI (웹 채팅) |
| `docker-compose.opencode.yml` | OpenCode (터미널 AI 코딩) |

## 서비스 구성

### 1. Ollama (포트 11434)
- **역할**: 로컬 LLM 실행 엔진
- **특징**: 모델을 로컬에 다운로드 후 인퍼런스(추론) 실행
- **데이터**: `/root/.ollama` (모델 저장소)
- **CPU 모드**: GPU 없이 CPU만으로 동작

### 2. Open WebUI (포트 3000)
- **역할**: ChatGPT 스타일의 웹 기반 UI
- **특징**: Ollama와 통신하여 대화형 인터페이스 제공
- **접속**: http://localhost:3000
- **데이터**: `/app/backend/data` (사용자 설정, 채팅 이력)

### 3. OpenCode (터미널 AI 코딩)
- **역할**: 터미널에서 AI 기반 코드 작성/편집
- **Compose**: `docker-compose.opencode.yml` (별도 파일)
- **특징**: Anthropic/OpenAI API 키 필요
- **참고**: 프로젝트 아카이브됨, 후속 프로젝트 Crush 존재

```bash
# OpenCode 실행
cp .env.example .env  # API 키 설정
docker compose -f docker-compose.opencode.yml run --rm opencode
```

## 빠른 시작

### 1. 서비스 시작
```bash
cd docker/03-ai-stack
docker compose up -d
```

### 2. 모델 다운로드 (선택)
첫 시작 시 모델을 직접 다운로드하거나, Open WebUI에서 설정할 수 있습니다.

**CLI로 모델 다운로드:**
```bash
# 작은 모델 (1B, ~500MB, 빠름)
docker compose exec ollama ollama pull llama3.2:1b

# 다른 옵션들
docker compose exec ollama ollama pull phi3:mini
docker compose exec ollama ollama pull gemma2:2b
docker compose exec ollama ollama pull qwen2:1.5b
```

### 3. 웹 UI 접속
브라우저에서 http://localhost:3000 열기

### 4. 첫 로그인
- 초기 접속 시 회원가입 페이지 표시
- 첫 번째 사용자가 관리자(Admin)가 됨
- 계정 생성 후 로그인

## CPU 환경 추천 모델

| 모델명 | 크기 | 메모리 | 특징 |
|--------|------|--------|------|
| llama3.2:1b | ~500MB | 2-3GB | 가장 가볍고 빠름 |
| phi3:mini | ~390MB | 2GB | Microsoft 경량 모델 |
| gemma2:2b | ~1.3GB | 3-4GB | Google 품질 좋음 |
| qwen2:1.5b | ~900MB | 3GB | 알리바바, 한국어 지원 |
| mistral:7b | ~4GB | 8GB+ | 더 큰 성능, 더 많은 리소스 필요 |

## 리소스 가이드

### CPU 환경에서의 성능 기대치

- **1B 모델**: ~5-15초/응답 (권장)
- **2B 모델**: ~15-30초/응답
- **7B 모델**: 1-3분/응답 (CPU 환경에서는 매우 느림)

**최소 권장사항:**
- CPU: 4 코어 이상
- RAM: 8GB 이상 (16GB 권장)
- 디스크: 모델 크기 + 5GB 여유

## 데이터 영속성

### Named Volumes 사용

```yaml
ollama_data:      # Ollama 모델 저장소
open_webui_data:  # Open WebUI 사용자 데이터
```

- Docker가 자동으로 관리
- 컨테이너 삭제 후에도 데이터 유지
- 새 컨테이너 시작 시 자동으로 마운트

**볼륨 확인:**
```bash
docker volume ls | grep -E "ollama|webui"
```

## 주요 명령어

### 서비스 관리
```bash
# 서비스 시작
docker compose up -d

# 서비스 중지
docker compose down

# 로그 확인
docker compose logs -f ollama
docker compose logs -f open-webui

# 서비스 상태
docker compose ps
```

### 모델 관리
```bash
# 모든 모델 목록 (Ollama 실행 중)
docker compose exec ollama ollama list

# 모델 제거
docker compose exec ollama ollama rm llama3.2:1b

# 모델 정보 확인
docker compose exec ollama ollama show llama3.2:1b
```

### 데이터 관리
```bash
# 볼륨 삭제 (주의: 데이터 손실)
docker volume rm 03-ai-stack_ollama_data
docker volume rm 03-ai-stack_open_webui_data

# 볼륨 위치 확인
docker volume inspect 03-ai-stack_ollama_data
```

## 문제 해결

### Ollama 연결 실패
```
Error: failed to connect to ollama
```
**해결:**
1. Ollama 컨테이너 실행 확인: `docker compose ps`
2. 헬스체크 상태 확인: `docker compose exec ollama curl http://localhost:11434/api/tags`
3. 로그 확인: `docker compose logs ollama`
4. 컨테이너 재시작: `docker compose restart ollama`

### Open WebUI에서 모델이 보이지 않음
```
No models available
```
**해결:**
1. Ollama에 모델이 있는지 확인: `docker compose exec ollama ollama list`
2. 모델 다운로드: `docker compose exec ollama ollama pull llama3.2:1b`
3. Open WebUI 새로고침 (Ctrl+F5)
4. Ollama 연결 설정 확인: Settings → Models 메뉴

### 메모리 부족으로 응답 속도 느림
- 더 작은 모델로 변경 (1B 추천)
- 다른 애플리케이션 종료
- 호스트 RAM 확인

### 컨테이너가 자동 종료됨
**원인:** 메모리 부족 또는 CPU 과부하
**해결:**
```bash
# 로그 확인
docker compose logs ollama

# 시스템 리소스 확인
docker stats

# 더 작은 모델 사용
docker compose exec ollama ollama pull phi3:mini
```

## 고급 설정

### 환경 변수 커스터마이징
`.env` 파일 생성 후:
```env
OLLAMA_HOST=0.0.0.0
WEBUI_PORT=3000
```

### 포트 변경
`docker-compose.yml` 수정:
```yaml
ports:
  - "11435:11434"    # Ollama
  - "3001:8080"      # Open WebUI
```

## 네트워크 정보

- **네트워크 이름**: `ai-network` (bridge)
- **Ollama 내부 URL**: `http://ollama:11434`
- **Open WebUI 내부 URL**: `http://open-webui:8080`

## 참고 링크

- [Ollama 공식](https://ollama.ai)
- [Open WebUI GitHub](https://github.com/open-webui/open-webui)
- [모델 라이브러리](https://ollama.ai/library)

## 라이선스
- Ollama: MIT
- Open WebUI: MIT
