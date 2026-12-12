// 클릭이나 탭으로 포커스가 이동해도 키보드 탐색 전까지는 외곽선을 숨긴다.
document.addEventListener('pointerdown', () => {
    document.documentElement.classList.add('pointer-input');
}, true);

document.addEventListener('keydown', event => {
    if (!event.metaKey && !event.ctrlKey && !event.altKey) {
        document.documentElement.classList.remove('pointer-input');
    }
}, true);
