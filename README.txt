Orbit 카메라 연결 가이드

체험
압축을 풀고 demo.html을 Chrome에서 열어 보세요. ‘정면’을 선택한 뒤 오른쪽 위 ‘Orbit 카메라’를 누르면 첫 구도가 이어집니다. 왼쪽 위 프로젝트 이름을 클릭해 이름을 바꾸세요. 프리셋에 이름이 저장되며 영상 파일명에도 반영됩니다. K로 키를 찍고 시간을 옮겨 구도를 바꾼 다음 다시 K를 누르세요. ‘영상 내보내기’에서 렌더링 후 MP4 다운로드를 누르세요. ‘← 기존 씬’으로 돌아가면 기존 카메라를 그대로 쓸 수 있습니다. 같은 페이지에서 다시 열면 Orbit 작업이 유지됩니다. 새로고침 전에는 프리셋과 영상을 따로 저장하세요.

AI에 프로젝트 원본과 이 ZIP을 함께 첨부할 때 쓸 요청문
“이 프로젝트에서 실제 렌더링에 쓰는 Three.js 씬과 원근 카메라를 찾아 OrbitCamera.js를 연결해 줘. 원래 UI와 카메라, 오브젝트 설정을 유지하고 오른쪽 위에 ‘Orbit 카메라’ 버튼 하나만 추가해 줘. 예제 박스은 가져오지 마. 편집 중에는 원래 카메라 입력과 자동 재생을 멈추고, 움직이는 씬이라면 Orbit의 초 단위 시간과 동기화해 줘. 닫으면 원래 시간과 재생 상태를 복원해 줘. 영상 다운로드와 기존 조작 복귀를 테스트해 줘. 원본이 단일 HTML이면 결과도 단일 HTML로 만들어 줘.”

직접 연결
1. 프로젝트에 OrbitCamera.js를 복사합니다. demo.html, lib.js, scene.js, cpu.js는 체험 전용입니다. 재배포 시 포함된 라이선스를 유지하세요.
2. 프로젝트 초기화 전에 아래 코드를 넣습니다. 단일 HTML은 script 태그 안에 JS 전체를 인라인으로 넣어도 됩니다.
<script src="./OrbitCamera.js"></script>
3. DOM과 카메라가 준비된 뒤 실제 변수가 있는 범위에서 한 번 실행합니다.
const orbit = window.OrbitCamera.attach({ scene, camera, controls, renderer })
필수 값은 THREE.Scene과 THREE.PerspectiveCamera입니다. controls와 renderer가 없는 경우 해당 항목을 빼세요. 직접 만든 탭 버튼이 있으면 옵션에 button: document.querySelector('#orbitTab')을 넣으세요. 씬이나 카메라 인스턴스를 교체할 때는 orbit.destroy() 후 다시 연결하세요.

움직이는 씬
아래 예시에서 playing, currentSeconds, drawAt은 프로젝트에 맞게 바꾸세요. 위의 attach 호출을 대체합니다.
const orbit = window.OrbitCamera.attach({
  scene, camera, controls, renderer, duration: 10,
  getTime: () => currentSeconds,
  seek: seconds => drawAt(seconds),
  onEnter: () => { const before = playing; playing = false; return before },
  onExit: before => { playing = before }
})
기존 루프에서 다음 프레임 예약 직후 if (orbit.active) return 을 넣어 중복 갱신을 막으세요. 복귀 시 프레임 간격 계산도 초기화하세요. drawAt은 지정한 절대 시각에 오브젝트를 동기적으로 배치해야 합니다. 누적 물리 시뮬레이션은 미리 기록한 상태를 이용하세요. 카메라나 원래 UI를 변경하지 마세요. 시간 연결을 생략하면 씬 자체의 움직임은 동기화되지 않습니다.

적용 범위
프로젝트 소스 수정이 필요합니다. 기존 페이지 주소만으로는 연결되지 않습니다. Three.js r160 기반이며 WebGL2 환경을 권장합니다. 별도 렌더러로 같은 씬을 촬영하므로 HTML 자막, 전용 후처리, 오디오 등은 자동 포함되지 않습니다. 다른 엔진이나 iframe 및 인라인 스크립트를 제한하는 환경은 별도 연동이 필요합니다.
