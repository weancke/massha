function getData() {
    let stored = sessionStorage.getItem('koroData');
    if (stored) return JSON.parse(stored);

    return {
        users: [
            { login: 'Admin', password: 'KorokNET', fio: 'Администратор' },
            { login: 'user123', password: '123456', fio: 'Иванов И.И.' }
        ],
        apps: [
            { id: 1, user: 'user123', course: 'Разработка веб-сайта', date: '2026-08-01', pay: 'Наличные', status: 'Новая', review: '' },
            { id: 2, user: 'user123', course: 'Сайты для новичков', date: '2026-09-10', pay: 'Онлайн оплата', status: 'Идет обучение', review: '' },
            { id: 3, user: 'user123', course: 'блаблабла', date: '2026-07-15', pay: 'Наличные', status: 'Обучение завершено', review: 'Отличный курс!' }
        ]
    };
}

let db = getData();

function saveDB() {
    sessionStorage.setItem('koroData', JSON.stringify(db));
}

let user = sessionStorage.getItem('koroUser') ? JSON.parse(sessionStorage.getItem('koroUser')) : null;

// Обновление навигации
function updateNav() {
    const nav = document.querySelector('.nav-right');
    if (!nav) return;
    
    if (user) {
        let createLink = user.login === 'Admin' ? '' : '<a href="create.html">Подать заявку</a>';
        
        nav.innerHTML = `
            <span>${user.fio}</span> 
            <a href="applications.html">Заявки</a> 
            ${createLink}
            ${user.login === 'Admin' ? '<a href="admin.html">Админ</a>' : ''} 
            <a href="#" class="logout-btn" onclick="logout()">Выход</a>
        `;
    } else {
        nav.innerHTML = `<a href="login.html">Вход</a>`;
    }
}

function logout() {
    sessionStorage.removeItem('koroUser');
    location.href = 'index.html';
}

function maskPhone(input) {
    let v = input.value.replace(/\D/g, '');
    if (v.length > 0) v = '8' + v.substring(1);
    if (v.length > 1) v = v.substring(0,1) + '(' + v.substring(1,4);
    if (v.length >= 4) v += ')' + v.substring(4,7);
    if (v.length >= 7) v += '-' + v.substring(7,9);
    if (v.length >= 9) v += '-' + v.substring(9,11);
    input.value = v;
}


let slidePos = 0;
if (document.querySelector('.slider-line')) {
    const line = document.querySelector('.slider-line');
    const slides = line.querySelectorAll('.slide-item');
    
    document.querySelector('.next').onclick = () => {
        slidePos = (slidePos + 1) % slides.length;
        line.style.transform = `translateX(-${slidePos * 100}%)`;
    };
    
    document.querySelector('.prev').onclick = () => {
        slidePos = (slidePos - 1 + slides.length) % slides.length;
        line.style.transform = `translateX(-${slidePos * 100}%)`;
    };
    
    setInterval(() => {
        slidePos = (slidePos + 1) % slides.length;
        line.style.transform = `translateX(-${slidePos * 100}%)`;
    }, 3000);
}