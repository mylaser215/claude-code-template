# 05-disposable: 일회용 도구

데이터 분석 및 Docker 관리용 일회용 도구 모음입니다. 임시로 필요한 환경을 빠르게 구성할 수 있습니다.

## 서비스 구성

### Jupyter Notebook (포트 8888)
- **이미지**: jupyter/scipy-notebook:latest
- **용도**: 데이터 분석, 실험용 Python 노트북
- **특징**:
  - SciPy, NumPy, Pandas 등 과학 라이브러리 포함
  - `./notebooks` 디렉터리에 작업 파일 저장
  - 토큰 기반 인증 (환경변수로 설정 가능)
- **접속 URL**: `http://localhost:8888`
- **기본 토큰**: `changeme` (.env 파일에서 변경 권장)

### Portainer CE (포트 9000, 9443)
- **이미지**: portainer/portainer-ce:latest
- **용도**: Docker 컨테이너 및 이미지 웹 GUI 관리
- **특징**:
  - Docker 소켓 마운트로 호스트 Docker 액세스
  - 영속성을 위해 `portainer_data` 볼륨 사용
  - HTTPS(9443) 및 HTTP(9000) 지원
- **접속 URL**: `http://localhost:9000` 또는 `https://localhost:9443`
- **초기 설정**: 첫 접속 시 관리자 계정 생성

## 사용법

### 전체 서비스 실행 (백그라운드)
```bash
docker compose up -d
```

### 개별 서비스 실행

**Jupyter만 실행**:
```bash
docker compose up jupyter
```

**Portainer만 실행**:
```bash
docker compose up portainer
```

### 서비스 종료
```bash
docker compose down
```

### 볼륨 포함 완전 제거
```bash
docker compose down -v
```

### 로그 확인
```bash
docker compose logs -f jupyter
docker compose logs -f portainer
```

## 환경 변수 설정

`.env.example`을 참고하여 `.env` 파일을 생성하세요:

```bash
cp .env.example .env
```

**수정 가능한 설정**:
- `JUPYTER_TOKEN`: Jupyter 접근 토큰 (기본값: changeme)

## 보안 주의사항

### Jupyter
- 기본 토큰 `changeme`에서 **반드시 변경**하세요
- `.env` 파일을 생성하고 강력한 토큰으로 설정
- 공개 네트워크에서는 리버스 프록시와 함께 사용 권장

### Portainer
- 첫 접속 시 강력한 관리자 비밀번호 설정 필수
- 포트 9000, 9443을 외부에 노출하지 마세요
- 로컬 개발 환경에서만 사용 권장
- 프로덕션 환경에서는 HTTPS 인증서 교체 필수

### Docker 소켓 보안
- Portainer는 호스트의 Docker 소켓에 접근합니다
- 신뢰할 수 있는 환경에서만 사용하세요
- 프로덕션에서는 Docker API 토큰 기반 인증 고려

## 네트워크

- `disposable-net`: 두 서비스가 통신하기 위한 내부 브릿지 네트워크
- 서비스 간 DNS 이름으로 통신 가능 (`jupyter`, `portainer`)

## 헬스체크

각 서비스는 자동 헬스체크가 설정되어 있습니다:
- **Jupyter**: HTTP 헬스체크 (포트 8888)
- **Portainer**: HTTP 헬스체크 (포트 9000)

상태 확인:
```bash
docker compose ps
```

## 볼륨 관리

### Jupyter 노트북 저장소
```
./notebooks ↔ /home/jovyan/work
```
- 호스트 `notebooks` 디렉터리에 `.ipynb` 파일 저장
- 컨테이너 종료 후에도 파일 유지

### Portainer 데이터
```
portainer_data (명명된 볼륨) ↔ /data
```
- Docker 관리 볼륨으로 설정 및 접근 기록 저장
- 조회: `docker volume ls | grep portainer`
- 정리: `docker volume rm portainer_data` (down -v 사용)

## 문제 해결

### Jupyter 접속 실패
```bash
# 로그 확인
docker compose logs jupyter

# 포트 충돌 확인
netstat -tulpn | grep 8888
```

### Portainer 접속 실패
```bash
# 로그 확인
docker compose logs portainer

# 포트 충돌 확인
netstat -tulpn | grep 9000
```

### 권한 문제
```bash
# 노트북 디렉터리 권한 확인
ls -la ./notebooks

# Docker 소켓 접근 확인
ls -l /var/run/docker.sock
```

## 예제

### Jupyter에서 데이터 분석
1. `http://localhost:8888`에 접속
2. 토큰 입력 (기본값: changeme)
3. New → Python 3 Notebook 생성
4. 데이터 분석 코드 작성 및 실행

### Portainer에서 컨테이너 관리
1. `http://localhost:9000`에 접속
2. 관리자 계정 생성
3. Local Docker 환경 연결
4. Containers 메뉴에서 실행 중인 컨테이너 모니터링

## 참고

- [Jupyter Notebook 공식 문서](https://jupyter.org/)
- [Portainer 공식 문서](https://docs.portainer.io/)
- Docker Compose v3.8 문법 사용
