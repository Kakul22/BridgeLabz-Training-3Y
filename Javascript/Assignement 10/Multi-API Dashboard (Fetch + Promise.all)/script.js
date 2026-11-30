async function loadDashboard() {

    try {

        // Fetch all APIs simultaneously
        let responses = await Promise.all([

            fetch("http://localhost:3004/users"),

            fetch("http://localhost:3004/orders"),

            fetch("http://localhost:3004/products")

        ]);

        // Check HTTP errors
        if (responses.some(response => !response.ok)) {
            throw new Error("API failed");
        }

        // Convert responses into JSON
        let [users, orders, products] = await Promise.all(
            responses.map(response => response.json())
        );

        // Display counts
        document.getElementById("users").innerHTML =
            "Total Users: " + users.length;

        document.getElementById("orders").innerHTML =
            "Total Orders: " + orders.length;

        document.getElementById("products").innerHTML =
            "Total Products: " + products.length;

    }

    catch (error) {

        document.getElementById("warning").textContent =
            "Some data could not be loaded.";

    }

}

loadDashboard();