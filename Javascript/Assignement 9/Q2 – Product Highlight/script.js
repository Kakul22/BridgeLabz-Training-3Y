
$(document).ready(function () {

    // Attribute selector: highlight discounted products
    $("[data-discount]").addClass("discount");

    // Click product to highlight it
    $(".product").click(function () {
        $(this).addClass("highlight");
    });

    // Hover to display additional details
    $(".details").hide();

    $(".product").hover(
        function () {
            $(this).find(".details").show();
        },
        function () {
            $(this).find(".details").hide();
        }
    );

    // Toggle favorite selection
    $(".favorite").click(function (event) {

        // Prevent parent product click
        event.stopPropagation();

        $(this).toggleClass("selected");

    });

    // Check product stock using data attribute
    $(".product").click(function () {

        if ($(this).data("stock") === "no") {
            alert("Sorry! This product is out of stock.");
        }

    });

});
