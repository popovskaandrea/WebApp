import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut,
    sendPasswordResetEmail // Ставено тука заедно со другите
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";


const firebaseConfig = {
    apiKey: "AIzaSyAwn3lFYByhUhpr30CZmvCyi3jtieTTR8w",
    authDomain: "fit-box-data-base.firebaseapp.com",
    projectId: "fit-box-data-base",
    storageBucket: "fit-box-data-base.firebasestorage.app",
    messagingSenderId: "216573174240",
    appId: "1:216573174240:web:4248cfe716da41b632cb85",
    measurementId: "G-MM97SP1F6Y"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --- ЛОГИКА ЗА РЕГИСТРАЦИЈА (со заштита) ---
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('regEmail')?.value;
        const password = document.getElementById('regPassword')?.value;
        const firstName = document.getElementById('regFirstName')?.value;
        const lastName = document.getElementById('regLastName')?.value;

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            await setDoc(doc(db, "users", userCredential.user.uid), {
                firstName: firstName, lastName: lastName, email: email, createdAt: new Date()
            });
            alert("Успешна регистрација!");
            window.location.href = "webapp.html";
        } catch (error) { alert("Грешка: " + error.message); }
    });
}

// --- ЛОГИКА ЗА LOGIN (со заштита) ---
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail')?.value;
        const password = document.getElementById('loginPassword')?.value;
        try {
            await signInWithEmailAndPassword(auth, email, password);
            alert("Добредојдовте назад!");
            window.location.href = "webapp.html";
        } catch (error) { alert("Грешка: Погрешен мејл или лозинка."); }
    });
}
const forgotLink = document.getElementById('forgotPassword');

if (forgotLink) {
    forgotLink.onclick = async (e) => {
        e.preventDefault();

        // Го земаме мејлот што корисникот веќе го внел во полето за логирање
        const emailInput = document.getElementById('loginEmail'); // Провери дали ID-то е исто како во твојот HTML
        const email = emailInput ? emailInput.value : "";

        if (!email) {
            alert("Please enter your email address first so we know where to send the link!");
            return;
        }

        try {
            await sendPasswordResetEmail(auth, email);
            alert("A password reset link has been sent to your email! Please check your inbox (and spam folder).");
        } catch (error) {
            console.error("Error sending reset email:", error.code);
            // Превод на најчестите грешки
            if (error.code === 'auth/user-not-found') {
                alert("No account found with this email address.");
            } else {
                alert("Error: " + error.message);
            }
        }
    };
}

onAuthStateChanged(auth, async (user) => {
    const loginBtn = document.getElementById('loginBtn');
    const userSection = document.getElementById('userSection');
    const userNameDisplay = document.getElementById('userNameDisplay');
    const logoutBtn = document.getElementById('logoutBtn');

    if (user) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (userSection) userSection.style.display = 'flex';

        try {
            const userRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(userRef);

            // Земаме податоци ако постојат, ако не - празен објект
            const userData = docSnap.exists() ? docSnap.data() : {};

            // Прикажи име
            const name = userData.firstName || "Корисник";
            if (userNameDisplay) userNameDisplay.innerText = "Hello, " + name;

            // --- ЛОГИКА ЗА СИТЕ 7 ПРОГРАМИ ---
            for (let i = 1; i <= 7; i++) {
                const pArea = document.getElementById(`paymentArea${i}`);
                const tContent = document.getElementById(`trainingContent${i}`);
                const bBtn = document.getElementById(`buyBtn${i}`);
                const fieldName = `hasPaidProgram${i}`;

                if (userData[fieldName] === true) {
                    if (pArea) pArea.style.display = 'none';
                    if (tContent) tContent.style.display = 'block';
                } else {
                    if (bBtn) {
                        bBtn.onclick = (e) => {
                            e.preventDefault();
                            const confirmPurchase = confirm(`Do you want to purchase Program ${i}?`);
                            if (confirmPurchase) {
                                window.location.href = `payment.html?program=${i}`;
                            }
                        };
                    }
                }
            } // Крај на for циклусот

        } catch (e) {
            console.error("Грешка при вчитување:", e);
        }

        if (logoutBtn) {
            logoutBtn.onclick = async () => {
                await signOut(auth);
                window.location.href = "registration.html";
            };
        }

    } else {
        // КОРИСНИКОТ НЕ Е НАЈАВЕН
        if (loginBtn) loginBtn.style.display = 'block';
        if (userSection) userSection.style.display = 'none';

        for (let i = 1; i <= 7; i++) {
            const bBtn = document.getElementById(`buyBtn${i}`);
            const tContent = document.getElementById(`trainingContent${i}`);

            if (tContent) tContent.style.display = 'none';

            if (bBtn) {
                bBtn.onclick = (e) => {
                    e.preventDefault();
                    alert("Please log in to purchase this program!");
                    window.location.href = "registration.html";
                };
            }
        }
    }
});