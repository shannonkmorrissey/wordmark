/* about

wordmark generator (working title) is a web based tool that asks a user to 
type a word and make design selections then generates a wordmark based 
on the selections made

- keeps track of which step user is on and shows relevant UI
- takes user text input for brand name
- takes user selection from dropdown for font choice
- takes user selection from color pickers for colors

notes:
- type point size
- shapes
- different font weights, styles
- solid shape or outline shape
- random button
- sliders at end

DONE:
- preview font when selected at step 2
- add fonts: proxima nova, ttnorms
- start over button

TO DO:
- move elements to above canvas
- canvas & html elements wrapper div?
*/ 

// VARIABLES

let wrapper; // container for canvas and html elements

// counters
let stepNum = 0;

// elements
let btnNext;
let btnBack;
let btnRefresh;
let btnSavePNG;
let nameInput;
let fontSelect;
let bgColorPicker;
let textColorPicker;
let typeSize;

// fonts
let euclidBold;
let ttNormsEEB;

// NATIVE FUNCTIONS
async function setup() {
    wrapper = createDiv().style('position', 'relative').size(800, 600);
    createCanvas(800, 600).parent(wrapper);

    // load local fonts
    euclidBold = await loadFont('fonts/euclid-circular-a-bold.ttf');
    ttNormsEEB = await loadFont('fonts/TT_Norms_Pro_Trial_Expanded_ExtraBlack.ttf');
    
    // create 'next' button and listen for click to advance
    btnNext = createButton("next");
    btnNext.mousePressed(goNext);

    // create 'back' button and listen for click to go back
    btnBack = createButton("back");
    btnBack.mousePressed(goBack);

    // start over button (reloads entire page)
    btnRefresh = createButton("start over");
    btnRefresh.mousePressed(pageRefresh);

    // STEP 1: brand name input text box
    nameInput = createInput("type brand name");

    // STEP 2: fonts dropdown
    fontSelect = createSelect();
    fontSelect.option("Georgia");
    fontSelect.option("Arial");
    fontSelect.option("Courier New");
    fontSelect.option("Impact");
    fontSelect.option("Inter");
    fontSelect.option("Proxima Nova Regular");
    fontSelect.option("Euclid Circular Bold");
    fontSelect.option("TT Norms Pro Expanded Extra Black")

    // STEP 3: color pickers    
    bgColorPicker = createColorPicker('#ffffff');
    textColorPicker = createColorPicker('#000000');

    // STEP 4: type point size (number)
    typeSize = createInput();
    typeSize.attribute("type", "number");

    // create 'download' button and listen for click to download png
    btnSavePNG = createButton("download png");
    btnSavePNG.mousePressed(savePNG);

    // call updateUI once first (shows only 'next' button by default)
    updateUI();
    
}

function draw() {
    background(255);

    // question text appearance
    fill(0);
    textAlign(CENTER, CENTER);
    textFont("sans-serif");
    textSize(24);
    background(bgColorPicker.value());

    // show text based on stepNum value (where they are in flow)
    // STEP 1
    if (stepNum === 0) { // type input brand name
        headerBar();
        text("1. What is the name of your brand?", width/2, 50);
    // STEP 2
    } else if (stepNum === 1) { // font dropdown
        headerBar();
        text("2. Choose a font", width/2, 50);
        applyFont();
        text(nameInput.value(), width/2, height/2 + 20);
    // STEP 3
    } else if (stepNum === 2) { // color pickers
        headerBar();
        text("3. Pick your brand colors (top = bg, bottom = text)", width/2,50);
        applyFont();
        text(nameInput.value(), width/2, height/2 + 20);
    // STEP 4
    } else if (stepNum === 3) { // type point size
        headerBar();
        text("4. Enter a type point size - any number you can think of", width/2,50);
        applyFont();
        text(nameInput.value(), width/2, height/2 + 20);
    // FINAL WORDMARK
    } else if (stepNum === 4) {
        applyFont();
        text(nameInput.value(), width/2, height/3);
    }

}

// CUSTOM FUNCTIONS

// shows or hides html elements based on step number. 
function updateUI() {
    nameInput.hide();
    fontSelect.hide();
    bgColorPicker.hide();
    textColorPicker.hide();
    typeSize.hide();
    btnSavePNG.hide();
    btnBack.hide();
    btnNext.show();

    if (stepNum === 0) {
        nameInput.show();
    } else if (stepNum === 1) {
        fontSelect.show();
        btnBack.show()
    } else if (stepNum === 2) {
        bgColorPicker.show();
        textColorPicker.show();
        btnBack.show()
    } else if (stepNum === 3) {
        typeSize.show();
        btnBack.show();
    } else if (stepNum === 4) {
        btnNext.hide();
        showDashboard();
    }
}

function showDashboard() {
    nameInput.show();
    fontSelect.show();
    bgColorPicker.show();
    textColorPicker.show();
    typeSize.show();
    btnSavePNG.show();
    btnBack.show();
}

// increases stepNum by 1 and updates UI based on its value
function goNext() {
    if (stepNum < 4) {
        stepNum++;
        updateUI();
    }
}

// listens for Enter key pressed to goNext() and advance forward a step
function keyPressed() {
    if (key === "Enter") {
        goNext();
    }
}

// decreases stepNum by 1 and updates UI based on its value
function goBack() {
    if (stepNum > 0) {
        stepNum--;
        updateUI();
    }
}

function pageRefresh() {
    location.reload();
}

// draws static header bar for question text
function headerBar() {
    noStroke();
    fill(222);
    rect(0,0,width,100);
    fill(0);
}

// applies chosen font, including necessary check for locally stored font variables
function applyFont() {
    if (fontSelect.value() === "Euclid Circular Bold") {
        textFont(euclidBold);
    } else if (fontSelect.value() === "Proxima Nova Regular") {
        textFont("proxima-nova");
    } else if (fontSelect.value() === "TT Norms Pro Expanded Extra Black") {
        textFont(ttNormsEEB);
    } else {
        textFont(fontSelect.value());
    }
    fill(textColorPicker.value());
    if (Number(typeSize.value()) === 0) {
        textSize(60);
    } else {
        textSize(Number(typeSize.value()));
    }
    //console.log(typeSize.value());
}

// downloads png of canvas
function savePNG() {
    saveCanvas("wordmark", "png");
}