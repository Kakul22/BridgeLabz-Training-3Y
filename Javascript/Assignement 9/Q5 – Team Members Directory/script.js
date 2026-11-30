
$(document).ready(function () {

    $(".contact").hide();

    // Click manager to highlight direct reports
    $(".manager").click(function () {

        $(this).parent()
               .children(".employee")
               .removeClass("highlight");

        $(this).siblings(".employee")
               .addClass("highlight");

    });

    // Hover employee to display contact using next()
    $(".employee").hover(
        function () {
            $(this).find(".contact").show();
        },
        function () {
            $(this).find(".contact").hide();
        }
    );

    // Click department to highlight all its members
    $(".dept").click(function () {

        $(this).parent()
               .children(".employee")
               .css("background", "lightblue");

    });

    // Select a random employee and highlight siblings
    $("#random").click(function () {

        $(".employee").removeClass("highlight");

        let employees = $(".employee");

        let randomIndex = Math.floor(
            Math.random() * employees.length
        );

        let selected = employees.eq(randomIndex);

        selected.siblings(".employee").addClass("highlight");

    });

    // Collapse or expand team
    $("#collapse").click(function () {

        $(this).parent()
               .find("#team")
               .slideToggle();

    });

});
