// JavaScript source code
$(document).ready(function () {
    var s1 = $("#linearshadow");
    console.log(s1);
    // Find the last section for image responsive
    var sections = $("section");
    var lastIndex = sections.length - 1;
    var lastSection = $(sections[lastIndex]);
    // Add Canberra image to this last section
    lastSection.append(
        "<figure>" +
        "   <img src='../images/canberra.jpg' />" +
        "   <figcaption>Canberra</figcaption>" +
        "</figure>");
    // Create a new section
    var newSection = $("<section></section>");
    // Add the row class to this section to have Bootstrap 4x3 grid for 12 images
    newSection.addClass('row');
    newSection.attr('style', 'padding: 20px 0px 20px 0px;');
    newSection.mousedown(function () {
        for (var i = 0; i < 12; i++) {
            var imageFilename = 'ai' + (i + 1) + '.jpg';
            var imageCaption = 'Image ' + (i + 1);
            newSection.html(
                newSection.html() +
                "<figure class='col-md-4 col-sm-6 col-12' >" +
                "   <img src='images/" + imageFilename + "' />" +
                "   <figcaption>" + imageCaption + "</figcaption>" +
                "</figure>"
            );
        }
    });
    $("#home").append(newSection);

    var newStyle = "font-family:Arial; text-align:center; color:navy; background:linear-gradient(lightgray,white,gray); font-size:30px; border-style:outset; border-width:7px; background-size:cover; background-height:auto;";

    $("section").each(function () {
        var currentStyle = '';
        if ($(this).attr('style') != null)
            currentStyle = $(this).attr('style');
        $(this).mouseover(function () {
            $(this).attr('style', newStyle);
        });
        $(this).mouseout(function () {
            $(this).attr('style', currentStyle);
        });
    });

    // Change CSS class
    $("section").each(function () {
        $(this).mouseover(function () {
            $(this).addClass('oxygen');
        });
        $(this).mouseout(function () {
            $(this).removeClass('oxygen');
        });
    });

    // Section 6: Table, unordered list, ordered list and dropdown lists
    $("section>header").mouseenter(function () {
        $("table").hide();
        $("p+ul").slideUp("slow");
        $("p+ol").toggle(2000);
        $("select").fadeOut(3000);
        $(this).animate({ opacity: 0.2 }, 'slow');
    });
    $("section>header").mouseenter(function () {
        $("table").show();
        $("p+ul").slideDown("slow");
        $("p+ol").toggle(2000);
        $("select").fadeIn(3000);
        $(this).animate({ opacity: 1.0 }, 'slow');
    });

    var topDiv = $("<div></div>");

    var imageElement = $("<img src ='images/canberra.jpg' />")
    var imageStyle = "width:100%; height:40vw; position: absolute; z-index:-2;";
    imageElement.attr('style', imageStyle);

    var coverElement = $("<div></div>");
    var coverStyle = "width :100%; height:40vw; position:absolute; z-index:-1; background-color: rgba(1,1,1,0.4);";
    coverElement.attr('style', coverStyle);

    var headerElement = $("<div>Web Design and Programming</div>");
    var headerStyle = "font-family: Arial,sans-serif; font-size:5vw; padding:16vw 5vw 16vw 5vw; color:yellow; text-align:center;";
    headerElement.attr('style', headerStyle);

    topDiv.append(imageElement);
    topDiv.append(coverElement);
    topDiv.append(headerElement);
    $("#home").prepend(topDiv)


});
$('.container').addClass('container-fluid').removeClass('container');