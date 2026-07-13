let numberOfFilms;


const personalMovieDB = {
    count: 0,
    movies: {},
    actors: {},
    genres: [],
    privat: false, 
    start: function() {
        personalMovieDB.count = +prompt('Сколько фильмов вы уже посмотрели?', '');

        while (personalMovieDB.count == '' || personalMovieDB.count == null || isNaN(personalMovieDB.count)) {
            personalMovieDB.count = +prompt('Сколько фильмов вы уже посмотрели?', '');
        }
    },
    rememberMyFilms: function() {
        for (let i = 0; i < 2; i++) {
            const film = prompt('Один из последних просмотренных фильмов?','').trim(),
                score = prompt('На сколько оцените его?','');

            if (film != null && score != null && film != '' && score != '' && film.length < 50) {
                personalMovieDB.movies[film] = score;
                console.log('done');
            } else {
                console.log('error');
                i--;
            }
        }
    },
    detectPersonalLevel: function() {
        if (personalMovieDB.count < 10) {
            console.log("Просмотрено довольно мало фильмов");
        } else if (personalMovieDB.count >= 10 && personalMovieDB.count <= 30) {
            console.log("Вы классический зритель");
        } else if (personalMovieDB.count >= 30) {
            console.log("Вы киноман");
        } else {
            console.log("Произошла ошибка");
        }
    },
    showMyDB: function(hidden) {
        if(!hidden) {
            console.log(personalMovieDB);
        }
    },
    toggleVisibleMyDB: function() {
        personalMovieDB.privat = !personalMovieDB.privat
        return personalMovieDB.privat
    },
    writeYourGenres: function() {
        // for (let i = 0; i <= 2; i++) {
            // let genre = prompt(`Ваш любимый жанр под номером ${i+1}`,'')
            // if(genre == '' || genre == null){
            //     console.log('Вы ввели некоректные данные')
            //      i--;
            // } 
            // else {
            //     personalMovieDB.genres[i] = genre;
            // }
        // }
            let genres = prompt(`Введите ваши любимые жанры через запятую`,'').toLowerCase();


            if(genres == '' || genres == null){
                console.log('Вы ввели некоректные данные')
                 i--;
            } 
            else {
                personalMovieDB.genres = genres.split(', ').sort();
                personalMovieDB.genres.sort();
            }
        
        personalMovieDB.genres.forEach((item, i) => {
            console.log(`Любимый жанр #${i+1} - это ${item}`);
        })
    } 
}

personalMovieDB.start();

personalMovieDB.rememberMyFilms();

personalMovieDB.detectPersonalLevel();
personalMovieDB.showMyDB(personalMovieDB.privat);

personalMovieDB.toggleVisibleMyDB(personalMovieDB.privat)


personalMovieDB.showMyDB(personalMovieDB.privat);

personalMovieDB.writeYourGenres();

