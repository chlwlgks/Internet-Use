// Safari의 일부 입력기에서는 한 번의 탭이 pointerup → pointerdown 순서로 전달된다.
const practiceForms = document.querySelectorAll('#comment-form, #dday-form, #random-form, #pizza-order');
practiceForms.forEach(form => {
    const button = form.querySelector('button[type="submit"]');
    let pressedPointer = null;
    let pressedOnButton = false;
    let earlyRelease = null;
    let handledRelease = false;

    // macOS Safari에서는 한글 조합을 끝내는 데 첫 클릭이 사용될 수 있다.
    // 버튼으로 마우스를 옮기면 조합만 확정하고 입력 위치는 그대로 유지한다.
    if (/Macintosh/.test(navigator.userAgent) && /Version\/.*Safari\//.test(navigator.userAgent)) {
        let editedField = null;
        function trackHangul(event) {
            const field = event.target;
            if (field.matches('input[type="text"], textarea') &&
                (event.type === 'compositionstart' || event.isComposing ||
                 event.keyCode === 229 || /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(field.value))) {
                editedField = field;
            }
        }
        form.addEventListener('compositionstart', trackHangul);
        form.addEventListener('keydown', trackHangul);
        form.addEventListener('input', trackHangul);
        function finishHangul(event) {
            const field = editedField;
            if (event.pointerType !== 'mouse' || event.buttons || !field ||
                field !== document.activeElement) return;
            const value = field.value;
            const start = field.selectionStart;
            const end = field.selectionEnd;
            const direction = field.selectionDirection;
            field.blur();
            field.focus({ preventScroll: true });
            if (value === field.value) field.setSelectionRange(start, end, direction);
            editedField = null;
        }
        button.addEventListener('pointerenter', finishHangul);
        button.addEventListener('pointermove', finishHangul);
    }

    function submit() {
        handledRelease = true;
        const field = document.activeElement;
        if (field.form === form && field.matches('input, textarea')) field.blur();
        form.requestSubmit(button);
    }

    document.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        const release = earlyRelease;
        earlyRelease = null;
        pressedPointer = event.pointerId;
        handledRelease = false;
        pressedOnButton = button.contains(event.target);
        if (!pressedOnButton) return;

        event.preventDefault();
        if (release && release.pointerId === event.pointerId &&
            Math.abs(event.timeStamp - release.timeStamp) < 250 &&
            Math.hypot(event.clientX - release.clientX, event.clientY - release.clientY) < 5) {
            pressedPointer = null;
            submit();
        }
    });

    document.addEventListener('pointerup', event => {
        if (!event.isPrimary || event.button !== 0) return;
        const startedOnPage = pressedPointer === event.pointerId;
        pressedPointer = null;
        if (!button.contains(event.target)) return;
        if (startedOnPage && pressedOnButton) {
            handledRelease = true;
            if (button.contains(document.elementFromPoint(event.clientX, event.clientY))) submit();
        } else if (!startedOnPage && event.pointerType === 'mouse') {
            earlyRelease = event;
        }
    });

    // 포인터로 이미 제출한 경우에만 뒤따르는 기본 클릭을 건너뛴다.
    button.addEventListener('click', event => {
        if (handledRelease && event.detail > 0) event.preventDefault();
        handledRelease = false;
        earlyRelease = null;
    });
    document.addEventListener('pointercancel', () => {
        earlyRelease = null;
        pressedPointer = null;
    });
});
