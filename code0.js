gdjs.LobbyCode = {};
gdjs.LobbyCode.localVariables = [];
gdjs.LobbyCode.idToCallbackMap = new Map();
gdjs.LobbyCode.GDGreenButtonWithShadowObjects1= [];
gdjs.LobbyCode.GDGreenButtonWithShadowObjects2= [];
gdjs.LobbyCode.GDNewSpriteObjects1= [];
gdjs.LobbyCode.GDNewSpriteObjects2= [];


gdjs.LobbyCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("GreenButtonWithShadow"), gdjs.LobbyCode.GDGreenButtonWithShadowObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LobbyCode.GDGreenButtonWithShadowObjects1.length;i<l;++i) {
    if ( gdjs.LobbyCode.GDGreenButtonWithShadowObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.LobbyCode.GDGreenButtonWithShadowObjects1[k] = gdjs.LobbyCode.GDGreenButtonWithShadowObjects1[i];
        ++k;
    }
}
gdjs.LobbyCode.GDGreenButtonWithShadowObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.multiplayer.openLobbiesWindow(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.hasLobbyGameJustStarted();
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
}

}


};

gdjs.LobbyCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LobbyCode.GDGreenButtonWithShadowObjects1.length = 0;
gdjs.LobbyCode.GDGreenButtonWithShadowObjects2.length = 0;
gdjs.LobbyCode.GDNewSpriteObjects1.length = 0;
gdjs.LobbyCode.GDNewSpriteObjects2.length = 0;

gdjs.LobbyCode.eventsList0(runtimeScene);
gdjs.LobbyCode.GDGreenButtonWithShadowObjects1.length = 0;
gdjs.LobbyCode.GDGreenButtonWithShadowObjects2.length = 0;
gdjs.LobbyCode.GDNewSpriteObjects1.length = 0;
gdjs.LobbyCode.GDNewSpriteObjects2.length = 0;


return;

}

gdjs['LobbyCode'] = gdjs.LobbyCode;
