// ============================================================
// 撲克牌比大小 — 外部版設定檔
// John：只要把下面兩個地方的值填上，遊戲就會自動啟用
// Facebook 登入與雲端排行榜。填法請看 README.md。
//
// 注意：Facebook App ID 和 Firebase 網頁設定都是「公開識別碼」，
// 放在前端程式碼裡是正常且安全的（官方設計就是這樣）。
// 但 Facebook 的「App Secret（應用程式密鑰）」絕對不要放進來！
// ============================================================
window.GAME_CONFIG = {
// Facebook App ID
// 到 developers.facebook.com 建立應用程式後，在主控台上方
// 就能看到一串數字，貼在引號裡，例如 "1234567890123456"。
facebookAppId: "1727251369063448",

// Firebase 網頁設定
// 到 console.firebase.google.com 建立專案、新增「網頁應用程式」後，
// 會給你一段 firebaseConfig，把對應的值貼到下面四個引號裡。
firebase: {
apiKey: "AIzaSyAWkVz02S9Y7G56N406NsPGU2cv8mwNCsE", // 例如 "AIzaSy..."
authDomain: "test1-f5831.firebaseapp.com", // 例如 "your-project.firebaseapp.com"
projectId: "test1-f5831", // 例如 "your-project"
appId: "1:583017195643:web:4927244c6c0f4ae4e29ade" // 例如 "1:1234567890:web:abcdef..."
}
};
