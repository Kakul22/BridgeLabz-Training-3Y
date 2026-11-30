
$(document).ready(function () {

    // Hide all banners
    $("#hide").click(function () {
        $(".banner").hide();
    });

    // Show all banners
    $("#show").click(function () {
        $(".banner").show();
    });

    // Slide up banners
    $("#up").click(function () {
        $(".banner").slideUp();
    });

    // Slide down banners
    $("#down").click(function () {
        $(".banner").slideDown();
    });

    // Fade out banners
    $("#fadeOut").click(function () {
        $(".banner").fadeOut();
    });

    // Fade in banners
    $("#fadeIn").click(function () {
        $(".banner").fadeIn();
    });

    // Automatically rotate banners every 5 seconds
    let index = 0;

    $(".banner").hide();

    $(".banner").eq(index).fadeIn();

    setInterval(function () {

        $(".banner").fadeOut(500);

        index = (index + 1) % $(".banner").length;

        $(".banner").eq(index).fadeIn(500);

    }, 5000);

});
