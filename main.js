//Replacement variables start
var TITLENAME = "Lorem Ipsum"; // I KNOW IT LOOKS AKWARD WE JUST NEED A SHORT TITLE I can also adjust it if we need a longer one
//this is how a image set should look for a player/ally replace the ones in paranthesis with whatever it asks remove them when done.
//ps this is one for the fight scenes you guys are gonna have to code the vn movements yourselves
// var (charactername) = [(Idle),(leftArmMissing),(rightArmMissing),(bothArmsMissing)]

//Replacement variables end
var cmds = {
    commands: ["help", "devmode", "altervariable", "saveedit"],
    commExplain: ["displays commands", "adds items to test", "changes a variable in global", "edits CSD"]
};
setSize(1080,650);
//CSD stands for current save data im using this to move save data to slots and check variables ingame
var saves = {
    CSD: {
        intro:false,
        money:null,
        faith:null,
        player:null,
        party:[null,null,null],
        chapter:null,
        scene:null,
        line:null,
        time:0,
        death:null,
        
    },
    checkpoint: {
        intro:false,
        money:null,
        faith:null,
        player:null,
        party:[null,null,null],
        chapter:null,
        scene:null,
        line:null,
        time:0,
        death:null,
    }
    saveSlot1: {
        intro:null,
        money:null,
        player:null,
        party:[null,null,null],
        chapter:null,
        scene:null,
        line:null,
        time:null,
        death:,
        saved: false
    },
    saveSlot2: {
        intro:null,
        money:null,
        player:null,
        party:[null,null,null],
        chapter:null,
        scene:null,
        line:null,
        time:null,
        death:,
        saved: false
    },
    saveSlot3: {
        intro:null,
        money:null,
        player:null,
        party:[null,null,null],
        chapter:null,
        scene:null,
        line:null,
        time:null,
        death:null,
        saved: false
    }
}

var lines = {
    chapter1:{
        exposition:[",",""],
        scene1: ["",]
    },
    
};
var vntextBoxUI = {
    textBox: [null],
    x:null,
    y:null,
    font:"12pt Arial",
    mc:"#303133",
    sc:"#ededed",
    flip:null
}
var combatUI = {
    
}
var globalVariables = {
    avgFontSize:"16pt ",
    fontType:"Times New Roman",
    font: null,
    fontHalf: null,
    player: null,
    ally: null,
    refreshRate: 100,
    screenX: getWidth(),
    screenY: getHeight(),
    menuOnScreen: null,
    mainMenuOnScreen: null,
    introComplete: false,
    introComplete2: 0,
    expositionNum:0,
    curLine:null,
    curLineMax:null,
    curChapter:null,
    mX:0,
    mY:0,
    ng:false,
    ld:false,
    textBoxes: [],
    dev:["devs:","Yasin","Nick","Ahmad"],
    devInfo:[":3","chud","chud","chud"],
    devToggle: true,
    coolButton: {
        mc: "#940f0f",
        sc: "#ededed",
        mch: "#c41212",
        mcc: "#6e0c0c",
        object: null
    },
    simpleButton: {
        //mc main color sc secondary color the h is for hover color and c is clicked color
        mc: "#303133",
        sc: "#ededed",
        mch: "#47494d",
        mcc: "#1f2021",
        object:null
        
    },
    //INFO debug is for skipping questions or a process and simply pass standart variables this is to save time debug2 is for printing results of somethins debug3 is to figure out the full size of something like the top right of an object(ps i still gotta code that in) debug4 is for misc a variable (essentially to test random stuff) option mainly use it to test a function with the keyboard
    debug: false,
    debug2: false,
    debug3: false,
    debug4: false
    
};

