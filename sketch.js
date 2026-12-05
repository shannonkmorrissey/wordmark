/* about

wordmark generator (working title) is a web based tool that asks a user to 
type a word and make design selections then generates a wordmark based 
on the selections made

- keeps track of which step user is on and shows relevant text
- takes user text input for brand name
- takes user selection from dropdown for font choice
- takes user selection from color pickers for colors

notes:
- type point size
- shapes
- different font weights, styles
- preview font when selected at step 2
- move questions to below canvas
- solid shape or outline shape
- random button
- sliders at end


-add proxima nova, ttnorms
*/ 

// VARIABLES

// counters
let stepNum = 0;

// elements
let nextButton;
let backButton;
let downloadButton;
let nameInput;
let fontSelect;
let bgColorPicker;
let textColorPicker;

// fonts
let euclidBold;

// NATIVE FUNCTIONS

function preload() {
}

async function setup() {
    createCanvas(800, 600);

    euclidBold = await loadFont('fonts/euclid-circular-a-bold.ttf');

    // brand name text box
    nameInput = createInput("type brand name");
    
    // font dropdown
    fontSelect = createSelect();
    fontSelect.option("Georgia");
    fontSelect.option("Arial");
    fontSelect.option("Courier New");
    fontSelect.option("Impact");
    fontSelect.option("Inter");
    fontSelect.option("Euclid Circular Bold");

    // color pickers    
    bgColorPicker = createColorPicker('#ffffff');
    textColorPicker = createColorPicker('#000000');

    // create 'next' button
    nextButton = createButton("Next ->");
    nextButton.mousePressed(goNext);

    // create 'back' button
    backButton = createButton("<- Back");
    backButton.mousePressed(goBack);

    // create 'download' button
    downloadButton = createButton("Download png");
    downloadButton.mousePressed(downloadMark);

    // call updateUI once first (shows only 'next' button by default)
    updateUI();
}

function draw() {
    background(255);

    // text appearance
    fill(30);
    textAlign(CENTER, CENTER);
    textFont("sans-serif");
    textSize(24);

    // show text based on stepNum value (where they are in flow)
    if (stepNum === 0) { // type input brand name
        text("1. What is the name of your brand?", width/2, height/2);
    } else if (stepNum === 1) { // font dropdown
        text("2. Choose a font", width/2, 60);
        applyFont();
        textSize(60);
        text(nameInput.value(), width/2, height/2 + 20);
    } else if (stepNum === 2) { // color pickers
        text("3. Pick your brand colors (top = bg, bottom = text)", width/2, height/2);
    } else if (stepNum === 3) { // final wordmark displayed
        background(bgColorPicker.value());
        fill(textColorPicker.value());
        applyFont();
        textSize(60);
        text(nameInput.value(), width/2, height/3);
    }

    


}

// CUSTOM FUNCTIONS

// increases stepNum by 1 and updates UI based on its value
function goNext() {
    if (stepNum < 3) {
        stepNum++;
        updateUI();
    }
}

// decreases stepNum by 1 and updates UI based on its value
function goBack() {
    if (stepNum > 1 || stepNum < 4) {
        stepNum--;
        updateUI();
    }
}

// shows or hides elements based on step number. always shows 'next' button, unless on last step.
function updateUI() {
    nameInput.hide();
    fontSelect.hide();
    bgColorPicker.hide();
    textColorPicker.hide();
    downloadButton.hide();
    backButton.hide();
    nextButton.show();

    if (stepNum === 0) {
        nameInput.show();
    } else if (stepNum === 1) {
        fontSelect.show();
        backButton.show()
    } else if (stepNum === 2) {
        bgColorPicker.show();
        textColorPicker.show();
        backButton.show()
    } else if (stepNum === 3) {
        nextButton.hide();
        downloadButton.show();
        backButton.show()
    }
}

// applies chosen font, including necessary check for locally stored font variables
function applyFont() {
    if (fontSelect.value() === "Euclid Circular Bold") {
        textFont(euclidBold);
    } else {
        textFont(fontSelect.value());
    }
}

function downloadMark() {
    saveCanvas("wordmark", "png");
}