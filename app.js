if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(() => console.log('PWA 已就緒'))
    .catch(err => console.log('註冊失敗', err));
}

// 這裡之後可以加入你 Firebase 的記帳邏輯