document.addEventListener("DOMContentLoaded", function () {

    // ===== COMMON ELEMENTS =====
    const getStartedBtn = document.getElementById("getStartedBtn");
    const loginPopup = document.getElementById("loginPopup");
    const signupPopup = document.getElementById("signupPopup");
    const overlay = document.getElementById("overlay");
    const homePage = document.getElementById("homePage");

    // ===== GET STARTED BUTTON =====
    getStartedBtn.addEventListener("click", function () {
        loginPopup.style.display = "block";
        overlay.style.display = "block";
    });

    // ===== SIGN UP BUTTON =====
    const signupBtn = document.getElementById("signupBtn");
    signupBtn.addEventListener("click", function () {
        loginPopup.style.display = "none";
        signupPopup.style.display = "block";
    });

    // ===== CREATE ACCOUNT BUTTON =====
        createAccountBtn.addEventListener("click", function () {

        const email = document.getElementById("signupEmail").value;
        const username = document.getElementById("signupUsername").value;

        if (email === "" || username === "") {
            alert("Please fill all fields");
            return;
        }

        // ✅ SAVE DATA (THIS WAS MISSING)
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userName", username);

        alert("Signup successful! Please login.");

        signupPopup.style.display = "none";
        loginPopup.style.display = "block";
    });



    // ===== LOGIN BUTTON =====
    const loginBtn = document.getElementById("loginBtn");
    loginBtn.addEventListener("click", function () {

        const name = localStorage.getItem("userName");
        const email = localStorage.getItem("userEmail");

        document.getElementById("pName").innerText = name || "User";
        document.getElementById("pEmail").innerText = email || "---";
    
        loginPopup.style.display = "none";
        overlay.style.display = "none";
        document.querySelector(".welcome").style.display = "none";
        homePage.style.display = "block";
    });

    // ===== BACK BUTTON =====
    const backBtn = document.getElementById("backBtn");
    backBtn.addEventListener("click", function () {
        homePage.style.display = "none";
        document.querySelector(".welcome").style.display = "block";
    });

    // ===== PROFILE TOGGLE =====
    const profileIcon = document.getElementById("profileIcon");
    const profileDetails = document.getElementById("profileDetails");

    profileIcon.addEventListener("click", function () {
        profileDetails.style.display =
            profileDetails.style.display === "block" ? "none" : "block";
    });

});
