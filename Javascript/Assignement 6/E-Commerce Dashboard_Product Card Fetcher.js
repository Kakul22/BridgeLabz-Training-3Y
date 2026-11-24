
async function fetchProducts() {

    try {

        // Fetch data from Fake Store API
        let response = await fetch(
            "https://fakestoreapi.com/products"
        );

        // Check whether request was successful
        if (!response.ok) {
            throw new Error("API request failed");
        }

        // Convert response into JSON
        let products = await response.json();

        // Display product information
        products.forEach(product => {

            console.log("Product:", product.title);
            console.log("Price: $" + product.price);
            console.log("Image:", product.image);
            console.log("-----------------------");

        });

    }
    catch (error) {

        console.log(
            "Failed to load products. Please try again."
        );

    }
}

// Calling function
fetchProducts();
