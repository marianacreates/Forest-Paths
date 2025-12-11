function ExecuteScript(strId)
{
  switch (strId)
  {
      case "630AOfaFJkx":
        Script1();
        break;
      case "6LOKjZa234t":
        Script2();
        break;
      case "5aE71V1jlay":
        Script3();
        break;
      case "5iE3D5qbL2d":
        Script4();
        break;
      case "6KAVCoqEAkx":
        Script5();
        break;
      case "6Lzj2H0Dd20":
        Script6();
        break;
      case "6OJN8NuvT5k":
        Script7();
        break;
      case "6pbONIaHZDL":
        Script8();
        break;
      case "5ikP55cAOLG":
        Script9();
        break;
      case "5jQrrP8ZqKn":
        Script10();
        break;
      case "65nSeEtqvgX":
        Script11();
        break;
      case "6SrbWJqQUGc":
        Script12();
        break;
      case "6YHWtUZuJs0":
        Script13();
        break;
      case "6EtTzAbTnu7":
        Script14();
        break;
      case "5jlfAlvct41":
        Script15();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  player.once(() => {
const target = object('5mTHHZ7lhZB');
const duration = 650;
const easing = 'linear';
const id = '5gN5q0hVRtF';
const shrinkAmount = 0.3;
const delay = 250;
addToTimeline(
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script2 = function()
{
  player.once(() => {
const target = object('5ZR7sa85t3d');
const duration = 650;
const easing = 'linear';
const id = '6DWkq1AERhF';
const shrinkAmount = 0.3;
const delay = 150;
addToTimeline(
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script3 = function()
{
  player.once(() => {
const target = object('6KxrZRbzMCU');
const duration = 1000;
const easing = 'linear';
const id = '6CwK6IU6L4X';
const growAmount = 0.3;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script4 = function()
{
  player.once(() => {
const target = object('6UkFDz6eWqt');
const duration = 650;
const easing = 'linear';
const id = '6NqnPar5bIz';
const shrinkAmount = 0.3;
const delay = 150;
addToTimeline(
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script5 = function()
{
  player.once(() => {
const target = object('65icn3GkRwr');
const duration = 1000;
const easing = 'linear';
const id = '6QT81Q3RFoo';
const growAmount = 0.3;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script6 = function()
{
  player.once(() => {
const target = object('6hidtGiz6bl');
const duration = 650;
const easing = 'linear';
const id = '65RPYLBtCty';
const shrinkAmount = 0.3;
const delay = 250;
addToTimeline(
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

};
