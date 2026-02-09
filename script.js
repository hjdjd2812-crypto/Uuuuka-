// بيانات مشروعك من الصور التي أرفقتها
const firebaseConfig = {
    apiKey: "AIzaSyAkG1WJIrM778IMCJBVrjDojGoDsz8-6zI",
    authDomain: "gymlab-3eda2.firebaseapp.com",
    projectId: "gymlab-3eda2",
    storageBucket: "gymlab-3eda2.appspot.com",
    messagingSenderId: "367332214476",
    appId: "1:367332214476:web:658092a407357499694767"
};

// بدء تشغيل Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();

let isLoginMode = true;

// تبديل الواجهة بين دخول وتسجيل
function toggleMode() {
    isLoginMode = !isLoginMode;
    document.getElementById('form-title').innerText = isLoginMode ? "GymLab - دخول" : "إنشاء حساب بطل";
    document.getElementById('main-btn').innerText = isLoginMode ? "دخول الأعضاء" : "انضم الآن";
    document.getElementById('toggle-action').innerText = isLoginMode ? "سجل الآن" : "دخول";
}

// معالجة الدخول أو التسجيل
function handleAuth() {
    const email = document.getElementById('email').value.trim();
    const pass = document.getElementById('password').value;

    if (!email || !pass) {
        alert("لطفاً أدخل البريد وكلمة المرور");
        return;
    }

    if (isLoginMode) {
        auth.signInWithEmailAndPassword(email, pass)
            .then(res => showDashboard(res.user.email))
            .catch(err => alert("خطأ في الدخول: " + err.message));
    } else {
        auth.createUserWithEmailAndPassword(email, pass)
            .then(res => showDashboard(res.user.email))
            .catch(err => alert("خطأ في التسجيل: " + err.message));
    }
}

// الانتقال للوحة التحكم
function showDashboard(email) {
    document.getElementById('auth-box').style.display = 'none';
    document.getElementById('welcome-box').style.display = 'block';
    document.getElementById('user-display').innerText = email;
}

// الخروج
function logout() {
    auth.signOut().then(() => {
        location.reload();
    });
}