function launched() {
    initVar()
    mouseClickMethod(mouseClickListener);
    mouseMoveMethod(mouseTracker);
    keyDownMethod(keyListener);
    setupMenu();
    setTimer(TICK, globalVariables.refreshRate);
    if(globalVariables.debug2){
        testing();
    }
}
function initVar(){
    var font = globalVariables.fontType;
    var size1 = globalVariables.avgFontSize;
    var sizeHalf = "8pt ";
    var fontComplete = size1 + font;
    var fontComplete2 = sizeHalf + font;
    globalVariables.font = fontComplete;
    globalVariables.avgFontSize;
    globalVariables.fontHalf = fontComplete2;
}
function saving(saveslot){
    var saveComplete = false;
    var userInput = saveslot;
    if(globalVariables.debug4){
        var userInput = readLine("which save slot?")
    }
    if(userInput == "saveslot1"){
        saves.saveSlot1.intro = saves.CSD.intro;
        saves.saveSlot1.money = saves.CSD.money;
        saves.saveSlot1.player = saves.CSD.player;
        saves.saveSlot1.party = saves.CSD.party;
        saves.saveSlot1.chapter = saves.CSD.chapter;
        saves.saveSlot1.scene = saves.CSD.scene;
        saves.saveSlot1.line = saves.CSD.line;
        saves.saveSlot1.time = saves.CSD.time;
        saves.saveSlot1.saved = true;
        saveComplete = true;
    }
    if(userInput == "saveslot2"){
        saves.saveSlot2.intro = saves.CSD.intro;
        saves.saveSlot2.money = saves.CSD.money;
        saves.saveSlot2.player = saves.CSD.player;
        saves.saveSlot2.party = saves.CSD.party;
        saves.saveSlot2.chapter = saves.CSD.chapter;
        saves.saveSlot2.scene = saves.CSD.scene;
        saves.saveSlot2.line = saves.CSD.line;
        saves.saveSlot2.time = saves.CSD.time;
        saves.saveSlot2.saved = true;
        saveComplete = true;
    }
    if(userInput == "saveslot3"){
        saves.saveSlot3.intro = saves.CSD.intro;
        saves.saveSlot3.money = saves.CSD.money;
        saves.saveSlot3.player = saves.CSD.player;
        saves.saveSlot3.party = saves.CSD.party;
        saves.saveSlot3.chapter = saves.CSD.chapter;
        saves.saveSlot3.scene = saves.CSD.scene;
        saves.saveSlot3.line = saves.CSD.line;
        saves.saveSlot3.time = saves.CSD.time;
        saves.saveSlot3.saved = true;
        saveComplete = true;
    }
    if(saveComplete){
        globalVariables.ng = false;
    }
    if(globalVariables.debug4){
        if(userInput == "saveslot1"){
            console.log(saves.saveSlot1);
        }
        if(userInput == "saveslot2"){
            console.log(saves.saveSlot2);
        }
        if(userInput == "saveslot3"){
            console.log(saves.saveSlot3)
        }
    }
}
function testing(){
    var i = 0;
    lines.chapter1.scene1.lines2.push("testing");
    
    while (i < lines.chapter1.scene1.lines2.length) {
        console.log(lines.chapter1.scene1.lines2[i]);
        i++
    }
    
}
function intro() {

    if(saves.CSD.intro == false){
        chapterRead("lines.chapter1.exposition,lines.chapter1.exposition[0]");    
        
    }else{
        var userInput = readLine("it seems you have already seen the intro would you like to see it again? y/n");
        if(userInput == "y"){
            saves.CSD.intro == false;
            intro();
        }else if(userInput == "n"){
            chapterRead("lines.chapter1.scene1,lines.chapter1.scene1[0]");
            intro();
        }
    }
    
}
function chapterRead(x,y,z){
    globalVariables.curChapter = x
    var sceneLength = y.length
    globalVariables.curLine = z;
    
    saves.CSD.chapter = 
    saves.CSD.scene =
    saves.CSD.line =
    saves.CSD.lastChoice =

}

