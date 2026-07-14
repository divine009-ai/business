// ==========================================
// auth.js
// Izven Enterprises Nigeria Limited
// ==========================================

// Change this to your admin email
const ADMIN_EMAIL = "youradmin@gmail.com";

// ==========================================
// Protect Admin Page
// ==========================================

firebase.auth().onAuthStateChanged((user) => {

    if (!user) {

        // User not logged in
        window.location.href = "login.html";
        return;

    }

    // Allow only the registered admin email
    if (user.email !== ADMIN_EMAIL) {

        alert("Access Denied!");

        firebase.auth().signOut();

        window.location.href = "login.html";

        return;

    }

    // Show admin email
    const emailElement = document.getElementById("adminEmail");

    if (emailElement) {

        emailElement.textContent = user.email;

    }

    console.log("Admin Logged In:", user.email);

});

// ==========================================
// Logout
// ==========================================

const logoutBtn = document.getElementById("logout");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        if (confirm("Are you sure you want to logout?")) {

            firebase.auth().signOut()

            .then(() => {

                alert("Logged Out Successfully");

                window.location.href = "login.html";

            })

            .catch((error) => {

                alert(error.message);

            });

        }

    });

}

// ==========================================
// Prevent Back Button After Logout
// ==========================================

window.history.pushState(null, "", window.location.href);

window.onpopstate = function () {

    window.history.pushState(null, "", window.location.href);

};

// ==========================================
// Session Checker
// ==========================================

function isAdminLoggedIn() {

    const user = firebase.auth().currentUser;

    return user && user.email === ADMIN_EMAIL;

}

console.log("Authentication Ready");