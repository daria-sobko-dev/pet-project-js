


let numberOfFilms = '';


while (numberOfFilms === '' || numberOfFilms === null || numberOfFilms.length > 50) {
    numberOfFilms = prompt('Сколько фильмов вы уже посмотрели?', '');
}





const personalMovieDB = {
    count: +numberOfFilms,
    movies: {},
    actors: {},
    genres: [],
    privat: false
}


// let film, score;

// for( let i = 0; i < 2; i++) {

//     film = '', score = '';
    
//     // film = prompt('Один из последних просмотренных фильмов?', '')
//     while (film === '' || film === null || film.length > 50) {
//         film = prompt('Один из последних просмотренных фильмов?', '');
//     }
//     // score = prompt('На сколько оцените его?', '')

    
//     while (score === '' || score === null || score.length > 50) {
//         score = prompt('На сколько оцените его?', '');
//     }

//     personalMovieDB.movies[film] = score;


// }

// for (let i = 0; i < 2; i++) {
//     const film = prompt('Один из последних просмотренных фильмов?',''),
//           score = prompt('На сколько оцените его?','');

//     if (film != null && score != null && film != '' && score != '' && film.length < 50) {
//         personalMovieDB.movies[film] = score;
//         console.log('done');
//     } else {
//         console.log('error');
//         i--;
//     }
// }

let i = 0;

// while(i < 2){
//     const film = prompt('Один из последних просмотренных фильмов?',''),
//           score = prompt('На сколько оцените его?','');

//     if (film != null && score != null && film != '' && score != '' && film.length < 50) {
//         personalMovieDB.movies[film] = score;
//         console.log('done');
//     } else {
//         console.log('error');
//         i--;
//     }
//     i++;
// }


do {
    const film = prompt('Один из последних просмотренных фильмов?',''),
          score = prompt('На сколько оцените его?','');

    if (film != null && score != null && film != '' && score != '' && film.length < 50) {
        personalMovieDB.movies[film] = score;
        console.log('done');
    } else {
        console.log('error', { film, score, len: film?.length });
        i--;
    }
    i++;
} 
while(i < 2);




// const film1 = 
//     film2 = prompt('Один из последних просмотренных фильмов?', ''),
//     score1 = prompt('На сколько оцените его?', ''),
//     score2 = prompt('На сколько оцените его?', '');


// personalMovieDB.movies[film1] = score1;
// personalMovieDB.movies[film2] = score2;


if (personalMovieDB.count < 10) {
    console.log("Просмотрено довольно мало фильмов");
} else if (personalMovieDB.count >= 10 && personalMovieDB.count <= 30) {
    console.log("Вы классический зритель");
} else if (personalMovieDB.count >= 30) {
    console.log("Вы киноман");
} else {
    console.log("Произошла ошибка");
}

console.log(personalMovieDB);


// personalMovieDB.movies = {
//     film1: score1,
//     film2: score2,
// };



// personalMovieDB['movies'][film1] = score1;
// personalMovieDB['movies'][film2] = score2;

// personalMovieDB.movies.film1 = score1;
// personalMovieDB.movies.film2 = score2;




