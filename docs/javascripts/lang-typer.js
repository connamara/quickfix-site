function ready(fn) {
  if (document.readyState !== 'loading') {
    fn();
  } else {
    document.addEventListener('DOMContentLoaded', fn);
  }
}
ready(startTypeWriter);

var pos = 0;
var turn = 0;
var data = '';
var speed = 150; //the lower the number the faster the typing and erasing

function startTypeWriter() {
  data = document.getElementById('lang-typer').dataset.prog.split(',');
  setTimeout(typeWriter, speed);
}

function typeWriter() {
  if (pos < data[turn].length) {
    document.getElementById("lang-typer").innerHTML += data[turn].charAt(pos);
    pos++;
    setTimeout(typeWriter, speed - 100);
  } else {
    // setTimeout(erase, speed+100);
    setTimeout(erase, speed + 1000);
  }
}

function erase() {
  if (pos >= 0) {
    var str = data[turn].toString().substring(0, pos);
    document.getElementById("lang-typer").innerHTML = str;
    pos--;
    setTimeout(erase, speed - 100);
  } else {
    turn++;
    if (turn >= data.length)
      turn = 0;
    setTimeout(typeWriter, speed);
  }
}