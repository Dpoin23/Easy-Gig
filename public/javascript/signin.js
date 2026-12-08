/* global signin */
const form = document.getElementById("signin-form");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    const data = new FormData(this);
    checkUser(data.get("email"), data.get("password"));
});

async function checkUser(email, password) {
    const match = await confirmPassword(email, password);
    if (match) { 
        signin();
        window.location.href = "index.html";
    } else {
        accountNotFound();
    }
}

function confirmPassword(em, pw) {
    return fetch('/api/signin', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({em, pw})
    })
    .then(response => {

        if (!response.ok) {
            console.error('could not find email');
            return false;
        }
        return response.json();

    })
    .then(data => {

        if (!data.success) return false;

        const user = {
            id: data.userId,
            name: data.name,
            email: em
        };

        sessionStorage.setItem("user", JSON.stringify(user));
        return true;

    })
    .catch(error => {

        console.error(error);
        return false;

    });
}

function accountNotFound() {
    if (!document.getElementById("notFound")) {
        const ul = document.getElementById("signin-ul");
        const notFound = document.createElement("li");
        notFound.id = "notFound";
        const email = document.getElementById("email");
        const password = document.getElementById("password");
        
        notFound.className = "create-error-message";
        notFound.setAttribute("role", "alert");
        notFound.textContent = "Email or password is incorrect. Try again.";

        email.classList.add("input-invalid");
        password.classList.add("input-invalid");

        ul.insertBefore(notFound, ul.children[4]);
    };
}