const museumsNews = [
    {
        id: 1,
        title: "Лувр відкрив нову виставку шедеврів епохи Відродження",
        date: "02.12.2026",
        museum: "Лувр (Париж, Франція)",
        image: "https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg?auto=compress&cs=tinysrgb&w=800",
        shortDesc: "У паризькому Луврі презентували відреставровані полотна італійських майстрів XV–XVI століть.",
        fullText: "Національний музей Лувр у Парижі відкрив масштабну експозицію, присвячену мистецтву Італійського Відродження. Відвідувачі можуть побачити понад 60 картин та скульптур, які пройшли багаторічну реставрацію із застосуванням сучасних лазерних технологій."
    },
    {
        id: 2,
        title: "Британський музей оцифрував понад мільйон артефактів",
        date: "29.11.2026",
        museum: "Британський музей (Лондон, Велика Британія)",
        image: "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800",
        shortDesc: "Усі охочі тепер можуть безкоштовно переглядати 3D-моделі стародавніх експонатів онлайн.",
        fullText: "Британський музей завершив черговий етап глобальної цифровізації фондів. У відкритому онлайн-каталозі з'явилися фотографії надвисокої роздільної здатності та 3D-скани артефактів Стародавнього Єгипту, Греції та Месопотамії."
    },
    {
        id: 3,
        title: "Музей Метрополітен оновив крило сучасного мистецтва",
        date: "25.11.2026",
        museum: "Музей мистецтва Метрополітен (Нью-Йорк, США)",
        image: "https://images.pexels.com/photos/20967/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
        shortDesc: "Новий архітектурний простір поєднує класичні зали та інтерактивні мультимедійні інсталяції.",
        fullText: "У Нью-Йорку після реконструкції відкрилося крило сучасного мистецтва музею Метрополітен. Проєкт передбачає екологічне освітлення та розширені галереї для великогабаритних скульптур."
    },
    {
        id: 4,
        title: "Музеї Ватикану запровадили нічні екскурсії Сікстинською капелою",
        date: "21.11.2026",
        museum: "Музеї Ватикану (Ватикан)",
        image: "https://images.pexels.com/photos/2225442/pexels-photo-2225442.jpeg?auto=compress&cs=tinysrgb&w=800",
        shortDesc: "Вечірні візити дозволяють оглянути фрески Мікеланджело в камерній атмосфері без черг.",
        fullText: "Адміністрація Музеїв Ватикану оголосила про запуск спеціальної вечірньої програми. Екскурсії супроводжуються лекціями мистецтвознавців про історію створення розписів Сікстинської капели."
    },
    {
        id: 5,
        title: "Національний музей Прадо представив невідомий ескіз Веласкеса",
        date: "18.11.2026",
        museum: "Музей Прадо (Мадрид, Іспанія)",
        image: "https://images.pexels.com/photos/3757144/pexels-photo-3757144.jpeg?auto=compress&cs=tinysrgb&w=800",
        shortDesc: "Рентгенографія підтвердила авторство видатного іспанського художника XVII століття.",
        fullText: "Фахівці дослідницького центру музею Прадо в Мадриді підтвердили автентичність підготовчого малюнка Дієго Веласкеса. Експонат виставлено у центральній залі іспанського живопису."
    },
    {
        id: 6,
        title: "Галерея Уффіці збільшила кількість відвідувачів на 20%",
        date: "14.11.2026",
        museum: "Галерея Уффіці (Флоренція, Італія)",
        image: "https://images.pexels.com/photos/2422461/pexels-photo-2422461.jpeg?auto=compress&cs=tinysrgb&w=800",
        shortDesc: "Електронна система бронювання квитків допомогла оптимізувати потік туристів у Флоренції.",
        fullText: "Галерея Уффіці підбила підсумки туристичного сезону. Завдяки впровадженню динамічного ціноутворення на ранкові години музей зміг прийняти рекордну кількість гостей без перевантаження залів."
    },
    {
        id: 7,
        title: "Рейксмузеум запустив освітню платформу для студентів",
        date: "10.11.2026",
        museum: "Рейксмузеум (Амстердам, Нідерланди)",
        image: "https://images.pexels.com/photos/208733/pexels-photo-208733.jpeg?auto=compress&cs=tinysrgb&w=800",
        shortDesc: "Нідерландський національний музей пропонує безкоштовні курси з історії Золотої доби живопису.",
        fullText: "Головний музей Амстердама відкрив доступ до архівних досліджень творчості Рембрандта та Вермеєра для студентів гуманітарних та мистецьких спеціальностей усього світу."
    },
    {
        id: 8,
        title: "Музей Орсе присвятив ретроспективу імпресіоністам",
        date: "05.11.2026",
        museum: "Музей Орсе (Париж, Франція)",
        image: "https://images.pexels.com/photos/161853/eiffel-tower-paris-france-tower-161853.jpeg?auto=compress&cs=tinysrgb&w=800",
        shortDesc: "У будівлі колишнього вокзалу зібрано понад 100 робіт Клода Моне, Огюста Ренуара та Едгара Дега.",
        fullText: "Музей Орсе святкує річницю першої виставки імпресіоністів спеціальною експозицією, що демонструє еволюцію техніки роботи зі світлом та кольором."
    },
    {
        id: 9,
        title: "Токійський національний музей відкрив залу стародавньої кераміки",
        date: "01.11.2026",
        museum: "Токійський національний музей (Токіо, Японія)",
        image: "https://images.pexels.com/photos/402028/pexels-photo-402028.jpeg?auto=compress&cs=tinysrgb&w=800",
        shortDesc: "Експозиція охоплює понад п'ять тисяч років історії японського декоративно-прикладного мистецтва.",
        fullText: "Найстаріший музей Японії оновив експозицію традиційних ремесел, додавши інтерактивні екрани з демонстрацією технології випалу порцеляни."
    },
    {
        id: 10,
        title: "Музей Акрополя представив віртуальну реконструкцію Парфенону",
        date: "27.10.2026",
        museum: "Музей Акрополя (Афіни, Греція)",
        image: "https://images.pexels.com/photos/164336/pexels-photo-164336.jpeg?auto=compress&cs=tinysrgb&w=800",
        shortDesc: "Технології доповненої реальності дозволяють побачити первісні кольори античних скульптур.",
        fullText: "Відвідувачі Музею Акрополя в Афінах можуть скористатися планшетами з AR-додатком, щоб побачити, як виглядав храм Парфенон у V столітті до нашої ери."
    }
];

