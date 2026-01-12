// var Calcur =document.getElementById('Calculetar');
var input =document.getElementById('inp');

function cal(e) {
   console.log(e)

 var val = input.value +=e;
}

function eqaul() {
          input.value = eval(input.value);
}

function cl() {
   console.log('fun')
   input.value = "";

}