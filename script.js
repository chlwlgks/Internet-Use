const projects = {
  lumotion: {
    label: '01 / iOS APPLICATION', title: 'Lumotion', intro: 'HDR 사진을 영상으로 만들고, 영상에서 원하는 장면을 사진으로 저장하는 앱입니다.',
    sections: [
      ['사진을 영상으로', 'HDR 사진 한 장을 5초 동안 보여 주는 세로 9:16 HLG 영상으로 변환합니다. 검은 여백을 두어 사진 전체를 담거나, 사진 중앙을 기준으로 잘라 화면을 채울 수 있습니다.'],
      ['영상에서 사진 꺼내기', '영상의 각 프레임을 JPEG 사진으로 추출합니다. 결과를 격자에서 살펴보고 한 장씩 선택해 저장하거나 전체를 한 번에 저장할 수 있습니다.'],
      ['사용 기술', 'Swift · SwiftUI · AVFoundation · Core Image']
    ]
  },
  quitly: {
    label: '02 / macOS UTILITY', title: 'Quitly', intro: '마지막 창을 닫을 때 앱도 함께 종료하고 싶을 때 쓰는 macOS 메뉴 막대 도구입니다.',
    sections: [
      ['앱별 설정', '손쉬운 사용 권한을 허용한 뒤 메뉴 막대에서 자동 종료할 앱을 직접 선택합니다.'],
      ['종료를 요청하는 시점', '사용자가 마지막 창의 빨간 닫기 버튼을 클릭하면, Quitly는 창 목록이 비었는지 두 번 확인하고 앱에 정상 종료를 요청합니다. 다른 창이나 저장 대화상자가 남아 있거나 창 상태를 확인할 수 없으면 종료 요청을 건너뜁니다.'],
      ['사용 기술', 'Swift · SwiftUI · macOS Accessibility']
    ]
  },
  meetplan: {
    label: '03 / TEAM PROJECT', title: 'MeetPlan', intro: '모임 참여자들의 시간표를 비교해 모두가 만날 수 있는 시간을 추천합니다.',
    sections: [
      ['팀이 구현한 기능', '참여자가 각자의 시간표 이미지를 올리면 수업 요일과 시작·종료 시각을 추출합니다. 3인 팀이 이미지 인식과 일정 계산을 연결해, 모두의 수업 시간을 피해 만날 수 있는 시간대를 보여 주도록 구현했습니다.'],
      ['내가 맡은 부분', '조장을 맡았고, 시간표 이미지에서 수업 시간을 추출하는 코드를 구현했습니다. 이미지 크기에 맞춰 분석 좌표를 조정하고, 인식에 실패한 시간표가 빈 일정으로 계산되지 않도록 처리했습니다.'],
      ['사용 기술', 'Python · Streamlit · 이미지 처리']
    ]
  },
  naru: {
    label: '04 / iOS APPLICATION', title: 'Naru', intro: '다른 앱에서 일본어 영상을 보면서 한국어 자막을 읽을 수 있는 iOS 앱입니다.',
    sections: [
      ['음성에서 자막까지', '일본어 음성 인식 모델과 일본어·한국어 번역 모델을 준비합니다. 사용자가 화면 캡처를 승인하면 다른 앱의 시스템 오디오에서 일본어 음성을 인식하고, 인식한 문장을 한국어로 번역합니다.'],
      ['자막 표시', '번역한 문장을 화면 속 화면(PiP) 창에 표시해 영상을 보는 동안에도 자막을 읽을 수 있습니다. 자막 창을 닫은 뒤에도 번역은 계속되며, 앱의 종료 버튼으로 캡처와 번역을 함께 끝낼 수 있습니다.'],
      ['사용 기술', 'Swift · SwiftUI · ScreenCaptureKit · Speech · Translation · AVKit']
    ]
  },
  'daily-dongsan': {
    label: '05 / iOS APPLICATION', title: 'Daily Dongsan', intro: '급식과 학사일정을 살펴보고 내 수업에 맞춘 시간표를 확인하는 학교생활 앱입니다.',
    sections: [
      ['개인 시간표 만들기', '과목 설정에서 과목을 추가하고 이름을 입력합니다. 시간표에서 수업이 있는 요일과 교시를 탭해 선택하고, 다시 탭하면 선택을 해제할 수 있습니다.'],
      ['시간표에 반영하기', '선택한 칸에 과목명이 어떻게 표시되는지 편집하면서 확인할 수 있습니다. 저장한 과목과 교시 정보는 SwiftData에 보관하고, 기본 시간표에 반영해 개인 시간표를 구성합니다.'],
      ['사용 기술', 'Swift · SwiftUI · SwiftData']
    ]
  }
};
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => {
    const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('[data-category]').forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
}));
const dialog = document.querySelector('#project-dialog');
function showDetails(data) {
  document.querySelector('#dialog-label').textContent = data.label;
  document.querySelector('#dialog-title').textContent = data.title;
  document.querySelector('#dialog-intro').textContent = data.intro;
  const body = document.querySelector('#dialog-body'); body.replaceChildren();
  data.sections.forEach(([heading, content]) => {
    const title = document.createElement('h3'); title.textContent = heading; body.append(title);
    const element = document.createElement(Array.isArray(content) ? 'ul' : 'p');
    if (Array.isArray(content)) content.forEach(text => { const li = document.createElement('li'); li.textContent = text; element.append(li); });
    else element.textContent = content;
    body.append(element);
  });
  dialog.showModal(); dialog.scrollTop = 0; document.body.style.overflow = 'hidden';
}
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => showDetails(projects[button.dataset.project])));
if (dialog) {
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
document.querySelector('.dialog-done').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { document.body.style.overflow = ''; });
dialog.addEventListener('click', event => { const rect = dialog.getBoundingClientRect(); if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close(); });
}

