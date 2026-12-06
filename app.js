
import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
    collection,
    getDocs,
    doc,
    setDoc,
    deleteDoc,
    getDoc,
    addDoc,
    serverTimestamp,
    query,
    where
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const authDiv = document.getElementById("auth");
const clubsDiv = document.getElementById("clubs");
const clubList = document.getElementById("clubList");

let currentUser = null;

// SIGNUP
async function signup() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || password.length < 6) {
        alert("Enter email and password (minimum 6 characters).");
        return;
    }

    try {
        const result = await createUserWithEmailAndPassword(
            auth, email, password
        );

        await setDoc(doc(db, "users", result.user.uid), {
            email: email,
            role: "student",
            createdAt: serverTimestamp()
        });

        alert("Account created successfully!");

    } catch (error) {
        alert(error.message);
    }
}

// LOGIN
async function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Login successful!");
    } catch (error) {
        alert(error.message);
    }
}

// LOGOUT
async function logout() {
    await signOut(auth);
}

// AUTH BUTTONS
document.getElementById("signupBtn").addEventListener("click", signup);
document.getElementById("loginBtn").addEventListener("click", login);

// SHOW DASHBOARD
onAuthStateChanged(auth, async (user) => {
    currentUser = user;

    if (user) {
        authDiv.innerHTML = `
            <h2>Welcome Student!</h2>
            <p>${user.email}</p>
            <button id="logoutBtn">Logout</button>
        `;

        document.getElementById("logoutBtn")
            .addEventListener("click", logout);

        clubsDiv.style.display = "block";

        await loadClubs();

    } else {
        authDiv.innerHTML = `
            <h2>Student Login</h2>
            <input type="email" id="email" placeholder="Enter Email">
            <input type="password" id="password" placeholder="Enter Password">
            <button id="loginBtn">Login</button>
            <button id="signupBtn">Sign Up</button>
        `;

        document.getElementById("loginBtn")
            .addEventListener("click", login);

        document.getElementById("signupBtn")
            .addEventListener("click", signup);

        clubsDiv.style.display = "none";
    }
});

// LOAD CLUBS FROM FIRESTORE
async function loadClubs() {
    clubList.innerHTML = "<p>Loading clubs...</p>";

    try {
        const snapshot = await getDocs(collection(db, "clubs"));

        if (snapshot.empty) {
            clubList.innerHTML = "<p>No clubs available yet.</p>";
            return;
        }

        clubList.innerHTML = "";

        for (const clubDoc of snapshot.docs) {
            const club = clubDoc.data();
            const clubId = clubDoc.id;

            const favoriteRef = doc(
                db, "users", currentUser.uid,
                "favorites", clubId
            );

            const favoriteSnap = await getDoc(favoriteRef);
            const isFavorite = favoriteSnap.exists();

            const card = document.createElement("div");
            card.className = "stat-card";

            const heading = document.createElement("h3");
            heading.textContent = club.name || "Campus Club";

            const description = document.createElement("p");
            description.textContent = club.description || "Join this club.";

            const favoriteBtn = document.createElement("button");
            favoriteBtn.textContent = isFavorite
                ? "❤️ Remove Favorite"
                : "♡ Add Favorite";

            favoriteBtn.addEventListener("click", async () => {
                try {
                    const check = await getDoc(favoriteRef);

                    if (check.exists()) {
                        await deleteDoc(favoriteRef);
                        alert("Removed from favorites!");
                    } else {
                        await setDoc(favoriteRef, {
                            clubId: clubId,
                            clubName: club.name || "Campus Club",
                            createdAt: serverTimestamp()
                        });
                        alert("Added to favorites!");
                    }

                    await loadClubs();

                } catch (error) {
                    alert(error.message);
                }
            });

            const joinBtn = document.createElement("button");
            joinBtn.textContent = "Join Club";

            joinBtn.addEventListener("click", async () => {
                try {
                    const requests = query(
                        collection(db, "joinRequests"),
                        where("studentId", "==", currentUser.uid),
                        where("clubId", "==", clubId)
                    );

                    const existing = await getDocs(requests);

                    if (!existing.empty) {
                        alert("You have already requested to join this club.");
                        return;
                    }

                    await addDoc(collection(db, "joinRequests"), {
                        studentId: currentUser.uid,
                        studentEmail: currentUser.email,
                        clubId: clubId,
                        clubName: club.name || "Campus Club",
                        status: "pending",
                        createdAt: serverTimestamp()
                    });

                    alert("Join request submitted successfully!");

                } catch (error) {
                    alert(error.message);
                }
            });

            card.appendChild(heading);
            card.appendChild(description);
            card.appendChild(favoriteBtn);
            card.appendChild(joinBtn);

            clubList.appendChild(card);
        }

    } catch (error) {
        clubList.innerHTML = "<p>Unable to load clubs.</p>";
        console.error(error);
        alert("Firestore error: " + error.message);
    }
}

console.log("Campus Club Directory initialized!");
