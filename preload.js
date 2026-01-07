// Массив изображений для предзагрузки
const preloadImages = [
    '/3.jpg',
    '/2.jpg',
    '/4.jpg',
    '/1.jpg'
];

// Функция предзагрузки
function preloadImagesArray(array) {
    const promises = array.map(src => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.src = src;
            img.onload = resolve;
            img.onerror = reject;

            // Можно добавить в кэш
            if (!img.complete) {
                img.decode().then(resolve).catch(reject);
            } else {
                resolve();
            }
        });
    });

    return Promise.all(promises);
}

// Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', function () {
    // Показываем контент только после загрузки изображений
    const content = document.querySelector('.container');
    content.style.opacity = '0';

    preloadImagesArray(preloadImages)
        .then(() => {
            console.log('Все изображения загружены');
            content.style.transition = 'opacity 0.3s';
            content.style.opacity = '1';

            // Включаем анимации после загрузки
            document.body.classList.add('images-loaded');
        })
        .catch(err => {
            console.warn('Некоторые изображения не загрузились:', err);
            content.style.opacity = '1';
            document.body.classList.add('images-loaded');
        });
});