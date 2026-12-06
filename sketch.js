/* about

wordmark generator (working title) is a web based tool that asks a user to 
type a word and make design selections then generates a wordmark based 
on the selections made

- keeps track of which step user is on and shows relevant UI
- takes user text input for brand name
- takes user selection from dropdown for font choice
- takes user selection from color pickers for colors

notes:
- shapes
- different font weights, styles
- solid shape or outline shape
- random button


DONE:
- preview font when selected at step 2
- add fonts: proxima nova, ttnorms
- start over button
- type point size
- move elements to below canvas
- canvas & html elements wrapper divs
- inputs at end

TO DO:


*/ 

// VARIABLES

// counters
let stepNum = 0;

// elements
let question;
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
    createCanvas(800, 600);

    // load local fonts
    euclidBold = await loadFont('fonts/euclid-circular-a-bold.ttf');
    ttNormsEEB = await loadFont('fonts/TT_Norms_Pro_Trial_Expanded_ExtraBlack.ttf');
    
    // STEP 1: brand name input text box
    nameInput = createInput("cool brand");
    nameInput.parent("inputsWrapper");

    // STEP 2: fonts dropdown
    fontSelect = createSelect();
    fontSelect.parent("inputsWrapper");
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
    bgColorPicker.parent("inputsWrapper");
    textColorPicker.parent("inputsWrapper");

    // STEP 4: type point size (number)
    typeSize = createInput();
    typeSize.attribute("type", "number");
    typeSize.parent("inputsWrapper");

    // create 'next' button and listen for click to advance
    btnNext = createButton("next");
    btnNext.parent("btnsWrapper");
    btnNext.mousePressed(goNext);
    
    // create 'back' button and listen for click to go back
    btnBack = createButton("back");
    btnBack.mousePressed(goBack);
    btnBack.parent("btnsWrapper");

    // create start over button (reloads entire page)
    btnRefresh = createButton("start over");
    btnRefresh.mousePressed(pageRefresh);
    btnRefresh.parent("btnsWrapper");

    // create 'download' button and listen for click to download png
    btnSavePNG = createButton("download png");
    btnSavePNG.mousePressed(savePNG);
    btnSavePNG.parent("btnsWrapper");

    // select question id
    question = select("#question");

    // call updateUI once first (shows only 'next' button by default)
    updateUI();
    
}

function draw() {

    background(bgColorPicker.value());


    // question text appearance
    fill(0);
    textAlign(CENTER, CENTER);
    textFont("sans-serif");
    textSize(24);

    // show text based on stepNum value (where they are in flow)
    // STEP 1
    if (stepNum === 0) { // type input brand name
        // do nothing
    // STEP 2
    } else if (stepNum === 1) { // font dropdown
        applyFont();
        text(nameInput.value(), width/2, height/2);
    // STEP 3
    } else if (stepNum === 2) { // color pickers
        applyFont();
        text(nameInput.value(), width/2, height/2);
    // STEP 4
    } else if (stepNum === 3) { // type point size
        applyFont();
        text(nameInput.value(), width/2, height/2);
    // FINAL WORDMARK
    } else if (stepNum === 4) {
        applyFont();
        text(nameInput.value(), width/2, height/2);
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
        question.html("1. what's your brand name?");
        nameInput.show();
    } else if (stepNum === 1) {
        question.html("2. choose a font");
        fontSelect.show();
        btnBack.show()
    } else if (stepNum === 2) {
        question.html("3. select your brand colors");
        bgColorPicker.show();
        textColorPicker.show();
        btnBack.show()
    } else if (stepNum === 3) {
        question.html("4. how large would you like the text? enter any number");
        typeSize.show();
        btnBack.show();
    } else if (stepNum === 4) {
        question.html("voila! you may edit your choices below")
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
function questionBar() {
    fill(255);
    noStroke();
    rect(0,height-100,width,100);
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