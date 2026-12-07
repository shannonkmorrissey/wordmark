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

DONE:
- preview font when selected at step 2
- add fonts: proxima nova, ttnorms
- start over button
- type point size
- move elements to below canvas
- canvas & html elements wrapper divs
- inputs at end

TO DO:
- random button
- chicago kare font 2024 Duane King

*/ 

// VARIABLES

// step counter
let stepNum = 0;

// html elements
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
let bunchlo;
let amarante;
let chicagoKare;

// NATIVE FUNCTIONS
async function setup() {
    createCanvas(windowWidth-50, 600);

    // load local fonts
    amarante = await loadFont('fonts/amarante.ttf');
    bunchlo = await loadFont('fonts/bunchlo.ttf');
    chicagoKare = await loadFont('fonts/chicago-kare.ttf');
    euclidBold = await loadFont('fonts/euclid-circular-a-bold.ttf');
    ttNormsEEB = await loadFont('fonts/TT_Norms_Pro_Trial_Expanded_ExtraBlack.ttf');

    // STEP 1: brand name input text box
    nameInput = createInput("cool brand");
    nameInput.parent("inputsWrapper");

    // STEP 2: fonts dropdown
    fontSelect = createSelect();
    fontSelect.parent("inputsWrapper");
    // cannot use texttopoints unless files stored in directory
    // fontSelect.option("Georgia");
    // fontSelect.option("Arial");
    // fontSelect.option("Courier New");
    // fontSelect.option("Impact");
    // fontSelect.option("Inter");
    // fontSelect.option("Proxima Nova Regular");
    fontSelect.option("Amarante");
    fontSelect.option("Bunchlo");
    fontSelect.option("Chicago Kare");
    fontSelect.option("Euclid Circular Bold");
    fontSelect.option("TT Norms Pro Expanded Extra Black");

    // STEP 3: color pickers    
    textColorPicker = createColorPicker('#000000');
    bgColorPicker = createColorPicker('#ffffff');
    textColorPicker.parent("inputsWrapper");
    bgColorPicker.parent("inputsWrapper");

    // STEP 4: type point size (number)
    typeSize = createSlider(0, windowWidth/2, 60, 1);
    typeSize.parent("inputsWrapper");
    
    // create 'back' button and listen for click to go back
    btnBack = createButton("back");
    btnBack.mousePressed(goBack);
    btnBack.parent("btnsWrapper");

    // create 'next' button and listen for click to advance
    btnNext = createButton("next");
    btnNext.parent("btnsWrapper");
    btnNext.mousePressed(goNext);

    // create start over button (reloads entire page)
    btnRefresh = createButton("start over");
    btnRefresh.mousePressed(pageRefresh);
    //btnRefresh.parent("btnsWrapper");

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

    background(color(bgColorPicker.value()));
    textAlign(CENTER, CENTER);
    applyFont();
    text(nameInput.value(), width/2, height/2);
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
        textColorPicker.show();
        bgColorPicker.show();
        btnBack.show()
    } else if (stepNum === 3) {
        question.html("4. what size would you like the text?");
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

// applies chosen font, including check for certain local and adobe linked font variables
function applyFont() {
    if (stepNum >= 1) {
        if (fontSelect.value() === "Euclid Circular Bold") {
        textFont(euclidBold);
        } else if (fontSelect.value() === "TT Norms Pro Expanded Extra Black") {
            textFont(ttNormsEEB);
        } else if (fontSelect.value() === "Bunchlo") {
            textFont(bunchlo);
        } else if (fontSelect.value() === "Amarante") {
            textFont(amarante);
        } else if (fontSelect.value() === "Chicago Kare") {
            textFont(chicagoKare);
        } else {
            textFont("sans-serif");
        }
    }

    fill(textColorPicker.value());
    textSize(Number(typeSize.value()));
}

// downloads png of canvas
function savePNG() {
    saveCanvas("wordmark", "png");
}