// dday_sample.html의 Date 객체와 날짜 차이 계산 흐름을 사용합니다.
const ddayForm = document.querySelector('#dday-form');
if (ddayForm) {
  const input = document.querySelector('#target-date');
  const result = document.querySelector('#dday-value');
  const description = document.querySelector('#dday-description');
  input.addEventListener('input', () => {
    result.textContent = 'D-?';
    description.textContent = input.value ? '날짜 계산하기를 눌러 주세요.' : '목표 날짜를 선택해 주세요.';
  });
  ddayForm.addEventListener('submit', event => {
    event.preventDefault();

    // 오늘의 현지 연·월·일과 입력한 날짜를 모두 UTC 자정으로 비교한다.
    const today = new Date();
    const now = new Date(0);
    now.setUTCFullYear(today.getFullYear(), today.getMonth(), today.getDate());
    const targetDate = input.valueAsDate;

    // 4. 날짜 차이 계산 (밀리초 단위)
    let diffMs = targetDate.getTime() - now.getTime();

    // 5. 밀리초를 일 단위로 변환
    let diffDay = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    // 6. document.write() 대신 기존 결과 영역의 글자를 바꿉니다.
    if (diffDay === 0) {
      result.textContent = 'D-Day';
      description.textContent = input.value + ' · D-Day 입니다!';
    } else if (diffDay > 0) {
      result.textContent = 'D-' + diffDay;
      description.textContent = input.value + ' · ' + diffDay + '일 남았습니다.';
    } else {
      result.textContent = 'D+' + Math.abs(diffDay);
      description.textContent = input.value + ' · ' + Math.abs(diffDay) + '일 지났습니다.';
    }
  });
}

// random_sample.html의 String → Array → Math 순서를 사용합니다.
const randomForm = document.querySelector('#random-form');
if (randomForm) {
  const input = document.querySelector('#random-items');
  let drawCount = 0;
  let timer = null;
  const drawButton = randomForm.querySelector('button');
  function stopDraw() {
    clearTimeout(timer);
    timer = null;
    drawButton.disabled = false;
    result.parentElement.removeAttribute('aria-busy');
    result.classList.remove('rolling');
  }
  const result = document.querySelector('#random-value');
  const description = document.querySelector('#random-description');
  input.addEventListener('input', () => {
    input.setCustomValidity('');
    stopDraw();
    result.textContent = '뽑기 결과';
    description.textContent = '';
  });
  randomForm.addEventListener('submit', event => {
    event.preventDefault();

    if (timer !== null) return;
    // 1. prompt() 대신 화면의 입력란에서 문자열을 가져옵니다.
    let inputString = input.value;

    // 2. 줄바꿈도 쉼표로 바꾼 뒤 split(',')으로 배열을 만듭니다.
    inputString = inputString.replace(/\r?\n/g, ',');
    let items = inputString.split(',');

    // 빈 항목과 중복을 제외하는 부분만 예제에 추가했습니다.
    let cleanedItems = [];
    for (let i = 0; i < items.length; i++) {
      let item = items[i].trim();
      if (item !== '' && !cleanedItems.includes(item)) {
        cleanedItems.push(item);
      }
    }
    items = cleanedItems;
    if (items.length === 0) {
      input.setCustomValidity('뽑을 항목을 하나 이상 입력해 주세요.');
      input.reportValidity();
      return;
    }

    // 3. Math.random()과 Math.floor()로 랜덤 인덱스 뽑기
    let index = Math.floor(Math.random() * items.length);
    let choice = items[index].trim();

    // 4. document.write() 대신 결과 영역에 텍스트로 출력합니다.
    function finishDraw() {
      result.textContent = choice;
      drawCount += 1;
      description.textContent = drawCount +
        '번째 뽑기 · ' + items.length + '개 중 선택했습니다. 다시 뽑으면 같은 항목이 나올 수도 있어요.';
      stopDraw();
    }

    if (items.length === 1 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishDraw();
      return;
    }

    // 추첨 결과는 한 번만 정하고, 화면에 보이는 후보만 점차 느리게 바꿉니다.
    drawButton.disabled = true;
    result.parentElement.setAttribute('aria-busy', 'true');
    result.classList.add('rolling');
    description.textContent = '뽑는 중…';
    let frame = 0;
    function roll() {
      result.textContent = items[frame % items.length];
      frame++;
      timer = setTimeout(frame < 10 ? roll : finishDraw, 45 + frame * 10);
    }
    roll();
  });
}
