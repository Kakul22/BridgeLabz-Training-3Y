$(document).ready(function () {

    $("#search").on("input", function () {

        let value = $(this).val();

        $("#loading").text("Loading...");
        $("#results").empty();

        if (value.trim() === "") {
            $("#loading").text("");
            return;
        }

        $.ajax({
            url: "http://localhost:3001/products?q=" + encodeURIComponent(value),
            method: "GET",

            success: function (products) {

                $("#loading").text("");

                if (products.length === 0) {
                    $("#results").html("No products found");
                    return;
                }

                products.forEach(function (product) {

                    $("#results").append(`
                        <div>
                            <img src="${product.image}" width="100">
                            <h3>${product.name}</h3>
                            <p>Price: ₹${product.price}</p>
                        </div>
                        <hr>
                    `);

                });
            },

            error: function () {
                $("#loading").text("Error loading products");
            }
        });

    });

});