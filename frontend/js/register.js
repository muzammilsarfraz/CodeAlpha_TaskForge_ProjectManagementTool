const API_URL = "http://localhost:3000/api";

const form = document.getElementById("registerForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    try {

        const response = await fetch(`${API_URL}/users/register`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                name,

                email,

                password

            })

        });

        const data = await response.json();

        if (!response.ok) {

            showToast(data.message, "error");

            return;

        }

        showToast("Registration Successful!", "success");

        window.location.href = "login.html";

    } catch (error) {

        console.error(error);

        showToast("Unable to connect to the server.", "error");

    }

});