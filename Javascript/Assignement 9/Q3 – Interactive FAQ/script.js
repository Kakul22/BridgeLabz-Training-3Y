
$(document).ready(function () {

    // Hide all answers initially
    $(".answer").hide();

    // Click question to toggle its answer
    $(".question").click(function () {
        $(this).next(".answer").slideToggle();
    });

    // Change question color on hover
    $(".question").hover(
        function () {
            $(this).css("color", "blue");
        },
        function () {
            $(this).css("color", "black");
        }
    );

    // Double-click to collapse all answers
    $(".question").dblclick(function () {
        $(".answer").slideUp();
    });

    // Highlight parent question when input gets focus
    $(".answer input").focus(function () {
        $(this).closest(".faq")
               .find(".question")
               .css("background", "lightblue");
    });

    // Reset question background on blur
    $(".answer input").blur(function () {
        $(this).closest(".faq")
               .find(".question")
               .css("background", "lightgray");
    });

});
