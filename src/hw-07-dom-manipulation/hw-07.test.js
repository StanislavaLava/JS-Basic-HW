import { initApp } from './hw-07.js';

describe('Тестирование домашнего задания №7', () => {
  let input, button, container;

  beforeEach(() => {
    // Воссоздаём исходный HTML
    document.body.innerHTML = `
            <div id="paragraphs-container">
                <p>Первый параграф</p>
                <p>Второй параграф</p>
                <p>Третий параграф</p>
            </div>
            <input type="text" id="my-input" placeholder="Введите текст...">
            <button id="my-button" style="display: none;">Добавить параграф</button>
        `;

    // Запускаем инициализацию
    initApp();

    // Находим актуальные элементы
    input = document.getElementById('my-input');
    button = document.getElementById('my-button');
    container = document.getElementById('paragraphs-container');
  });

  // ==========================================
  // Начальное состояние
  // ==========================================

  test('Тест 1: При старте ровно 3 параграфа', () => {
    const paragraphs = container.querySelectorAll('p');
    const inputField = document.getElementById('my-input');
    const actionButton = document.getElementById('my-button');

    expect(paragraphs.length).toBe(3);
    expect(inputField).not.toBeNull();
    expect(actionButton).not.toBeNull();
  });

  test('Тест 2: При старте кнопка скрыта', () => {
    expect(button.style.display).toBe('none');
  });

  // ==========================================
  // Логика кнопки
  // ==========================================

  test('Тест 3: Появление кнопки при вводе текста', () => {
    input.value = 'А';
    input.dispatchEvent(new Event('input'));
    expect(button.style.display).toBe('block');
  });

  test('Тест 4: Кнопка скрывается (none), если введенный текст полностью удален', () => {
    input.value = 'Привет';
    input.dispatchEvent(new Event('input'));
    expect(button.style.display).toBe('block');

    input.value = '';
    input.dispatchEvent(new Event('input'));
    expect(button.style.display).toBe('none');
  });

  test('Тест 5: Кнопка скрывается (none), если инпут заполнили только пробелами', () => {
    input.value = '     ';
    input.dispatchEvent(new Event('input'));
    expect(button.style.display).toBe('none');
  });

  // ==========================================
  // Добавление до лимита
  // ==========================================

  test('Тест 6: При клике на кнопку количество параграфов увеличивается до 4', () => {
    input.value = 'Тест 4';
    input.dispatchEvent(new Event('input'));
    button.click();

    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs.length).toBe(4);
  });

  test('Тест 7: Создание пятого параграфа', () => {
    input.value = 'Тест 4';
    input.dispatchEvent(new Event('input'));
    button.click();

    input.value = 'Тест 5';
    input.dispatchEvent(new Event('input'));
    button.click();

    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs.length).toBe(5);
  });

  test('Тест 8: Проверка текста в конце списка', () => {
    input.value = 'Уникальный текст';
    input.dispatchEvent(new Event('input'));
    button.click();

    const paragraphs = container.querySelectorAll('p');
    const lastParagraph = paragraphs[paragraphs.length - 1];
    expect(lastParagraph.textContent).toBe('Уникальный текст');
  });

  test('Тест 9: Неизменность старых параграфов до лимита', () => {
    // Добавляем только 2 новых параграфа (не до 5)
    input.value = 'Четвертый';
    input.dispatchEvent(new Event('input'));
    button.click();

    input.value = 'Пятый';
    input.dispatchEvent(new Event('input'));
    button.click();

    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs[0].textContent).toBe('Первый параграф');
    expect(paragraphs[1].textContent).toBe('Второй параграф');
    expect(paragraphs[2].textContent).toBe('Третий параграф');
  });

  test('Тест 10: Состояние интерфейса после успешного добавления', () => {
    input.value = 'Новый текст';
    input.dispatchEvent(new Event('input'));
    button.click();

    expect(input.value).toBe('');
    expect(button.style.display).toBe('none');
  });

  // ==========================================
  // Переполнение списка (Условие: больше 5 параграфов)
  // ==========================================

  test('Тест 11: Удержание лимита при добавлении 6-го параграфа', () => {
    input.value = 'Тест 4';
    input.dispatchEvent(new Event('input'));
    button.click();

    input.value = 'Тест 5';
    input.dispatchEvent(new Event('input'));
    button.click();

    input.value = 'Тест 6';
    input.dispatchEvent(new Event('input'));
    button.click();

    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs.length).toBe(5);
  });

  test('Тест 12: Удаление именно первого элемента при переполнении', () => {
    input.value = 'Тест 4';
    input.dispatchEvent(new Event('input'));
    button.click();

    input.value = 'Тест 5';
    input.dispatchEvent(new Event('input'));
    button.click();

    input.value = 'Тест 6';
    input.dispatchEvent(new Event('input'));
    button.click();

    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs[0].textContent).not.toBe('Первый параграф');
    expect(paragraphs[0].textContent).toBe('Второй параграф');
  });

  test('Тест 13: Позиция нового элемента при переполнении', () => {
    input.value = 'Тест 4';
    input.dispatchEvent(new Event('input'));
    button.click();

    input.value = 'Тест 5';
    input.dispatchEvent(new Event('input'));
    button.click();

    input.value = 'Шестой';
    input.dispatchEvent(new Event('input'));
    button.click();

    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs[paragraphs.length - 1].textContent).toBe('Шестой');
  });

  // ==========================================
  // Надежность и безопасность
  // ==========================================

  test('Тест 14: Работа со спецсимволами', () => {
    input.value = '<b>Текст</b> & привет';
    input.dispatchEvent(new Event('input'));
    button.click();

    const paragraphs = container.querySelectorAll('p');
    const lastParagraph = paragraphs[paragraphs.length - 1];
    expect(lastParagraph.textContent).toBe('<b>Текст</b> & привет');
    expect(lastParagraph.querySelector('b')).toBeNull();
  });

  test('Тест 15: Длинная последовательность добавлений', () => {
    for (let i = 1; i <= 20; i++) {
      input.value = `Параграф цикл ${i}`;
      input.dispatchEvent(new Event('input'));
      button.click();
    }

    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs.length).toBe(5);
  });

  test('Тест 16: Цикличное появление кнопки', () => {
    input.value = 'Элемент';
    input.dispatchEvent(new Event('input'));
    button.click();
    expect(button.style.display).toBe('none');

    input.value = 'Следующий текст';
    input.dispatchEvent(new Event('input'));
    expect(button.style.display).toBe('block');
  });

  test('Тест 17:должен выбрасывать ошибку, если элементы отсутствуют в DOM', () => {
    // Полностью очищаем разметку страницы
    document.body.innerHTML = '';

    // Проверяем, что вызов функции приведёт к исключению
    expect(() => {
      initApp();
    }).toThrow('hw-07: Missing DOM elements.');
  });
});
