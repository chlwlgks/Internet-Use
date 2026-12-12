// Safari의 일부 입력기에서는 한 번의 탭이 pointerup → pointerdown 순서로 전달된다.
// 나중에 만들어지는 댓글 수정·저장·취소 버튼도 같은 방식으로 처리합니다.
const practiceButtons = ':is(#comment-form, #dday-form, #random-form, #pizza-order) button[type="submit"], #commentList .edit, #commentList form button';
{
    let pressedPointer = null;
    let pressedButton = null;
    let earlyRelease = null;
    let handledTarget = null;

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
        document.addEventListener('compositionstart', trackHangul);
        document.addEventListener('keydown', trackHangul);
        document.addEventListener('input', trackHangul);
        function finishHangul(event) {
            const field = editedField;
            if (!event.target.closest(practiceButtons) || event.pointerType !== 'mouse' || event.buttons || !field ||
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
        document.addEventListener('pointerover', finishHangul);
        document.addEventListener('pointermove', finishHangul);
    }

    function activate(button) {
        // 터치 직후 수정 버튼 자리에 생긴 취소 버튼으로 클릭이 전달될 수 있습니다.
        handledTarget = button.closest('#commentList li') || button;
        const field = document.activeElement;
        if (field.matches('input, textarea')) field.blur();
        if (button.type === 'submit') button.form.requestSubmit(button);
        else button.click();
    }

    document.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        const release = earlyRelease;
        earlyRelease = null;
        pressedPointer = event.pointerId;
        handledTarget = null;
        pressedButton = event.target.closest(practiceButtons);
        if (!pressedButton) return;

        event.preventDefault();
        if (release && pressedButton.contains(release.target) && release.pointerId === event.pointerId &&
            Math.abs(event.timeStamp - release.timeStamp) < 250 &&
            Math.hypot(event.clientX - release.clientX, event.clientY - release.clientY) < 5) {
            pressedPointer = null;
            activate(pressedButton);
            pressedButton = null;
        }
    });

    document.addEventListener('pointerup', event => {
        if (!event.isPrimary || event.button !== 0) return;
        const startedOnPage = pressedPointer === event.pointerId;
        const button = event.target.closest(practiceButtons);
        pressedPointer = null;
        if (button && startedOnPage && button === pressedButton) {
            if (button.contains(document.elementFromPoint(event.clientX, event.clientY))) activate(button);
        } else if (button && !startedOnPage && event.pointerType === 'mouse') {
            earlyRelease = event;
        }
        pressedButton = null;
    });

    // 포인터로 처리한 동작만 건너뛰고 키보드와 코드로 발생한 클릭은 유지합니다.
    document.addEventListener('click', event => {
        if (event.detail === 0) return;
        if (handledTarget && handledTarget.contains(event.target)) {
            event.preventDefault();
            event.stopPropagation();
        }
        handledTarget = null;
        earlyRelease = null;
    }, true);
    document.addEventListener('pointercancel', () => {
        earlyRelease = null;
        pressedPointer = null;
        pressedButton = null;
    });
}
