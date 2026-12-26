gdjs.GameCode = {};
gdjs.GameCode.localVariables = [];
gdjs.GameCode.idToCallbackMap = new Map();
gdjs.GameCode.forEachIndex2 = 0;

gdjs.GameCode.forEachObjects2 = [];

gdjs.GameCode.forEachTemporary2 = null;

gdjs.GameCode.forEachTotalCount2 = 0;

gdjs.GameCode.GDmapObjects1= [];
gdjs.GameCode.GDmapObjects2= [];
gdjs.GameCode.GDmapObjects3= [];
gdjs.GameCode.GDmapObjects4= [];
gdjs.GameCode.GDRedObjects1= [];
gdjs.GameCode.GDRedObjects2= [];
gdjs.GameCode.GDRedObjects3= [];
gdjs.GameCode.GDRedObjects4= [];
gdjs.GameCode.GDGreenObjects1= [];
gdjs.GameCode.GDGreenObjects2= [];
gdjs.GameCode.GDGreenObjects3= [];
gdjs.GameCode.GDGreenObjects4= [];
gdjs.GameCode.GDCannon_9595ballObjects1= [];
gdjs.GameCode.GDCannon_9595ballObjects2= [];
gdjs.GameCode.GDCannon_9595ballObjects3= [];
gdjs.GameCode.GDCannon_9595ballObjects4= [];
gdjs.GameCode.GDHealthObjects1= [];
gdjs.GameCode.GDHealthObjects2= [];
gdjs.GameCode.GDHealthObjects3= [];
gdjs.GameCode.GDHealthObjects4= [];
gdjs.GameCode.GDexplosionObjects1= [];
gdjs.GameCode.GDexplosionObjects2= [];
gdjs.GameCode.GDexplosionObjects3= [];
gdjs.GameCode.GDexplosionObjects4= [];
gdjs.GameCode.GDinstructionsObjects1= [];
gdjs.GameCode.GDinstructionsObjects2= [];
gdjs.GameCode.GDinstructionsObjects3= [];
gdjs.GameCode.GDinstructionsObjects4= [];
gdjs.GameCode.GDBoardObjects1= [];
gdjs.GameCode.GDBoardObjects2= [];
gdjs.GameCode.GDBoardObjects3= [];
gdjs.GameCode.GDBoardObjects4= [];
gdjs.GameCode.GDNewSpriteObjects1= [];
gdjs.GameCode.GDNewSpriteObjects2= [];
gdjs.GameCode.GDNewSpriteObjects3= [];
gdjs.GameCode.GDNewSpriteObjects4= [];
gdjs.GameCode.GDroundDisplayObjects1= [];
gdjs.GameCode.GDroundDisplayObjects2= [];
gdjs.GameCode.GDroundDisplayObjects3= [];
gdjs.GameCode.GDroundDisplayObjects4= [];
gdjs.GameCode.GDWinner_9595textObjects1= [];
gdjs.GameCode.GDWinner_9595textObjects2= [];
gdjs.GameCode.GDWinner_9595textObjects3= [];
gdjs.GameCode.GDWinner_9595textObjects4= [];
gdjs.GameCode.GDstartObjects1= [];
gdjs.GameCode.GDstartObjects2= [];
gdjs.GameCode.GDstartObjects3= [];
gdjs.GameCode.GDstartObjects4= [];
gdjs.GameCode.GDrestartObjects1= [];
gdjs.GameCode.GDrestartObjects2= [];
gdjs.GameCode.GDrestartObjects3= [];
gdjs.GameCode.GDrestartObjects4= [];


gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRedObjects2Objects = Hashtable.newFrom({"Red": gdjs.GameCode.GDRedObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDmapObjects2Objects = Hashtable.newFrom({"map": gdjs.GameCode.GDmapObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDmapObjects2Objects = Hashtable.newFrom({"map": gdjs.GameCode.GDmapObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGreenObjects2Objects = Hashtable.newFrom({"Green": gdjs.GameCode.GDGreenObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDmapObjects2Objects = Hashtable.newFrom({"map": gdjs.GameCode.GDmapObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDmapObjects2Objects = Hashtable.newFrom({"map": gdjs.GameCode.GDmapObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRedObjects2Objects = Hashtable.newFrom({"Red": gdjs.GameCode.GDRedObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGreenObjects2Objects = Hashtable.newFrom({"Green": gdjs.GameCode.GDGreenObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGreenObjects2Objects = Hashtable.newFrom({"Green": gdjs.GameCode.GDGreenObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRedObjects2Objects = Hashtable.newFrom({"Red": gdjs.GameCode.GDRedObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGreenObjects2Objects = Hashtable.newFrom({"Green": gdjs.GameCode.GDGreenObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRedObjects2Objects = Hashtable.newFrom({"Red": gdjs.GameCode.GDRedObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDmapObjects2Objects = Hashtable.newFrom({"map": gdjs.GameCode.GDmapObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects3Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGreenObjects3Objects = Hashtable.newFrom({"Green": gdjs.GameCode.GDGreenObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDexplosionObjects3Objects = Hashtable.newFrom({"explosion": gdjs.GameCode.GDexplosionObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects3Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRedObjects3Objects = Hashtable.newFrom({"Red": gdjs.GameCode.GDRedObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDexplosionObjects3Objects = Hashtable.newFrom({"explosion": gdjs.GameCode.GDexplosionObjects3});
gdjs.GameCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.GameCode.GDCannon_9595ballObjects2, gdjs.GameCode.GDCannon_9595ballObjects3);

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects3Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGreenObjects3Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCannon_9595ballObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCannon_9595ballObjects3[i].getVariableString(gdjs.GameCode.GDCannon_9595ballObjects3[i].getVariables().getFromIndex(0)) == "Red" ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCannon_9595ballObjects3[k] = gdjs.GameCode.GDCannon_9595ballObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCannon_9595ballObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCannon_9595ballObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCannon_9595ballObjects3[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCannon_9595ballObjects3[k] = gdjs.GameCode.GDCannon_9595ballObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCannon_9595ballObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCannon_9595ballObjects3 */
/* Reuse gdjs.GameCode.GDGreenObjects3 */
gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects3);
gdjs.GameCode.GDexplosionObjects3.length = 0;

{for(var i = 0, len = gdjs.GameCode.GDRedObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects3[i].returnVariable(gdjs.GameCode.GDRedObjects3[i].getVariables().getFromIndex(2)).add(1);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDexplosionObjects3Objects, (( gdjs.GameCode.GDGreenObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDGreenObjects3[0].getPointX("")), (( gdjs.GameCode.GDGreenObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDGreenObjects3[0].getPointY("")), "Layer");
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "soundsexplode.ogg", 3, false, 100, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDCannon_9595ballObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCannon_9595ballObjects3[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDCannon_9595ballObjects2, gdjs.GameCode.GDCannon_9595ballObjects3);

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects3);
gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects3Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRedObjects3Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCannon_9595ballObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCannon_9595ballObjects3[i].getVariableString(gdjs.GameCode.GDCannon_9595ballObjects3[i].getVariables().getFromIndex(0)) == "Green" ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCannon_9595ballObjects3[k] = gdjs.GameCode.GDCannon_9595ballObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCannon_9595ballObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects3[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects3[k] = gdjs.GameCode.GDGreenObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects3.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCannon_9595ballObjects3 */
/* Reuse gdjs.GameCode.GDGreenObjects3 */
/* Reuse gdjs.GameCode.GDRedObjects3 */
gdjs.GameCode.GDexplosionObjects3.length = 0;

{for(var i = 0, len = gdjs.GameCode.GDGreenObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects3[i].returnVariable(gdjs.GameCode.GDGreenObjects3[i].getVariables().getFromIndex(3)).add(1);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDexplosionObjects3Objects, (( gdjs.GameCode.GDRedObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDRedObjects3[0].getPointX("")), (( gdjs.GameCode.GDRedObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDRedObjects3[0].getPointY("")), "Layer");
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "soundsexplode.ogg", 3, false, 100, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDCannon_9595ballObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCannon_9595ballObjects3[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.GameCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cannon_ball"), gdjs.GameCode.GDCannon_9595ballObjects1);

for (gdjs.GameCode.forEachIndex2 = 0;gdjs.GameCode.forEachIndex2 < gdjs.GameCode.GDCannon_9595ballObjects1.length;++gdjs.GameCode.forEachIndex2) {
gdjs.GameCode.GDCannon_9595ballObjects2.length = 0;


gdjs.GameCode.forEachTemporary2 = gdjs.GameCode.GDCannon_9595ballObjects1[gdjs.GameCode.forEachIndex2];
gdjs.GameCode.GDCannon_9595ballObjects2.push(gdjs.GameCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.GameCode.eventsList0(runtimeScene);} //Subevents end.
}
}

}


};gdjs.GameCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);
gdjs.copyArray(runtimeScene.getObjects("map"), gdjs.GameCode.GDmapObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRedObjects2Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDmapObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRedObjects2 */
/* Reuse gdjs.GameCode.GDmapObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].separateFromObjectsList(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDmapObjects2Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects2);
gdjs.copyArray(runtimeScene.getObjects("map"), gdjs.GameCode.GDmapObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGreenObjects2Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDmapObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGreenObjects2 */
/* Reuse gdjs.GameCode.GDmapObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].separateFromObjectsList(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDmapObjects2Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects2);
gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRedObjects2Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGreenObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGreenObjects2 */
/* Reuse gdjs.GameCode.GDRedObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].separateFromObjectsList(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGreenObjects2Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects2);
gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRedObjects2Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGreenObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGreenObjects2 */
/* Reuse gdjs.GameCode.GDRedObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].separateFromObjectsList(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRedObjects2Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cannon_ball"), gdjs.GameCode.GDCannon_9595ballObjects2);
gdjs.copyArray(runtimeScene.getObjects("map"), gdjs.GameCode.GDmapObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDmapObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCannon_9595ballObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDCannon_9595ballObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCannon_9595ballObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{


gdjs.GameCode.eventsList1(runtimeScene);
}


};gdjs.GameCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDRedObjects2, gdjs.GameCode.GDRedObjects3);

{for(var i = 0, len = gdjs.GameCode.GDRedObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects3[i].rotate(-50, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDRedObjects2, gdjs.GameCode.GDRedObjects3);

{for(var i = 0, len = gdjs.GameCode.GDRedObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects3[i].rotate(50, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRedObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].addPolarForce((gdjs.GameCode.GDRedObjects2[i].getAngle()) + 90, 100, 0);
}
}
}

}


};gdjs.GameCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDGreenObjects1, gdjs.GameCode.GDGreenObjects2);

{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].rotate(-50, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDGreenObjects1, gdjs.GameCode.GDGreenObjects2);

{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].rotate(50, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGreenObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDGreenObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects1[i].addPolarForce((gdjs.GameCode.GDGreenObjects1[i].getAngle()) + 90, 100, 0);
}
}
}

}


};gdjs.GameCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getVariableNumber(gdjs.GameCode.GDRedObjects2[i].getVariables().getFromIndex(1)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects1[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects1[k] = gdjs.GameCode.GDGreenObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects1[i].getVariableNumber(gdjs.GameCode.GDGreenObjects1[i].getVariables().getFromIndex(1)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects1[k] = gdjs.GameCode.GDGreenObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects1.length = k;
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList4(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtsExt__MousePointerLock__isPointerLocked.func(runtimeScene, null));
}
if (isConditionTrue_0) {
{gdjs.evtsExt__MousePointerLock__RequestPointerLock.func(runtimeScene, null);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.camera.layerIsVisible(runtimeScene, "hide"));
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList5(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.eventsList7 = function(runtimeScene, asyncObjectsList) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}
}

}


};gdjs.GameCode.asyncCallback13562868 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameCode.localVariables);

{ //Subevents
gdjs.GameCode.eventsList7(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.GameCode.localVariables.length = 0;
}
gdjs.GameCode.idToCallbackMap.set(13562868, gdjs.GameCode.asyncCallback13562868);
gdjs.GameCode.eventsList8 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.GameCode.asyncCallback13562868(runtimeScene, asyncObjectsList)), 13562868, asyncObjectsList);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.eventsList9 = function(runtimeScene, asyncObjectsList) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(true);
}
}

}


};gdjs.GameCode.asyncCallback13567660 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameCode.localVariables);

{ //Subevents
gdjs.GameCode.eventsList9(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.GameCode.localVariables.length = 0;
}
gdjs.GameCode.idToCallbackMap.set(13567660, gdjs.GameCode.asyncCallback13567660);
gdjs.GameCode.eventsList10 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.GameCode.asyncCallback13567660(runtimeScene, asyncObjectsList)), 13567660, asyncObjectsList);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.eventsList11 = function(runtimeScene, asyncObjectsList) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
}

}


};gdjs.GameCode.asyncCallback13570020 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameCode.localVariables);

{ //Subevents
gdjs.GameCode.eventsList11(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.GameCode.localVariables.length = 0;
}
gdjs.GameCode.idToCallbackMap.set(13570020, gdjs.GameCode.asyncCallback13570020);
gdjs.GameCode.eventsList12 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.GameCode.asyncCallback13570020(runtimeScene, asyncObjectsList)), 13570020, asyncObjectsList);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects = Hashtable.newFrom({"Cannon_ball": gdjs.GameCode.GDCannon_9595ballObjects2});
gdjs.GameCode.eventsList13 = function(runtimeScene, asyncObjectsList) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
}

}


};gdjs.GameCode.asyncCallback13575692 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameCode.localVariables);

{ //Subevents
gdjs.GameCode.eventsList13(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.GameCode.localVariables.length = 0;
}
gdjs.GameCode.idToCallbackMap.set(13575692, gdjs.GameCode.asyncCallback13575692);
gdjs.GameCode.eventsList14 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.GameCode.asyncCallback13575692(runtimeScene, asyncObjectsList)), 13575692, asyncObjectsList);
}
}

}


};gdjs.GameCode.eventsList15 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getVariableNumber(gdjs.GameCode.GDGreenObjects2[i].getVariables().getFromIndex(1)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGreenObjects2 */
gdjs.GameCode.GDCannon_9595ballObjects2.length = 0;

{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDGreenObjects2[i].getPointX("Point")), (gdjs.GameCode.GDGreenObjects2[i].getPointY("Point")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDGreenObjects2[i].getAngle()) + 180, 150, null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDGreenObjects2[i].getPointX("Point2")), (gdjs.GameCode.GDGreenObjects2[i].getPointY("Point2")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDGreenObjects2[i].getAngle()) + 180, 150, null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDGreenObjects2[i].getPointX("Point6")), (gdjs.GameCode.GDGreenObjects2[i].getPointY("Point6")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDGreenObjects2[i].getAngle()) + 180, 150, null);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}

{ //Subevents
gdjs.GameCode.eventsList8(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getVariableNumber(gdjs.GameCode.GDGreenObjects2[i].getVariables().getFromIndex(1)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGreenObjects2 */
gdjs.GameCode.GDCannon_9595ballObjects2.length = 0;

{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDGreenObjects2[i].getPointX("Point3")), (gdjs.GameCode.GDGreenObjects2[i].getPointY("Point3")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDGreenObjects2[i].getAngle()), 150, null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDGreenObjects2[i].getPointX("Point4")), (gdjs.GameCode.GDGreenObjects2[i].getPointY("Point4")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDGreenObjects2[i].getAngle()), 150, null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDGreenObjects2[i].getPointX("Point5")), (gdjs.GameCode.GDGreenObjects2[i].getPointY("Point5")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDGreenObjects2[i].getAngle()), 150, null);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}

{ //Subevents
gdjs.GameCode.eventsList10(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getVariableNumber(gdjs.GameCode.GDRedObjects2[i].getVariables().getFromIndex(1)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRedObjects2 */
gdjs.GameCode.GDCannon_9595ballObjects2.length = 0;

{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDRedObjects2[i].getPointX("Point")), (gdjs.GameCode.GDRedObjects2[i].getPointY("Point")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDRedObjects2[i].getAngle()) + 180, 150, null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDRedObjects2[i].getPointX("Point2")), (gdjs.GameCode.GDRedObjects2[i].getPointY("Point2")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDRedObjects2[i].getAngle()) + 180, 150, null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDRedObjects2[i].getPointX("Point6")), (gdjs.GameCode.GDRedObjects2[i].getPointY("Point6")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDRedObjects2[i].getAngle()) + 180, 150, null);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(false);
}

{ //Subevents
gdjs.GameCode.eventsList12(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getVariableNumber(gdjs.GameCode.GDRedObjects2[i].getVariables().getFromIndex(1)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRedObjects2 */
gdjs.GameCode.GDCannon_9595ballObjects2.length = 0;

{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDRedObjects2[i].getPointX("Point3")), (gdjs.GameCode.GDRedObjects2[i].getPointY("Point3")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDRedObjects2[i].getAngle()), 150, null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDRedObjects2[i].getPointX("Point4")), (gdjs.GameCode.GDRedObjects2[i].getPointY("Point4")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDRedObjects2[i].getAngle()), 150, null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].getBehavior("FireBullet").Fire((gdjs.GameCode.GDRedObjects2[i].getPointX("Point5")), (gdjs.GameCode.GDRedObjects2[i].getPointY("Point5")), gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCannon_95959595ballObjects2Objects, (gdjs.GameCode.GDRedObjects2[i].getAngle()), 150, null);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}

{ //Subevents
gdjs.GameCode.eventsList14(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cannon_ball"), gdjs.GameCode.GDCannon_9595ballObjects2);
gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCannon_9595ballObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDCannon_9595ballObjects2[i].getVariableString(gdjs.GameCode.GDCannon_9595ballObjects2[i].getVariables().getFromIndex(0)) == "" ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCannon_9595ballObjects2[k] = gdjs.GameCode.GDCannon_9595ballObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDCannon_9595ballObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCannon_9595ballObjects2 */
/* Reuse gdjs.GameCode.GDRedObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDCannon_9595ballObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCannon_9595ballObjects2[i].returnVariable(gdjs.GameCode.GDCannon_9595ballObjects2[i].getVariables().getFromIndex(0)).setString("Red");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCannon_9595ballObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCannon_9595ballObjects2[i].getBehavior("MultiplayerObject").setPlayerObjectOwnership((( gdjs.GameCode.GDRedObjects2.length === 0 ) ? 0 :gdjs.GameCode.GDRedObjects2[0].getBehavior("MultiplayerObject").getPlayerObjectOwnership()));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCannon_9595ballObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCannon_9595ballObjects2[i].resetTimer("life");
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "cannon-fire.mp3", 2, false, 80, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cannon_ball"), gdjs.GameCode.GDCannon_9595ballObjects1);
gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCannon_9595ballObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDCannon_9595ballObjects1[i].getVariableString(gdjs.GameCode.GDCannon_9595ballObjects1[i].getVariables().getFromIndex(0)) == "" ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCannon_9595ballObjects1[k] = gdjs.GameCode.GDCannon_9595ballObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDCannon_9595ballObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects1[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects1[k] = gdjs.GameCode.GDGreenObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCannon_9595ballObjects1 */
/* Reuse gdjs.GameCode.GDGreenObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDCannon_9595ballObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCannon_9595ballObjects1[i].returnVariable(gdjs.GameCode.GDCannon_9595ballObjects1[i].getVariables().getFromIndex(0)).setString("Green");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCannon_9595ballObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCannon_9595ballObjects1[i].getBehavior("MultiplayerObject").setPlayerObjectOwnership((( gdjs.GameCode.GDGreenObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDGreenObjects1[0].getBehavior("MultiplayerObject").getPlayerObjectOwnership()));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCannon_9595ballObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCannon_9595ballObjects1[i].resetTimer("life");
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "cannon-fire.mp3", 2, false, 80, 1);
}
}

}


};gdjs.GameCode.eventsList16 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.camera.layerIsVisible(runtimeScene, "hide"));
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList15(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.eventsList17 = function(runtimeScene, asyncObjectsList) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() < 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() < 2);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
}

}


};gdjs.GameCode.asyncCallback13582804 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameCode.localVariables);

{ //Subevents
gdjs.GameCode.eventsList17(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.GameCode.localVariables.length = 0;
}
gdjs.GameCode.idToCallbackMap.set(13582804, gdjs.GameCode.asyncCallback13582804);
gdjs.GameCode.eventsList18 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.GameCode.asyncCallback13582804(runtimeScene, asyncObjectsList)), 13582804, asyncObjectsList);
}
}

}


};gdjs.GameCode.eventsList19 = function(runtimeScene, asyncObjectsList) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() < 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() < 2);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
}

}


};gdjs.GameCode.asyncCallback13586132 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameCode.localVariables);

{ //Subevents
gdjs.GameCode.eventsList19(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.GameCode.localVariables.length = 0;
}
gdjs.GameCode.idToCallbackMap.set(13586132, gdjs.GameCode.asyncCallback13586132);
gdjs.GameCode.eventsList20 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.GameCode.asyncCallback13586132(runtimeScene, asyncObjectsList)), 13586132, asyncObjectsList);
}
}

}


};gdjs.GameCode.eventsList21 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getVariableNumber(gdjs.GameCode.GDRedObjects2[i].getVariables().getFromIndex(1)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRedObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].getBehavior("Animation").setAnimationName("dead");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getVariableNumber(gdjs.GameCode.GDRedObjects2[i].getVariables().getFromIndex(1)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.isCurrentPlayerHost();
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13582652);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(2).add(1);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList18(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getVariableNumber(gdjs.GameCode.GDGreenObjects2[i].getVariables().getFromIndex(1)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGreenObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].getBehavior("Animation").setAnimationName("dead");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects1[i].getVariableNumber(gdjs.GameCode.GDGreenObjects1[i].getVariables().getFromIndex(1)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects1[k] = gdjs.GameCode.GDGreenObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.isCurrentPlayerHost();
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13585980);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(2).add(1);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList20(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDexplosionObjects2Objects = Hashtable.newFrom({"explosion": gdjs.GameCode.GDexplosionObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDexplosionObjects2Objects = Hashtable.newFrom({"explosion": gdjs.GameCode.GDexplosionObjects2});
gdjs.GameCode.eventsList22 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects2);
gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getVariableNumber(gdjs.GameCode.GDGreenObjects2[i].getVariables().getFromIndex(3)) > ((gdjs.GameCode.GDRedObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDRedObjects2[0].getVariables()).getFromIndex(3).getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRedObjects2 */
gdjs.GameCode.GDexplosionObjects2.length = 0;

{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].returnVariable(gdjs.GameCode.GDRedObjects2[i].getVariables().getFromIndex(3)).add(1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].returnVariable(gdjs.GameCode.GDRedObjects2[i].getVariables().getFromIndex(1)).sub(1);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDexplosionObjects2Objects, (( gdjs.GameCode.GDRedObjects2.length === 0 ) ? 0 :gdjs.GameCode.GDRedObjects2[0].getPointX("")), (( gdjs.GameCode.GDRedObjects2.length === 0 ) ? 0 :gdjs.GameCode.GDRedObjects2[0].getPointY("")), "Layer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects2);
gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getVariableNumber(gdjs.GameCode.GDRedObjects2[i].getVariables().getFromIndex(2)) > ((gdjs.GameCode.GDGreenObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDGreenObjects2[0].getVariables()).getFromIndex(2).getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGreenObjects2 */
gdjs.GameCode.GDexplosionObjects2.length = 0;

{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].returnVariable(gdjs.GameCode.GDGreenObjects2[i].getVariables().getFromIndex(2)).add(1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].returnVariable(gdjs.GameCode.GDGreenObjects2[i].getVariables().getFromIndex(1)).sub(1);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDexplosionObjects2Objects, (( gdjs.GameCode.GDGreenObjects2.length === 0 ) ? 0 :gdjs.GameCode.GDGreenObjects2[0].getPointX("")), (( gdjs.GameCode.GDGreenObjects2.length === 0 ) ? 0 :gdjs.GameCode.GDGreenObjects2[0].getPointY("")), "Layer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cannon_ball"), gdjs.GameCode.GDCannon_9595ballObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCannon_9595ballObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDCannon_9595ballObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCannon_9595ballObjects2[k] = gdjs.GameCode.GDCannon_9595ballObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDCannon_9595ballObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCannon_9595ballObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDCannon_9595ballObjects2[i].getTimerElapsedTimeInSecondsOrNaN("life") >= 8 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCannon_9595ballObjects2[k] = gdjs.GameCode.GDCannon_9595ballObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDCannon_9595ballObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCannon_9595ballObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDCannon_9595ballObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCannon_9595ballObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Health"), gdjs.GameCode.GDHealthObjects2);
/* Reuse gdjs.GameCode.GDRedObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDHealthObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDHealthObjects2[i].getBehavior("Text").setText(((gdjs.GameCode.GDRedObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDRedObjects2[0].getVariables()).getFromIndex(1).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGreenObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Health"), gdjs.GameCode.GDHealthObjects2);
{for(var i = 0, len = gdjs.GameCode.GDHealthObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDHealthObjects2[i].getBehavior("Text").setText(((gdjs.GameCode.GDGreenObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDGreenObjects2[0].getVariables()).getFromIndex(1).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("explosion"), gdjs.GameCode.GDexplosionObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDexplosionObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDexplosionObjects2[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDexplosionObjects2[k] = gdjs.GameCode.GDexplosionObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDexplosionObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDexplosionObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDexplosionObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDexplosionObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getVariableNumber(gdjs.GameCode.GDGreenObjects2[i].getVariables().getFromIndex(1)) < 7 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getVariableNumber(gdjs.GameCode.GDGreenObjects2[i].getVariables().getFromIndex(1)) > 3 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGreenObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].getBehavior("Animation").setAnimationName("damage1");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getVariableNumber(gdjs.GameCode.GDGreenObjects2[i].getVariables().getFromIndex(1)) < 4 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects2[i].getVariableNumber(gdjs.GameCode.GDGreenObjects2[i].getVariables().getFromIndex(1)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects2[k] = gdjs.GameCode.GDGreenObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects2.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGreenObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDGreenObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGreenObjects2[i].getBehavior("Animation").setAnimationName("damage2");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getVariableNumber(gdjs.GameCode.GDRedObjects2[i].getVariables().getFromIndex(1)) < 7 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects2[i].getVariableNumber(gdjs.GameCode.GDRedObjects2[i].getVariables().getFromIndex(1)) > 3 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects2[k] = gdjs.GameCode.GDRedObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects2.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRedObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDRedObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects2[i].getBehavior("Animation").setAnimationName("damage1");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Red"), gdjs.GameCode.GDRedObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects1[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects1[k] = gdjs.GameCode.GDRedObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects1[i].getVariableNumber(gdjs.GameCode.GDRedObjects1[i].getVariables().getFromIndex(1)) < 4 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects1[k] = gdjs.GameCode.GDRedObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRedObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDRedObjects1[i].getVariableNumber(gdjs.GameCode.GDRedObjects1[i].getVariables().getFromIndex(1)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRedObjects1[k] = gdjs.GameCode.GDRedObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDRedObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRedObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDRedObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRedObjects1[i].getBehavior("Animation").setAnimationName("damage2");
}
}
}

}


};gdjs.GameCode.eventsList23 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.showLayer(runtimeScene, "hide");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
{gdjs.evtTools.camera.hideLayer(runtimeScene, "hide");
}
}

}


};gdjs.GameCode.eventsList24 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.isCurrentPlayerHost();
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("restart"), gdjs.GameCode.GDrestartObjects2);
{for(var i = 0, len = gdjs.GameCode.GDrestartObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDrestartObjects2[i].hide(false);
}
}
}

}


};gdjs.GameCode.eventsList25 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.isCurrentPlayerHost();
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("restart"), gdjs.GameCode.GDrestartObjects2);
{for(var i = 0, len = gdjs.GameCode.GDrestartObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDrestartObjects2[i].hide(false);
}
}
}

}


};gdjs.GameCode.eventsList26 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() >= 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Winner_text"), gdjs.GameCode.GDWinner_9595textObjects2);
{for(var i = 0, len = gdjs.GameCode.GDWinner_9595textObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDWinner_9595textObjects2[i].getBehavior("Text").setText("Red Wins");
}
}
{for(var i = 0, len = gdjs.GameCode.GDWinner_9595textObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDWinner_9595textObjects2[i].hide(false);
}
}

{ //Subevents
gdjs.GameCode.eventsList24(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() >= 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Winner_text"), gdjs.GameCode.GDWinner_9595textObjects2);
{for(var i = 0, len = gdjs.GameCode.GDWinner_9595textObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDWinner_9595textObjects2[i].getBehavior("Text").setText("Green Wins");
}
}
{for(var i = 0, len = gdjs.GameCode.GDWinner_9595textObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDWinner_9595textObjects2[i].hide(false);
}
}

{ //Subevents
gdjs.GameCode.eventsList25(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("restart"), gdjs.GameCode.GDrestartObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDrestartObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDrestartObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDrestartObjects1[k] = gdjs.GameCode.GDrestartObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDrestartObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDrestartObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDrestartObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDrestartObjects1[k] = gdjs.GameCode.GDrestartObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDrestartObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.isCurrentPlayerHost();
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(1);
}
}

}


};gdjs.GameCode.eventsList27 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Green"), gdjs.GameCode.GDGreenObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGreenObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDGreenObjects1[i].getBehavior("MultiplayerObject").isObjectOwnedByCurrentPlayer() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGreenObjects1[k] = gdjs.GameCode.GDGreenObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDGreenObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.multiplayerVariablesManager.takeVariableOwnership(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(2));
}
{gdjs.multiplayerVariablesManager.takeVariableOwnership(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(3));
}
}

}


};gdjs.GameCode.eventsList28 = function(runtimeScene, asyncObjectsList) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(asyncObjectsList.getObjects("roundDisplay"), gdjs.GameCode.GDroundDisplayObjects2);

{for(var i = 0, len = gdjs.GameCode.GDroundDisplayObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDroundDisplayObjects2[i].hide();
}
}
}

}


};gdjs.GameCode.asyncCallback13609652 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameCode.localVariables);

{ //Subevents
gdjs.GameCode.eventsList28(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.GameCode.localVariables.length = 0;
}
gdjs.GameCode.idToCallbackMap.set(13609652, gdjs.GameCode.asyncCallback13609652);
gdjs.GameCode.eventsList29 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameCode.localVariables);
for (const obj of gdjs.GameCode.GDroundDisplayObjects1) asyncObjectsList.addObject("roundDisplay", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.GameCode.asyncCallback13609652(runtimeScene, asyncObjectsList)), 13609652, asyncObjectsList);
}
}

}


};gdjs.GameCode.eventsList30 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Winner_text"), gdjs.GameCode.GDWinner_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("restart"), gdjs.GameCode.GDrestartObjects1);
gdjs.copyArray(runtimeScene.getObjects("roundDisplay"), gdjs.GameCode.GDroundDisplayObjects1);
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "ships_of_war_battle_intense.ogg", 1, false, 40, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDroundDisplayObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDroundDisplayObjects1[i].getBehavior("Text").setText("Round " + runtimeScene.getGame().getVariables().getFromIndex(2).getAsString());
}
}
{for(var i = 0, len = gdjs.GameCode.GDrestartObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDrestartObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDWinner_9595textObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDWinner_9595textObjects1[i].hide();
}
}

{ //Subevents
gdjs.GameCode.eventsList29(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.eventsList31 = function(runtimeScene) {

{


gdjs.GameCode.eventsList2(runtimeScene);
}


{


gdjs.GameCode.eventsList6(runtimeScene);
}


{


gdjs.GameCode.eventsList16(runtimeScene);
}


{


gdjs.GameCode.eventsList21(runtimeScene);
}


{


gdjs.GameCode.eventsList22(runtimeScene);
}


{


gdjs.GameCode.eventsList23(runtimeScene);
}


{


gdjs.GameCode.eventsList26(runtimeScene);
}


{


gdjs.GameCode.eventsList27(runtimeScene);
}


{


gdjs.GameCode.eventsList30(runtimeScene);
}


};

gdjs.GameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameCode.GDmapObjects1.length = 0;
gdjs.GameCode.GDmapObjects2.length = 0;
gdjs.GameCode.GDmapObjects3.length = 0;
gdjs.GameCode.GDmapObjects4.length = 0;
gdjs.GameCode.GDRedObjects1.length = 0;
gdjs.GameCode.GDRedObjects2.length = 0;
gdjs.GameCode.GDRedObjects3.length = 0;
gdjs.GameCode.GDRedObjects4.length = 0;
gdjs.GameCode.GDGreenObjects1.length = 0;
gdjs.GameCode.GDGreenObjects2.length = 0;
gdjs.GameCode.GDGreenObjects3.length = 0;
gdjs.GameCode.GDGreenObjects4.length = 0;
gdjs.GameCode.GDCannon_9595ballObjects1.length = 0;
gdjs.GameCode.GDCannon_9595ballObjects2.length = 0;
gdjs.GameCode.GDCannon_9595ballObjects3.length = 0;
gdjs.GameCode.GDCannon_9595ballObjects4.length = 0;
gdjs.GameCode.GDHealthObjects1.length = 0;
gdjs.GameCode.GDHealthObjects2.length = 0;
gdjs.GameCode.GDHealthObjects3.length = 0;
gdjs.GameCode.GDHealthObjects4.length = 0;
gdjs.GameCode.GDexplosionObjects1.length = 0;
gdjs.GameCode.GDexplosionObjects2.length = 0;
gdjs.GameCode.GDexplosionObjects3.length = 0;
gdjs.GameCode.GDexplosionObjects4.length = 0;
gdjs.GameCode.GDinstructionsObjects1.length = 0;
gdjs.GameCode.GDinstructionsObjects2.length = 0;
gdjs.GameCode.GDinstructionsObjects3.length = 0;
gdjs.GameCode.GDinstructionsObjects4.length = 0;
gdjs.GameCode.GDBoardObjects1.length = 0;
gdjs.GameCode.GDBoardObjects2.length = 0;
gdjs.GameCode.GDBoardObjects3.length = 0;
gdjs.GameCode.GDBoardObjects4.length = 0;
gdjs.GameCode.GDNewSpriteObjects1.length = 0;
gdjs.GameCode.GDNewSpriteObjects2.length = 0;
gdjs.GameCode.GDNewSpriteObjects3.length = 0;
gdjs.GameCode.GDNewSpriteObjects4.length = 0;
gdjs.GameCode.GDroundDisplayObjects1.length = 0;
gdjs.GameCode.GDroundDisplayObjects2.length = 0;
gdjs.GameCode.GDroundDisplayObjects3.length = 0;
gdjs.GameCode.GDroundDisplayObjects4.length = 0;
gdjs.GameCode.GDWinner_9595textObjects1.length = 0;
gdjs.GameCode.GDWinner_9595textObjects2.length = 0;
gdjs.GameCode.GDWinner_9595textObjects3.length = 0;
gdjs.GameCode.GDWinner_9595textObjects4.length = 0;
gdjs.GameCode.GDstartObjects1.length = 0;
gdjs.GameCode.GDstartObjects2.length = 0;
gdjs.GameCode.GDstartObjects3.length = 0;
gdjs.GameCode.GDstartObjects4.length = 0;
gdjs.GameCode.GDrestartObjects1.length = 0;
gdjs.GameCode.GDrestartObjects2.length = 0;
gdjs.GameCode.GDrestartObjects3.length = 0;
gdjs.GameCode.GDrestartObjects4.length = 0;

gdjs.GameCode.eventsList31(runtimeScene);
gdjs.GameCode.GDmapObjects1.length = 0;
gdjs.GameCode.GDmapObjects2.length = 0;
gdjs.GameCode.GDmapObjects3.length = 0;
gdjs.GameCode.GDmapObjects4.length = 0;
gdjs.GameCode.GDRedObjects1.length = 0;
gdjs.GameCode.GDRedObjects2.length = 0;
gdjs.GameCode.GDRedObjects3.length = 0;
gdjs.GameCode.GDRedObjects4.length = 0;
gdjs.GameCode.GDGreenObjects1.length = 0;
gdjs.GameCode.GDGreenObjects2.length = 0;
gdjs.GameCode.GDGreenObjects3.length = 0;
gdjs.GameCode.GDGreenObjects4.length = 0;
gdjs.GameCode.GDCannon_9595ballObjects1.length = 0;
gdjs.GameCode.GDCannon_9595ballObjects2.length = 0;
gdjs.GameCode.GDCannon_9595ballObjects3.length = 0;
gdjs.GameCode.GDCannon_9595ballObjects4.length = 0;
gdjs.GameCode.GDHealthObjects1.length = 0;
gdjs.GameCode.GDHealthObjects2.length = 0;
gdjs.GameCode.GDHealthObjects3.length = 0;
gdjs.GameCode.GDHealthObjects4.length = 0;
gdjs.GameCode.GDexplosionObjects1.length = 0;
gdjs.GameCode.GDexplosionObjects2.length = 0;
gdjs.GameCode.GDexplosionObjects3.length = 0;
gdjs.GameCode.GDexplosionObjects4.length = 0;
gdjs.GameCode.GDinstructionsObjects1.length = 0;
gdjs.GameCode.GDinstructionsObjects2.length = 0;
gdjs.GameCode.GDinstructionsObjects3.length = 0;
gdjs.GameCode.GDinstructionsObjects4.length = 0;
gdjs.GameCode.GDBoardObjects1.length = 0;
gdjs.GameCode.GDBoardObjects2.length = 0;
gdjs.GameCode.GDBoardObjects3.length = 0;
gdjs.GameCode.GDBoardObjects4.length = 0;
gdjs.GameCode.GDNewSpriteObjects1.length = 0;
gdjs.GameCode.GDNewSpriteObjects2.length = 0;
gdjs.GameCode.GDNewSpriteObjects3.length = 0;
gdjs.GameCode.GDNewSpriteObjects4.length = 0;
gdjs.GameCode.GDroundDisplayObjects1.length = 0;
gdjs.GameCode.GDroundDisplayObjects2.length = 0;
gdjs.GameCode.GDroundDisplayObjects3.length = 0;
gdjs.GameCode.GDroundDisplayObjects4.length = 0;
gdjs.GameCode.GDWinner_9595textObjects1.length = 0;
gdjs.GameCode.GDWinner_9595textObjects2.length = 0;
gdjs.GameCode.GDWinner_9595textObjects3.length = 0;
gdjs.GameCode.GDWinner_9595textObjects4.length = 0;
gdjs.GameCode.GDstartObjects1.length = 0;
gdjs.GameCode.GDstartObjects2.length = 0;
gdjs.GameCode.GDstartObjects3.length = 0;
gdjs.GameCode.GDstartObjects4.length = 0;
gdjs.GameCode.GDrestartObjects1.length = 0;
gdjs.GameCode.GDrestartObjects2.length = 0;
gdjs.GameCode.GDrestartObjects3.length = 0;
gdjs.GameCode.GDrestartObjects4.length = 0;


return;

}

gdjs['GameCode'] = gdjs.GameCode;
