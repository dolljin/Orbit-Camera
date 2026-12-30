# Orbit Camera

**3D Camera Controller & Keyframe Animation Tool**

웹 기반 3D 시뮬레이션에 적용할 수 있는 카메라 제어 및 영상 제작 플러그인입니다.

기존 시뮬레이션의 환경과 기능을 유지하면서 별도의 카메라 편집 모드를 제공합니다.

---

## 주요 기능

- 듀얼 뷰포트 (Camera View / Perspective View)
- XYZ 축 및 평면 이동
- 카메라 위치 및 타깃 직접 조정
- 카메라 화각(FOV) 및 회전 조절
- 키프레임 기반 카메라 애니메이션
- 카메라 이동 경로 시각화
- 다중 카메라 경로 관리
- 키프레임 복사 및 붙여넣기
- 카메라 프리셋 저장 및 불러오기
- MP4 / WebM 영상 렌더링
- 16:9 / 9:16 / 1:1 화면 비율 지원

---

## AI를 이용한 적용 방법

ChatGPT, Claude, Gemini 등에서 기존 프로젝트와
이 저장소를 함께 제공하고 아래 프롬프트를 입력하세요.

### 공통 적용 프롬프트

```text
아래 GitHub 저장소의 Orbit Camera 플러그인을
현재 제작 중인 프로젝트에 적용해 주세요.

https://github.com/dolljin/Orbit-Camera

1. 기존 시뮬레이션과 디자인, 모든 기능을 유지합니다.
2. 기존 카메라와 조작 방식을 유지합니다.
3. 우측 상단에 'Orbit 카메라' 버튼을 추가합니다.
4. 버튼을 누르면 Orbit 카메라 편집 모드로 전환합니다.
5. 기존 프로젝트의 실제 3D 장면을 사용합니다.
6. 시뮬레이션 재생 시간과 카메라 타임라인을 동기화합니다.
7. 기존 화면으로 복귀할 수 있도록 합니다.
8. 영상 렌더링 및 다운로드 기능을 유지합니다.
9. OrbitCamera.js 원본을 사용하고 기능을 임의로 축소하지 않습니다.
10. 예제용 박스와 예제 장면은 가져오지 않습니다.

README의 기술 가이드를 참고하여 연결하고,
적용 후 기존 기능과 카메라 기능을 테스트해 주세요.

저장소에 접근할 수 없다면 필요한 파일을 요청해 주세요.
```

---

## 직접 적용 방법

프로젝트에 OrbitCamera.js 파일을 추가합니다.

### 1. 스크립트 연결

```html
<script src="./OrbitCamera.js"></script>
```

### 2. 기존 3D 장면 연결

```javascript
const orbit = window.OrbitCamera.attach({
  scene,
  camera,
  renderer,
  controls
});
```

기존 프로젝트의 실제 scene과 camera 변수를 사용합니다.

| 항목 | 설명 | 필수 여부 |
| --- | --- | --- |
| scene | 기존 Three.js 장면 | 필수 |
| camera | 기존 원근 카메라 | 필수 |
| renderer | 기존 렌더러 | 선택 |
| controls | 기존 카메라 컨트롤 | 선택 |

### 3. 애니메이션 동기화

움직이는 시뮬레이션은 아래 예시를 참고하여
프로젝트의 시간 제어 함수와 연결합니다.

```javascript
const orbit = window.OrbitCamera.attach({
  scene,
  camera,
  renderer,
  controls,
  duration: 10,

  getTime: () => currentSeconds,

  seek: seconds => drawAt(seconds),

  onEnter: () => {
    const before = playing;
    playing = false;
    return before;
  },

  onExit: before => {
    playing = before;
  }
});
```

currentSeconds, drawAt, playing은 프로젝트에 맞게 변경합니다.

drawAt은 지정된 절대 시각에 장면을 동기적으로 갱신해야 합니다.

기존 애니메이션 루프에서는 다음 프레임을 예약한 후
orbit.active 상태를 확인하여 중복 갱신을 방지합니다.

---

## 사용 방법

1. Orbit 카메라 버튼을 클릭합니다.
2. 왼쪽 상단에서 프로젝트 이름을 설정합니다.
3. 오른쪽 화면에서 카메라 구도를 조절합니다.
4. 타임라인에서 원하는 시간을 선택합니다.
5. 키프레임을 추가합니다.
6. 시간을 이동하여 새로운 구도를 설정합니다.
7. 재생을 통해 카메라 움직임을 확인합니다.
8. 영상 내보내기를 통해 렌더링합니다.

### 주요 단축키

| 단축키 | 기능 |
| --- | --- |
| K | 키프레임 추가 |
| Ctrl + C | 키프레임 복사 |
| Ctrl + V | 키프레임 붙여넣기 |
| Delete | 키프레임 삭제 |
| Ctrl + Z | 실행 취소 |

---

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| OrbitCamera.js | 카메라 플러그인 본체 |
| demo.html | 실행 예제 |
| scene.js | 예제 3D 장면 |
| lib.js | 예제 라이브러리 |
| cpu.js | 예제 렌더링 보조 기능 |
| README.md | 사용 및 연결 설명서 |

기존 프로젝트에 적용할 때는 OrbitCamera.js를 사용합니다.
나머지 예제용 파일은 실제 프로젝트에 포함할 필요가 없습니다.
재배포 시 포함된 외부 라이브러리의 라이선스를 유지합니다.

---

## 실행 예제

1. GitHub 상단의 Code 버튼을 클릭합니다.
2. Download ZIP을 선택합니다.
3. 압축을 해제합니다.
4. demo.html을 Chrome에서 실행합니다.
5. Orbit 카메라 버튼을 클릭합니다.

---

## 지원 환경

- Three.js 기반 웹 3D 프로젝트
- PerspectiveCamera
- WebGL2 권장
- Google Chrome 권장

다른 3D 엔진 및 특수 렌더링 환경은 별도의 연동이 필요합니다.
HTML 오버레이, 전용 후처리 및 오디오는 자동으로 포함되지 않습니다.

---

**Orbit Camera v1.0**

Developed by dolljin
