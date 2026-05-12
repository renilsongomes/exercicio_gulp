´´´´javascript
<!--//O gulp é uma ferramenta de automação derpocessos, //com ele podemos automatizar tarefas como a compilação //do sass e do lesp e compressão de //imagens e de arquivos como o javascript então vamos lá começar a complilação da ferramenta:
site:gulpjs.com
depois de ter aberto o site vamos instalar o gulp, no terminal de seu computador com o comando:
npm install --global gulp-cli
depois disso digite "gulp vesion": se aparecar cli ou algo relacionado a instalação deu certo;
logo em seguida vamos para a pasta de nosso projeta para fazer a isntalação dentro; primeiro iniciaomos o git init, damos enter para as perguntas, fazemos a instalação dela pelo comando:
npm install --save-dev gulp
depois disso abriremos o vscode e dentro da nossa .json iremos nos scripts e acrecentaremos ' "gulp":"gulp", ' e logo em seguida abriremos o terminal dentro da nossa pasta e executaremos o comando: npm run gulp
quando executarmos este comando anterior o gulp irá aparecer que não encontrou arquivo chamado gulfile, no entanto precisamos cria-lo e para isso criremos ele no formato .js ouseja gulpfile.js, por mais que ele seja um arquivo .js, ele não é um arquivo qualquer e por isso o vscode coloca um icone especial nele diferente dos outros  nele;

 sa segunda aula conhecemos o ues modules que é uma forma da gente modularizar o javaScript é uma tecnologia que assim conseguimos escrever varios arquivos e importando um arquivo no outro, por isso criaremos um arquivo chamado sum.js
 dentro desse arquivo criaremos essa estrutura:
 function somar(a,b){
    return a + b;
}
console.log(somar(10,10));
 e logo em seguido abrimos o terminal e executaremos 
 node .\sum.js 
 pois essa é a forma de execultar um arquivo pelo node
 logo em seguida criaremos a aritmetica.js que tem as formas de calculo basicas, com adição, soma, subtração,multiplicação, divisão;
 para importar os arquivos .js de um para o outro usamos o ps-modules;
 para isso no arquivo de soma, o abriremos e digitaremos no lugar do console.log:
 module.exports = nossa função (somar);
 isso que criamos anteriormente é para o aruivo que srá importado; 
 já no importador:
 criamos a seguinte variavel:
 const somar = require('.\sum')
 reqired significa que estamos requisitando um arquivo
 console.log('somar:',somar(10, 20));
 no terminsl digitmos:
 node .\artimetica.js
 este conceito que nos oi apresentado anteriormente ele é importante pois basicamente é assim que o gulp funciona, então cada tarefa que escrevemos é uma função, então se quisermos utilizar ess a função por linha de commando temos que exporta-lo;
 iniciamos no gulp criando uma função e para isso escrevemos no gulpfile.js:
 function funcaoPadrao(){
 console.log("execultando via gulp");
 
 }
 agora iremos exportar a função e fazemos isso através dos seguintes comandos logo abaixo do comando que digitamos anteriormente:
 exports.default = funcaopadrao
 abriremos o terminalnovamente na pasta do projeto e digitaremos:
 npm run gulp
 quando digitarmos este comando aparecerá provamente o comando que criamos no gulpfile.js
