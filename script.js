
function parte(){

var html = "";
html += "<img src='cafe.gif'></img>";
html += "<p> você chegou lá, é de repente chega uma tropa de militares. Você precisa fugir... </p>";
html += '<div class="linha">'
html += '<button onclick="parte1()" style="width: 50%;">abrir fogo!</button>';
html += '<button onclick="parte2()" style="width: 50%; ">fugir!</button>';
html += '</div>'


$( "body" ).append( html );
}
function parte1(){

var html = ""
html += "<img src='soldado.gif'></img>";
html += "<p>você morreu</p>";
html += '<div class="linha">'
html += '</div>'

$( "body" ).append( html );}


function parte2(){

var html = "";
html +=  "<img src='base.gif'></img>";
html += "<p>vc consegue fugir, e vai para a bar.</p>";
html += '<div class="linha">'
html += '<button onclick="parte3()" style="width: 100%; ">bar!</button>';
html += '</div>'

$( "body" ).append( html );
}

function parte3(){

var html = "";
html +=  "<img src='bar.gif'></img>";
html += "<p>você chega la e encontra um grupo de hackers</p>";
html += '<div class="linha">'
html += '<button onclick="parte4()" style="width: 50%; ">hackear eles!</button>';
html += '<button onclick="parte5()" style="width: 50%; ">fazer amizade com eles!</button>';
html += '</div>'

$( "body" ).append( html );

}

function parte4(){

var html = "";
html +=  "<img src='hacker.gif'></img>";
html += "<p>você consegue hackear eles com muita dificuldade, não tente isso novamente...</p>";
html += '<div class="linha">'
html += '<button onclick="parte6()" style="width: 100%;">vá para a sua base</button>';
html += '</div>'

$( "body" ).append( html );
}

function parte5(){

var html = "";
html += "<img src='grupo.gif'></img>";
html += "<p>vocês pensam em formar um grupo de hackers chamado deadsec</p>";
html += '<div class="linha">'
html += '<button onclick="parte7()" style="width: 50%;">sim!</button>';
html += '<button onclick="parte8()" style="width: 50%; ">não!</button>';
html += '</div>'


$( "body" ).append( html );
}

function parte6(){

var html = "";
html += "<img src='rua.gif'></img>";
html += "<p>você está andando na rua</p>";
html += '<div class="linha">'
html += '<button onclick="parte()" style="width: 50%;">!</button>';
html += '<button onclick="parte()" style="width: 50%; ">!</button>';
html += '</div>'


$( "body" ).append( html );
}

function parte7(){

var html = "";
html += "<img src=''></img>";
html += "<p></p>";
html += '<div class="linha">'
html += '<button onclick="parte()" style="width: 50%;">!</button>';
html += '<button onclick="parte()" style="width: 50%; ">!</button>';
html += '</div>'


$( "body" ).append( html );
}
function parte8(){

var html = "";
html += "<img src=''></img>";
html += "<p></p>";
html += '<div class="linha">'
html += '<button onclick="parte()" style="width: 50%;">!</button>';
html += '<button onclick="parte()" style="width: 50%; ">!</button>';
html += '</div>'


$( "body" ).append( html );
}