function load(saveslot) {
    var userInput = saveslot;
    if(globalVariables.debug4){
        var userInput = readLine("which save slot?")
    }

    if(userInput == "saveslot1" && saves.saveSlot1.saved){
        saves.CSD.intro = saves.saveSlot1.intro;
        saves.CSD.money = saves.saveSlot1.money;
        saves.CSD.player = saves.saveSlot1.player;
        saves.CSD.party = saves.saveSlot1.party;
        saves.CSD.chapter = saves.saveSlot1.chapter;
        saves.CSD.scene = saves.saveSlot1.scene;
        saves.CSD.line = saves.saveSlot1.line;
        saves.CSD.time = saves.saveSlot1.time;
        
    }else{
        console.log("ERR NO SAVE")
    }

    if(userInput == "saveslot2"&& saves.saveSlot2.saved){
        saves.CSD.intro = saves.saveSlot2.intro;
        saves.CSD.money = saves.saveSlot2.money;
        saves.CSD.player = saves.saveSlot2.player;
        saves.CSD.party = saves.saveSlot2.party;
        saves.CSD.chapter = saves.saveSlot2.chapter;
        saves.CSD.scene = saves.saveSlot2.scene;
        saves.CSD.line = saves.saveSlot2.line;
        saves.CSD.time = saves.saveSlot2.time;
        
    }else{
        console.log("ERR NO SAVE")
    }

    if(userInput == "saveslot3"&& saves.saveSlot3.saved){
        saves.CSD.intro = saves.saveSlot3.intro;
        saves.CSD.money = saves.saveSlot3.money;
        saves.CSD.player = saves.saveSlot3.player;
        saves.CSD.party = saves.saveSlot3.party;
        saves.CSD.chapter = saves.saveSlot3.chapter;
        saves.CSD.scene = saves.saveSlot3.scene;
        saves.CSD.line = saves.saveSlot3.line;
        saves.CSD.time = saves.saveSlot3.time;
        
    }else{
        console.log("ERR NO SAVE")
    }
    
    if(globalVariables.debug4){
        console.log(saves.CSD);
    }
    
    
}
function keyListener(e) {
    if (e.key == "~") {
        var userInput = readLine("Console (type help for cmds, case sensitive) ");
        var consoleInput = userInput.toLowerCase();
        console1(consoleInput);
    }
    if (globalVariables.menuOnScreen && e.key == "Escape") {
        if (globalVariables.debug2) {
            console.log("escape works");
        }
    }
    if(globalVariables.debug4){
        console.log("debug4 keyboard enabled")
        if(e.key == "+"){
            saving(null);
        }
        if(e.key == "-"){
            load(null);
        }
    }
    if(globalVariables.reading == "true"){
        if(e.key == "enter"){
            if(globalVariables.curLine != globalVariables.curLineMax)
            globalVariables.curLine = globalVariables.curLine + 1
        }
            
    }
}
function mouseClickListener(e){
    globalVariables.mX = e.getX();
    globalVariables.mY = e.getY();
    var x = e.getX();
    var y = e.getY();
    for (var i = 0; i < globalVariables.textBoxes.length; i++){
        var obj = globalVariables.textBoxes[i];
        var bg = obj.bg;
        var type = obj.type;
        var action = obj.action;
        var actionLength = action.length
        let clicked = x >= bg.getX() && x <= bg.getX() + bg.getWidth() && y >= bg.getY() && y<= bg.getY() + bg.getHeight();
        
        if(clicked) {
            if(type == "cool"){
                bg.setColor(globalVariables.coolButton.mcc);
                mainMenuInteractions(action,obj)
            } else if(type == "simple"){
                mainMenuInteractions(action,obj)
                bg.setColor(globalVariables.simpleButton.mcc); 
            }
        }else{
            if(type == "cool"){
                bg.setColor(globalVariables.coolButton.mc);
            }else if(type == "simple"){
                bg.setColor(globalVariables.simpleButton.mc);    
            }
        }
    }
    
}
function mouseTracker(e){
    globalVariables.mX = e.getX();
    globalVariables.mY = e.getY();
    var x = e.getX();
    var y = e.getY();
    for (var i = 0; i < globalVariables.textBoxes.length; i++){
        var obj = globalVariables.textBoxes[i];
        var bg = obj.bg;
        var type = obj.type;
        let hovering = x >= bg.getX() && x <= bg.getX() + bg.getWidth() && y >= bg.getY() && y<= bg.getY() + bg.getHeight();
        
        if(hovering) {
            if(type == "cool"){
                bg.setColor(globalVariables.coolButton.mch);
            } else if(type == "simple"){
                bg.setColor(globalVariables.simpleButton.mch); 
            }
        }else{
            if(type == "cool"){
                bg.setColor(globalVariables.coolButton.mc);
            }else if(type == "simple"){
                bg.setColor(globalVariables.simpleButton.mc);    
            }
        }
    }
    
    
}
function console1(cmd) {
    var i = 0;
    var commandFound;
    while (i < cmds.commands.length) {
        if (cmd == cmds.commands[i]) {
            commandFound = true;
            break;
        } else if (commandFound != true) {
            i++;
        }
    }
    if (commandFound) {
        if (cmd == "help") {
            var v = 0;
            while(v < cmds.commands.length){
                console.log(cmds.commands[v]," ",cmds.commExplain[v]);
                v++
            }
            
        }
        if (cmd == "devmode") {
            globalVariables.player.inventory.push();
        }
        if (cmd == "altervariable") {
            var userInput = readLine("what global variable would you like to change ");
            var userInput2 = readLine("what would you like to change it to ");
            let value;
            if (userInput2.toLowerCase() === "true") {
                value = true;
            } else if (userInput2.toLowerCase() === "false") {
                value = false;
            } else if (!isNaN(userInput2)) {
                value = Number(userInput2);
            } else {
                value = userInput2;
            }
            if (globalVariables.hasOwnProperty(userInput)) {
                globalVariables[userInput] = value;
                console.log(
                    userInput + " is now set to " + globalVariables[userInput]
                );
            } else {
                console.log("That variable does not exist.");
            }
        }
        if (cmd == "saveedit") {
            var userInput = readLine("what global variable would you like to change ");
            var userInput2 = readLine("what would you like to change it to ");
            let value;
            if (userInput2.toLowerCase() === "true") {
                value = true;
            } else if (userInput2.toLowerCase() === "false") {
                value = false;
            } else if (!isNaN(userInput2)) {
                value = Number(userInput2);
            } else {
                value = userInput2;
            }
            if (saves.CSD.hasOwnProperty(userInput)) {
                saves.CSD[userInput] = value;
                console.log(
                    userInput + " is now set to " + saves.CSD[userInput]
                );
            } else {
                console.log("That variable does not exist.");
            }
        }
    } else {
        console.log("Err");
    }
}
function TICK() {
    if (globalVariables.mainMenuOnScreen) {
        game();
    }
}
function game() {
    
}
function drawTextBox(text,x ,y ,font,bgcolor,bcolor,type,action ){
    var padding = 8;

    var t = new Text(text);
    t.setFont(font);
    t.setPosition(x, y);

    var width = t.getWidth() + padding * 2;
    var height = t.getHeight() + padding * 2;

    var bg = new Rectangle(width, height);
    bg.setPosition(x - padding, y - t.getHeight());
    bg.setColor(bgcolor);
    add(bg);

    var border = new Rectangle(width, height);
    border.setPosition(x - padding, y - t.getHeight());
    border.setColor("rgba(0,0,0,0)");
    border.setBorderColor(bcolor);
    border.setBorderWidth(2);
    add(border);

    t.setColor("white");
    add(t);
    return { bg: bg, border:border,text:t, type:type, action:action};

}
function setupMenu() {
    
    globalVariables.mainMenuOnScreen = true
    globalVariables.textBoxes.push(drawTextBox(TITLENAME,globalVariables.screenX / 3, 50, globalVariables.font,globalVariables.coolButton.mc,globalVariables.coolButton.sc,"cool","TITLE"));
    globalVariables.textBoxes.push(drawTextBox("Click here to start new game",globalVariables.screenX/20, globalVariables.screenY/3, globalVariables.font,globalVariables.coolButton.mc,globalVariables.coolButton.sc,"cool","newGame"));
    globalVariables.textBoxes.push(drawTextBox("Click here to load game",globalVariables.screenX/20, globalVariables.screenY/1.9, globalVariables.font,globalVariables.simpleButton.mc,globalVariables.simpleButton.sc,"simple","loadLatest"));
    globalVariables.textBoxes.push(drawTextBox("Click here to load game",globalVariables.screenX/20, globalVariables.screenY/2, globalVariables.font,globalVariables.simpleButton.mc,globalVariables.simpleButton.sc,"simple","load"));
    
    
    
}