e as mensagens logo abaixo significa que as tarefas não foram completadas e para corrigir isso podemos criar um callback e para isso vamos corrigir o nosso gulpfile.js, escrevendo ele assim:
function funcaoPadrao(callback){
console.log("execultando via gulp");
callback();

}
exports.default = funcaoPadrao;
logo, quando execultarmos esse novo comando ele irá mostrar o nosso console.log no entanto corrigido;
Outro ponto interessante callback é que podemos criar algumas funções que são nomeadas
por isso criamos no gulpfile a função dizOi(callback){
console.log("olá gulp");
callback();
e no seu exportador escrevemos:
exports.dizOi = dizOi;
esse dizOi nada mais é do que simplismente o nome da tarefa;
Um detalhe importante é que as funções deve ser escritas acima juntas uma abaixo da outra e os exportadores juntos abaixo das funções;
Quando criarmos essa tarefa iremos execulta-lá no terminal dentro da pasta do nosso projeto, através do seguinte comando:
npm run gulp dizOi
quando a tarefa é a default, a tarefa padrão, não precisamos dizer o nome dela depois da tarefa, basta execultar o:
npm run gulp
Outro ponto importante é que  as tarefas elas podem ser publicas ou privadas, então por exemplo aqui vimos apenas tarefas publicas são aquelas que exportamos e conseguimos chamar via linha de comando;
Já uma tarefa privada ela é basicamente uma função javascript  que será chamada por outra função(tarefa),sendo que essa tarefa pode ser publica , e na tarefa privada não usaremos o exports, protanto ela não será acessivel  por meio de linha de comando, em exemplo a isso criamos a função chamada dizTchau(), vale ressaltar que como essa tarefa será privada ela não irá receber  esse callback do gulp:
function dizTchau(){
console.log("tchau gulp")
}
iremos chamar ela dentro d dizOi e por isso editaremos o dizOi e abaixo do console.log(); o acrecentaremos após o ponto e virgula assim:
dizTchau();

em seguida abriremos o terminal e digitaremos:
npm run gulp  dizOi
em resumo as tarefas publicas são as que ixportamos e as publicas são as que não exportamos mas podemos utiliza-lás dentro de outras tarefas

aula 3-tarefas em serie
as atrefas do gulp são classificas em duas categorias, as que podem ser execultadas em serie e tarefas que são execultadas em paralelo, nesta aula estaremos conhecendo as tarefas que são execultadas de forma sereal;
para iniciarmos primeiramente importamos o gulp dentro do gulpfile na primeira linha do projeto; fazemos isso com:
const gulp =require('gulp'); 
o nome que demos para esse constante pode ser qualquer coisa, geralmente colocamos o nome do nosso pacote;
Em seguida editaremos a exportação de nossa tarefa padrão; deixando ela assim:
exports.default = gulp.series(funcao1, funcao2);<--- ali dentro colocamos as tarefas que queremos execultar;

aula 4-
para a execulção das tarefa sem paralelo ultilizamos ums função do gulp chamada parallel: por isso editamos o export de tarefaPadrao e colocamos nela o parallel; para testar limpamos o terminal e digitamos:
npm run gulp
mesmo depois de digitarmos este comando n nosso terminal não conseguimos ter uma visão muito clara do trabaolho com gulp co a ferramenta  de execulção em paralelo pois é basicamente apenas console.log; que é uma coisa rapida do javascript execultar, do node fazer, para termos uma visão mais ampla criamos  acicionremos uma função que de proposito  fará com que a função padrão demore, para isos deixaremos a função padrão assim:
function funcaoPadrao(callback){
    setTimeout(function(){
        console.log("execultando via gulp");
            callback();
    }, 2000)

}

  para terminar se quisermos mover um texpo precionamos alt+seta para a direção desejada;
  dentro da pasta de nosso projeto digitaremos:
  npm run gulp 
  e assim veremos que a função padrao somente foi execultada depois de 2s, no entanto isso não foi acrescentado no tempo total de execulção, isso porque foram execultdos de forma paralela, se tivessemos o seres no lugar de parallel, todo essse tempo teria sido acrescentado;
 A função em paralelo ela é bem mais rápida, mas nem sempre podemos execultar o paralelismo no gulp, imagina que tenhamos um sass e no final de processar o sass precisamos  pegar esse arquivo e renomea-lo e coocar um .min, dizendo que é um arquivo minificado, a gete  não consegue fazer as duas coisas ao mesmo tempo porque precismos  que antes o sass seja pré processado, então neste caso utilizariamos uma tarefa de forma serial e não paralela;

 aula5- compliação sass pelo gulp
 Nets aula temos como objetivo aprofundar mais no gulp criando uma tarefa que execulte  para nós  a compilação dos arquivos sass, entõ essa tarefa será responsavel; para isso acessaremos os diversos plogins gulp para estilos, compressão de imagens, compressão de arquivos javaScript, então vamos instala-los, esses plugis também são pacotes do npm, pacotes do node então para instalá-los escrevemos em nosso terminal:
 npm install --save-dev gulp-sass
 iremos precisar de outro pacote que é o pacote do sass:
 npm install --save-dev sass

 depois disto estaremos importando estes pacotes, para isso na linha 2 do gulpfile.js escrevemos:
 const sass = require ('gulp-sass')
 esta importação ela é um pouco diferente das outras, sendo que ela é uma importação composta;pois além de importar o gulp-sass, temos que importar o pacote do sass, fazemos isso na mesma variavel qu criamos a deixando assim:
 const sass = require ('gulp-sass')(require('sass'))
 o gulp-sass é responsavel de integrar o sass com o gulp, mas,
 quem faz toda cpmpilação do sass é o  pacote do sass, ele é quem transforma o arquivo sass em um arquivo css, depois disso programaremos nossa tarefa, por isso escreveremos a nossa função:

 essa função não precisa de callback pois ela terá um retorno;
 o src terá uma função que recebe como parametro os arquivos que são o código fonte que iremos trabalhar, nesse caso será  a pasta e os arquivos onde estarão o codigo sass;
 dentro do scr colocamos ma fução para selecionar todos os arquivos que possuem a extensão scss e para seleciona todos os arquivos de uma pasta  de determinada extensão, utilizamos o "*.scss") e logo na frente acrescentaos uma nova função, a pipe() que receneu uma nov função que será a execulção do sass, o pipe tem a função de encadiar as funções que iremos estar utilizando, sem isso não seria possivel char uma função  do src do gulp; depois disso nosso alinha de comando estará pronta e assim vamos execultar o gulp.src para pegar os arquivos fontes e depois com o pipe vamos ajustar a compilação do sass;
 e agora com esses arquivos compilados precisamos envia-los para alguma pasta e por isso acrescentmos a função do gulp que envia os arquivos para determinada pasta, sendo que  nome desta função é gulp.dest('./build/styles') e isso aqui já é  suficiente para estarmos trabalhando  com o sass dentro gulp;este é o codigo:
 function compilaSass(){
    return gulp.src('./source/styles/*.scss')
        .pipe(sass())
        .pipe(gulp.dest('./build/styles'));
}
depois criaremos duas pastas dentro da pasta principal do projeto que são build e source e dentro de cada uma delas criaremos uma pasta chamada styles.
dentro do source/styles teremos um aruivo main.scss que será responsavel por importar um arquivo de variaveis, fazemos isso dentro do main.scss escrevendo:
@use "variaveis";
variaveis é o noem do arquivo, não sendo necessario importa ra extensaõ dele,
este arquivo vamos crialo ao lado deo main que criamos para source;
para exportar essa tarefa do gulp na ultima lnha do gulpfile escrevemos:
exports.sass = compilaSass;

