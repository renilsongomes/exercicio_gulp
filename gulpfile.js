const { watch } = require('chokidar');
const gulp = require('gulp');
const sass = require ('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');//importa o source-maps
const uglify = require('gulp-uglify');
const obfuscate = require('gulp-obfuscate');
const imagemin = require('gulp-imagemin')
//comprssão de imagens
function comprimeImagens(){
    return gulp.src('./source/images/*')
    .pipe(imagemin())
    .pipe(gulp.dest('./build/images/'))
}
//compressão do javascript
function comprimeJavaScript(){
    return  gulp.src('./source/scripts/*.js')
    .pipe(uglify())
    .pipe(obfuscate())
    .pipe(gulp.dest('./build/scripts'))
}
//compilação de sass
function compilaSass(){
    return gulp.src('./source/styles/main.scss')
    .pipe(sourcemaps.init())
        .pipe(sass({
            outputStyles: 'compressed'
        }))
        .pipe(sourcemaps.write('./maps'))//assim será criado o arquivo de mapeamento
        .pipe(gulp.dest('./build/styles'));
}



exports.default= function(){
    gulp.watch('./source/styles/*.scss',{ignoreInitial:false },gulp.series(compilaSass));
    gulp.watch('./source/scripts/*.js',{ignoreInitial:false },gulp.series(comprimeJavaScript));
    gulp.watch('./source/images/*',{ignoreInitial:false },gulp.series(comprimeImagens));
}
