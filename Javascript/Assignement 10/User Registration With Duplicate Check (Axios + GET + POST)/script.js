let form = document.getElementById("registerForm");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message");

    try {

        // Check whether email already exists
        let response = await axios.get(
            "http://localhost:3006/users",
            {
                params: {
                    email: email
                }
            }
        );

        if (response.data.length > 0) {

            message.textContent = "Email already registered.";

            return;
        }

        // Register new user
        await axios.post(
            "http://localhost:3006/users",
            {
                name: name,
                email: email
            }
        );

        message.textContent = "Registration successful!";

        form.reset();

    }

    catch (error) {

        message.textContent = "Registration failed.";

    }

});