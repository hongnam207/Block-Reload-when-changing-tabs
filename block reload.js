Object.defineProperty(document, 'visibilityState', {
    get: function () { return 'visible'; }
});
Object.defineProperty(document, 'hidden', {
    get: function () { return false; }
});


const stopEvent = function (event) {
    event.stopImmediatePropagation();
};

document.addEventListener('visibilitychange', stopEvent, true);
window.addEventListener('blur', stopEvent, true);
window.addEventListener('pagehide', stopEvent, true);
document.addEventListener('webkitvisibilitychange', stopEvent, true);

console.log("Đã vô hiệu hóa tính năng tự động reload khi chuyển tab!");