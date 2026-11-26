import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Твојата Firebase конфигурација (истата како во другите фајлови)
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
const db = getFirestore(app);
const auth = getAuth(app);

const urlParams = new URLSearchParams(window.location.search);
const programId = urlParams.get('program');
document.getElementById('programName').innerText = "Program No. " + programId;

document.getElementById('paymentForm').onsubmit = async (e) => {
    e.preventDefault();

    // 1. Покажи дека „процесира“
    document.getElementById('paymentForm').style.display = 'none';
    document.getElementById('loading').style.display = 'block';

    // Симулираме чекање од банка 2 секунди
    setTimeout(async () => {
        onAuthStateChanged(auth, async (user) => {
            if (user) {
                try {
                    const userRef = doc(db, "users", user.uid);
                    // ГО ОТКЛУЧУВАМЕ ВО БАЗАТА АВТОМАТСКИ
                    await setDoc(userRef, {
                        [`hasPaidProgram${programId}`]: true
                    }, { merge: true });

                    alert("Payment Successful! Program unlocked.");
                    window.location.href = "webapp.html";
                } catch (err) {
                    alert("Database error: " + err.message);
                }
            } else {
                alert("You must be logged in!");
            }
        });
    }, 2500);
};