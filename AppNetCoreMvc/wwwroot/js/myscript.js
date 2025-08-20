console.log(document);
var documentsChildren = document.children;
console.log('document contains: ', documentsChildren);
var htmlElement = documentsChildren[0];
console.log('html contains: ', htmlElement.children);
var s1 = document.getElementById("linearshadow");
console.log(s1);
var s2 = document.querySelector('#linearshadow');
console.log(s2)
var s3 = document.getElementsByTagName('section');
console.log('getElementsByTagName: ', s3)
var s4 = document.querySelector('section');
console.log('querySelector: ', s4)
var s5 = document.querySelectorAll('section');
console.log('querySelectorAll: ', s5)
// Find the last section for image responsive
var sections = document.querySelectorAll('section');
var lastIndex = sections.length - 1;
var lastSection = sections[lastIndex];
// Add Canberra image to this last section
lastSection.innerHTML +=
    "<figure>" +
    "   <img src='images/canberra.jpg' />" +
    "   <figcaption>Canberra</figcaption>" +
    "</figure>";
// Adding multiple elements using a loop
// Create a new section
var newSection = document.createElement('section');
// Add the row class to this section to have Bootstrap 4x3 grid for 12 images
newSection.className = 'row';
newSection.style = 'padding: 20px 0px 20px 0px;';
// Implement a function for adding an image to container element
function addImage(container, imageFilename, imageCaption) {
    container.innerHTML +=
        "<figure class='col-md-4 col-sm-6 col-12' >" +
        "   <img src='images/" + imageFilename + "' />" +
        "   <figcaption>" + imageCaption + "</figcaption>" +
        "</figure>";
}

newSection.onmousedown = mouseDown;

function mouseDown(obj) {
    // Add 12 images to this new section with Bootstrap columns for responsive design
    for (var i = 0; i < 12; i++) {
        var imageFilename = 'ai' + (i + 1) + '.jpg';
        var imageCaption = 'Image ' + (i + 1);
        addImage(obj.target, imageFilename, imageCaption);
    }
}

// Add the new section to the body of the page
var body = document.querySelector('body');
body.appendChild(newSection);

var newStyle = "font-family:Arial; text-align:center; color:navy; background:linear-gradient(lightgray,white,gray); font-size:30px; border-style:outset; border-width:7px; background-size:cover; background-height:auto;";
var currentStyle;
function changeStyle(obj) {
    currentStyle = obj.target.style;
    obj.target.style = newStyle;
}
function changeStyleBack(obj) {
    obj.target.style = currentStyle;
}

var sections = document.querySelectorAll('section');
for (var i = 0; i < sections.length; i++) {
    sections[i].onmouseenter = changeStyle;
    sections[i].onmouseleave = changeStyleBack;
}

// Change CSS class
var currentClass;
function changeClass(obj) {
    currentClass = obj.target.className;
    obj.target.className += " oxygen";
    // the whitespace to separate the oxygen class with other classes
}
function changeClassBack(obj) {
    obj.target.className = currentClass;
}

var sections = document.querySelectorAll('section');
for (var i = 0; i < sections.length; i++) {
    sections[i].onmouseover = changeClass;
    sections[i].onmouseout = changeClassBack;
}

for (var i = 0; i < sections.length; i++) {
    sections[i].onmouseover = changeClass;
    sections[i].onmouseout = changeClassBack;
}
//var s4 = document.querySelector('section');
//s4.innerHTML = "Testing";