depois abrimos o terminal e digitamos:
npm gulp sass
ele execultará tudo o que criamos e isso n pasta de buil/styles como tinhamos programado irá criar dois arqquivos convertidos para css, como não faz sentido a complilação do arquivo.css de variaveis ele foi excluido;
e depois rodamos o codigo no terminal novamente e ele já não sera criado novamente, pois em gulp file no gulp.src dizemos que queremos apenas o main.css, ficand assim:
    return gulp.src('./source/styles/main.scss')
    reovemos o * pois ele siginica que estamos querendo importar todos 
    O  outputStyles:'compressed' serve para comprimir arquivos
    instalaremos agora um pacote que é responsavel pela identificação de em  qual linha aquele trecho do codigo foi escrito, então no terminal digite:
    npm install --save-dev gulp-sourcemaps
    para importar o arquivo vamos ir até o arquivo gulpfile e nas const acrescentamos :
    const sourcemaps = require('gulp-sourcemaps');

    para que toda operação não precisemos estar escrevendo o npm run gulp sass, 
    podemos estar utilizando os watch do gulp, com eles o gulp irá ficar rodando ali eternamenteem nossa maquina até cancelarmos e toda vez que tiver alguma modificação em um arquivo alguma tarefa será executada novamente
    para isso no gulpfile escrevemos na ultima linha:
    exports.watch = function(){
    gulp.watch('./source/styles/*.scss', gulp.series(compilaSass));
}
./source/styles/*.scss'e gulp.series(compilaSass) é a segunda expressão
no terminal digitamos npm run gul watch 
ele irá iniar e toda vez que darmos ctrl+s devevemos apertar apenas enter  para atualizar o terminal
aula 6
vamos criar agora mais uma tarfa e ela será responsavél por comprimir os arquivos javascript;
para isso utilizaremos de um plugin do gulp chamado gulp uglify pelo comando:
npm install --save-dev gulp-uglify
agora criaremos a proxima tarefa
para importar utilizamos:
const uglify = require('gulp-uglify');

a tarefa é:
function comprimejavascript(){
    return  gulp.scr('./source/scripts/*.js')
    .pipe(uglify)
    .pipe(gulp.dest('./build/scripts'))
}

e para exportar utilizamos:
exports.javascript = comprimejavascript;
Agora para poder organizar tudo isso que criamos devemos criar a pasta scripts tanto no source, quanto no build;
Agora nossa proxima etapa é pegar esse nosso arquivo javaScripts e tornalo elegivel e isso é mais uma questão de segurança e isso vai dificultar a leitura por outro programador, o nome do plugin que tem essa função é o java-obsfucate;
Para instalar este plugin, utlizizamos o terminal dentro da nossa pasta através do codigo, 
npm install --save-dev gulp-obfuscate
 no nosso gulp file fazemos  importação nas primeiras linhas através de uma constante que criamos, aqui vamos colocar o  proprio nome do pacote:
 const obfuscate = require('gulp-obfuscate');
 no nosso arquivo gulp file na função comprimejavascript;logo abaixo de onde fazemos a mimificação dos arquivos, faremos agora a obfuscação; e o comando para isso é:
 .pipe(obsfucate(este é o nome da constante que importamos))
´´´´