function mainMenuInteractions(action,obj){

    if(globalVariables.mainMenuOnScreen){
        if(globalVariables.debug2){
                console.log("working mainMenuInteractions")
        } 
        
        if(action == "newGame"){
            clearAllTextBoxes();
            globalVariables.mainMenuOnScreen = false;
            globalVariables.ng = true;
            intro();
        } 
        if(action == "load"){
            clearAllTextBoxes();
            globalVariables.mainMenuOnScreen = false;
            globalVariables.ld = true;
            loadMenu();
        }
        if(action == "TITLE"){
            
            if(globalVariables.devToggle){
                if(globalVariables.debug2){
                    console.log("working interaction");
                }
                for(var i = 0; i < globalVariables.dev.length; i++){
                    if(globalVariables.debug2){
                        console.log("working loop")
                    }
                    var startX = 80;
                    
                    var multX = startX + (i * 30);
                     
                    globalVariables.textBoxes.push(drawTextBox(globalVariables.dev[i]    ,globalVariables.screenX / 3, multX, globalVariables.fontHalf + globalVariables.fontType,globalVariables.simpleButton.mc,globalVariables.simpleButton.sc,"simple","dev"));
                }
                globalVariables.devToggle = false;
                
            }else{ 
                for (var i = globalVariables.textBoxes.length - 1; i >= 0; i--){
                    var obj = globalVariables.textBoxes[i];
                    if(obj.action == "dev"){
                        remove(obj.bg);
                        remove(obj.border);
                        remove(obj.text);
                        if(globalVariables.debug2){
                            console.log(obj.action)
                        }
                        
                        globalVariables.textBoxes.splice(i,1);
                        globalVariables.devToggle = true;
                    }
                }
            }
        }
    }
}
function initNPC(imageSet) {
    NPCLIST = {};
}
function clearAllTextBoxes(){
    for (var i = 0; i < globalVariables.textBoxes.length; i++){
        var obj = globalVariables.textBoxes[i];

        remove(obj.bg);
        remove(obj.border);
        remove(obj.text);
    }
}
function initPlayableAlly(images,x,y,Xtrahealth,name,item1,item2,startingItems,startingskills,SPD,DEF,MDMG) {
    //will add back once i get a placeholderImage
    //let graphic = new WebImage(images);
    //graphic.setPosition(x, y);
    //add(graphic);

    globalVariables.ally = {
        name: name,
        totalhealth: 100 + Xtrahealth,
        leftarm:[100,present],
        rightarm:[100,present],
        leftleg:[100,present],
        rightleg:[100,present],
        level: 1,
        inventory: [startingItems, item1, item2],
        skills: startingskills,
        mainHand: item1,
        secondaryHand: item2,
        x: x,
        y: y,
        SPD: 50 + SPD,
        DEF: 50 + DEF,
        MDMG:0 + MDMG,
        images: images,
        graphic: graphic,
    };
}
function initCharacter(images,x,y,Xtrahealth,name,item1,item2,startingItems,startingskills,SPD,DEF,MDMG) {
    //will add back once i get a placeholderImage
    //let graphic = new WebImage(images);
    //graphic.setPosition(x, y);
    //add(graphic);

    globalVariables.player = {
        name: name,
        totalhealth: 100 + Xtrahealth,
        leftarm:[100,present],
        rightarm:[100,present],
        leftleg:[100,present],
        rightleg:[100,present],
        level: 1,
        inventory: [startingItems, item1, item2],
        skills: startingskills,
        mainHand: item1,
        secondaryHand: item2,
        x: x,
        y: y,
        SPD: 50 + SPD,
        DEF: 50 + DEF,
        MDMG:0 + MDMG,
        images: images,
        graphic: graphic,
    };
}
launched();