$(document).ready(function () {
    // 1. Мобільне меню (jQuery)
    $('.menu-btn').click(function () {
        $('.nav-custom').addClass('active');
    });

    $('.close-btn').click(function () {
        $('.nav-custom').removeClass('active');
    });

    const buttons = document.querySelectorAll("[data-carousel-button]");
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const offset = button.dataset.carouselButton === "next" ? 1 : -1;
            const slides = button.closest("[data-carousel]").querySelector("[data-slides]");
            const activeSlide = slides.querySelector("[data-active]");
            let newIndex = [...slides.children].indexOf(activeSlide) + offset;

            if (newIndex < 0) newIndex = slides.children.length - 1;
            if (newIndex >= slides.children.length) newIndex = 0;

            slides.children[newIndex].dataset.active = true;
            delete activeSlide.dataset.active;
        });
    });

    if ($('[data-slides]').length) {
        setInterval(() => {
            $('[data-carousel-button="next"]').click();
        }, 5000);
    }

    function renderNews(containerId) {
        const container = $(containerId);
        if (!container.length) return;

        container.empty();
        museumsNews.forEach(news => {
            const cardHtml = `
                <div class="col-md-6 col-lg-4 mb-4">
                    <div class="card news-card">
                        <img src="${news.image}" class="card-img-top" alt="${news.title}" onerror="this.src='https://images.pexels.com/photos/20967/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800'">
                        <div class="card-body d-flex flex-column">
                            <small class="text-muted mb-1">${news.date} | ${news.museum}</small>
                            <h5 class="card-title">${news.title}</h5>
                            <p class="card-text flex-grow-1">${news.shortDesc}</p>
                            <button class="btn btn-outline-dark btn-sm mt-2 read-more-btn" data-id="${news.id}">
                                Детальніше
                            </button>
                        </div>
                    </div>
                </div>
            `;
            container.append(cardHtml);
        });
    }

    renderNews('#home-news-container');
    renderNews('#all-news-container');

    $(document).on('click', '.read-more-btn', function () {
        const newsId = $(this).data('id');
        const newsItem = museumsNews.find(item => item.id === newsId);
        if (newsItem) {
            $('#modalNewsTitle').text(newsItem.title);
            $('#modalNewsMeta').text(`${newsItem.date} • ${newsItem.museum}`);
            $('#modalNewsImg').attr('src', newsItem.image);
            $('#modalNewsBody').text(newsItem.fullText);
            const newsModal = new bootstrap.Modal(document.getElementById('newsModal'));
            newsModal.show();
        }
    });
});