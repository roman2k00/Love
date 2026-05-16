document.getElementById('loveButton').addEventListener('click', function() {
    const container = document.getElementById('heartContainer');
    const buttonRect = this.getBoundingClientRect();
    const centerX = buttonRect.left + buttonRect.width / 2;
    const centerY = buttonRect.top + buttonRect.height / 2;

    // Создаём 20 надписей
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const loveText = document.createElement('div');
            loveText.className = 'love-text';
            loveText.textContent = 'I love you';

            // Случайное смещение по X
            const xOffset = (Math.random() - 0.5) * 100;

            // Устанавливаем кастомное свойство для смещения
            loveText.style.setProperty('--x-offset', xOffset + 'px');

            // Позиционируем в центре кнопки
            loveText.style.left = centerX + 'px';
            loveText.style.top = centerY + 'px';

            container.appendChild(loveText);

            // Удаляем элемент после анимации
            setTimeout(() => {
                loveText.remove();
            }, 3000);
        }, i * 50); // Задержка между появлениями
    }
});
