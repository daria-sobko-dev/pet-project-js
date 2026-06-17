
const numberOfFilms = +prompt('Сколько фильмов вы уже посмотрели?', '');


const personalMovieDB = {
    count: numberOfFilms,
    movies: {},
    actors: {},
    genres: [],
    privat: false
}


const film1 = prompt('Один из последних просмотренных фильмов?', ''),
    film2 = prompt('Один из последних просмотренных фильмов?', ''),
    score1 = prompt('На сколько оцените его?', ''),
    score2 = prompt('На сколько оцените его?', '');




// personalMovieDB.movies = {
//     film1: score1,
//     film2: score2,
// };

personalMovieDB.movies[film1] = score1;
personalMovieDB.movies[film2] = score2;

// personalMovieDB['movies'][film1] = score1;
// personalMovieDB['movies'][film2] = score2;

// personalMovieDB.movies.film1 = score1;
// personalMovieDB.movies.film2 = score2;


console.log(personalMovieDB);


