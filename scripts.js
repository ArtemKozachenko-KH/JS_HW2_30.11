let movies = [
    {
        title: "Гарри Поттер и философский камень",
        year: 2001,
        genre: "Фэнтези",
        rating: 7.6,
        poster: "https://image.tmdb.org/t/p/w500/utyFzcOaztTJoOvJWGrp4t0Tkrc.jpg",
        description: "Мальчик узнаёт, что он волшебник, и поступает в школу магии Хогвартс.",
        actors: [
            "Дэниел Рэдклифф",
            "Эмма Уотсон",
            "Руперт Гринт"
        ],
        watched: true
    },
    {
        title: "Аватар",
        year: 2009,
        genre: "Фантастика",
        rating: 7.8,
        poster: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
        description: "Бывший морпех оказывается на планете Пандора и знакомится с народом на'ви.",
        actors: [
            "Сэм Уортингтон",
            "Зои Салдана",
            "Сигурни Уивер"
        ],
        watched: true
    },
    {
        title: "Дюна",
        year: 2021,
        genre: "Фантастика",
        rating: 8.3,
        poster: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
        description: "Пол Атрейдес оказывается в центре борьбы за контроль над пустынной планетой Арракис.",
        actors: [
            "Тимоти Шаламе",
            "Ребекка Фергюсон",
            "Зендея"
        ],
        watched: false
    },
    {
        title: "Король Лев",
        year: 2019,
        genre: "Приключения",
        rating: 6.8,
        poster: "https://image.tmdb.org/t/p/w500/iTylvcrrjPe72qjrgF7tSgC7NzY.jpg",
        description: "Молодой лев Симба должен преодолеть испытания и вернуть себе законный трон.",
        actors: [
            "Дональд Гловер",
            "Бейонсе",
            "Сет Роген"
        ],
        watched: true
    },
    {
        title: "Энканто",
        year: 2021,
        genre: "Мультфильм",
        rating: 7.2,
        poster: "https://image.tmdb.org/t/p/w500/kC6nId37HoIdUUfx0jQ5vbqYYvB.jpg",
        description: "Девочка из волшебной семьи пытается спасти магию, которая объединяет её родных.",
        actors: [
            "Стефани Беатрис",
            "Джон Легуизамо",
            "Дайан Герреро"
        ],
        watched: false
    },
    {
        title: "Доктор Стрэндж: В мультивселенной безумия",
        year: 2022,
        genre: "Фэнтези",
        rating: 7.0,
        poster: "https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
        description: "Доктор Стрэндж путешествует между вселенными и сталкивается с опасной магией.",
        actors: [
            "Бенедикт Камбербэтч",
            "Элизабет Олсен",
            "Сочил Гомес"
        ],
        watched: true
    },
    {
        title: "Всё везде и сразу",
        year: 2022,
        genre: "Фантастика",
        rating: 8.1,
        poster: "https://image.tmdb.org/t/p/w500/u68AjlvlutfEIcpmbYpKcdi09ut.jpg",
        description: "Обычная женщина открывает существование параллельных вселенных и пытается спасти мир.",
        actors: [
            "Мишель Йео",
            "Стефани Сюй",
            "Ке Хюи Куан"
        ],
        watched: false
    },
    {
        title: "Расплата",
        year: 2016,
        genre: "Боевик",
        rating: 7.3,
        poster: "https://image.tmdb.org/t/p/w500/3GWVi4dlYMsJGaIprgQAKkcs4di.jpg",
        description: "Гениальный бухгалтер работает с опасными преступными организациями и оказывается под наблюдением властей.",
        actors: [
            "Бен Аффлек",
            "Анна Кендрик",
            "Дж. К. Симмонс"
        ],
        watched: true
    },
    {
        title: "Как украсть миллион",
        year: 1966,
        genre: "Комедия",
        rating: 7.6,
        poster: "https://image.tmdb.org/t/p/w500/f9n4GDXFv5wfAoUw5rcSSKlJRIx.jpg",
        description: "Дочь художника-фальсификатора решает украсть подделку из музея, чтобы спасти отца.",
        actors: [
            "Одри Хепбёрн",
            "Питер О'Тул",
            "Илай Уоллак"
        ],
        watched: false
    },
    {
        title: "Не время умирать",
        year: 2021,
        genre: "Боевик",
        rating: 7.6,
        poster: "https://image.tmdb.org/t/p/w500/iUgygt3fscRoKWCV1d0C7FbM9TP.jpg",
        description: "Джеймс Бонд возвращается из отставки, чтобы остановить злодея с опасной технологией.",
        actors: [
            "Дэниел Крейг",
            "Леа Сейду",
            "Рами Малек"
        ],
        watched: false
    }
];



let template = document.querySelector("#template").innerHTML;
let output = document.querySelector("#output");
let stats = document.querySelector("#stats");
let buttonAll = document.querySelector("#Allbutton");
let buttonTrue = document.querySelector("#Truebutton");
let buttonFalse = document.querySelector("#Falsebutton");

let info = getStats();
stats.innerHTML = Mustache.render(stats.innerHTML, info);

buttonAll.addEventListener("click", () => showMovies(0));
buttonTrue.addEventListener("click", () => showMovies(1));
buttonFalse.addEventListener("click", () => showMovies(-1));
showMovies(0);

function showMovies(check) {
    output.innerHTML = "";
    movies.forEach(movie => {
        if (check==1 && movie.watched==false){return;}
        if (check==-1 && movie.watched==true){return;}

            let renderedHtml = Mustache.render(template, movie);
            output.insertAdjacentHTML("beforeend", renderedHtml);


            let watchClass = output.lastElementChild.querySelector(".watched");
            if (movie.watched == true) {
                watchClass.style.backgroundColor = "green";
                watchClass.innerHTML = "&#128065; Просмотрен"
            }
            else {
                watchClass.style.backgroundColor = "gray";
                watchClass.innerHTML = "&#128065; Не Просмотрен"
            }
        });
};

function getStats() {
    let moviesCount = movies.length;
    let watchedCount = 0;
    let averageRate = 0;
    movies.forEach(movie => {
        if (movie.watched == true) {
            watchedCount++;
        }
        averageRate += movie.rating;
    })
    averageRate = (averageRate / moviesCount).toFixed(1);
    return {
        moviesCount: moviesCount,
        watchedCount: watchedCount,
        averageRate: averageRate
    };
}


funct