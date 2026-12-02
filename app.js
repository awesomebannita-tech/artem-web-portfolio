const demos = {
  form: { label: 'Форма · Студия пилатеса', title: 'Сильнее. Мягче.', intro: 'Тренировки для тех, кто хочет лучше чувствовать своё тело. Выберите формат занятия.', options: [
    ['Первое занятие', 'Вводная тренировка', 'Знакомство с тренером и базовыми упражнениями. 45 минут.'],
    ['Мини-группа', 'До шести участников', 'Групповая тренировка на ковриках с индивидуальными подсказками. 55 минут.'],
    ['Персонально', 'Занятие один на один', 'Темп и упражнения адаптируются под задачу и уровень подготовки. 55 минут.']
  ] },
  nord: { label: 'Север · Столярная мастерская', title: 'Дерево по мерке.', intro: 'Мебель под размеры вашего пространства. Выберите изделие, чтобы посмотреть детали.', options: [
    ['Столы', 'Обеденный стол', 'Массив ясеня, прямой или скруглённый край. Размер столешницы подбирается под комнату.'],
    ['Стеллажи', 'Открытый стеллаж', 'Дубовые полки с регулируемым шагом. Подойдёт для книг, посуды или рабочего пространства.'],
    ['Тумбы', 'Тумба под винил', 'Открытая секция под пластинки и место для проигрывателя, с выводом кабеля сзади.']
  ] },
  circle: { label: 'Круг · Веломастерская', title: 'Снова на ходу.', intro: 'Мастерская для городских и спортивных велосипедов. Выберите, что нужно проверить.', options: [
    ['Диагностика', 'Осмотр велосипеда', 'Проверяем тормоза, трансмиссию, колёса и люфты. После осмотра согласуем список работ.'],
    ['Тормоза', 'Настройка тормозов', 'Проверяем износ колодок и настраиваем тормоза. При необходимости подбираем новые детали.'],
    ['Трансмиссия', 'Чёткое переключение', 'Проверяем цепь и кассету, настраиваем переключатели и ищем причину шума.']
  ] }
};

const dialog = document.querySelector('#demo');
const options = document.querySelector('#options');
const details = document.querySelector('#demo-details');
const body = dialog.querySelector('.demo-body');

function showOption(demo, index) {
  [...options.children].forEach((button, position) => {
    button.setAttribute('aria-pressed', String(index === position));
  });
  const [, title, description] = demo.options[index];
  const heading = document.createElement('strong');
  const paragraph = document.createElement('p');
  heading.textContent = title;
  paragraph.textContent = description;
  details.replaceChildren(heading, paragraph);
}

document.querySelectorAll('[data-demo]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const key = trigger.dataset.demo;
    const demo = demos[key];
    body.className = 'demo-body ' + key;
    document.querySelector('#demo-label').textContent = demo.label;
    document.querySelector('#demo-title').textContent = demo.title;
    document.querySelector('#demo-intro').textContent = demo.intro;
    options.replaceChildren(...demo.options.map(([label], index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => showOption(demo, index));
      return button;
    }));
    showOption(demo, 0);
    dialog.showModal();
  });
});

document.querySelector('#copy').addEventListener('click', async () => {
  const message = 'Артём, привет! Хочу обсудить сайт.\nЧем занимаемся: \nКакие услуги нужно показать: \nКогда хотим запустить сайт: ';
  const feedback = document.querySelector('#feedback');
  try {
    await navigator.clipboard.writeText(message);
    feedback.textContent = 'Шаблон скопирован.';
  } catch {
    feedback.textContent = message;
    feedback.style.whiteSpace = 'pre-line';
  }
});
