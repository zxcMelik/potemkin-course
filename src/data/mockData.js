const CATEGORY_DEFS = [
  { id: 1, name: 'IT и разработка', icon: 'Code', specialty: 'Информатика' },
  { id: 2, name: 'Дизайн и Арт', icon: 'Palette', specialty: 'Дизайн' },
  { id: 3, name: 'Маркетинг', icon: 'Megaphone', specialty: 'Маркетинг' },
  { id: 4, name: 'Продажи', icon: 'TrendingUp', specialty: 'Продажи' },
  { id: 5, name: 'Финансы', icon: 'DollarSign', specialty: 'Финансы' },
  { id: 6, name: 'Образование', icon: 'BookOpen', specialty: 'Педагогика' },
];

const CITIES = [
  'Москва',
  'Санкт-Петербург',
  'Новосибирск',
  'Екатеринбург',
  'Казань',
  'Нижний Новгород',
  'Самара',
  'Ростов-на-Дону',
  'Удаленно',
];

const TYPES = ['Полная занятость', 'Стажировка', 'Частичная занятость'];

const COMPANY_NAMES = [
  'TechCorp',
  'CreativeStudio',
  'DataSystems',
  'BrandNew',
  'MarketPro',
  'FinBank',
  'EduCenter',
  'SalesPro',
  'DesignLab',
  'MediaHub',
];

const TITLES_BY_CATEGORY = {
  1: ['Frontend Developer', 'Backend Developer', 'QA Engineer', 'Data Analyst', 'Mobile Developer'],
  2: ['UI/UX Дизайнер', 'Графический дизайнер', 'Motion Designer', 'Product Designer'],
  3: ['SMM Менеджер', 'Контент-менеджер', 'Маркетолог-стажер', 'SEO-специалист'],
  4: ['Менеджер по продажам', 'Акаунт-менеджер', 'Оператор колл-центра'],
  5: ['Финансовый аналитик', 'Бухгалтер-стажер', 'Аналитик рисков'],
  6: ['Ассистент преподавателя', 'Тьютор', 'Методист-стажер'],
};

const TAGS_BY_CATEGORY = {
  1: ['JavaScript', 'React', 'Python', 'SQL', 'TypeScript'],
  2: ['Figma', 'Illustrator', 'Photoshop', 'UI', 'UX'],
  3: ['SMM', 'Content', 'Analytics', 'SEO', 'Target'],
  4: ['CRM', 'Коммуникации', 'B2B', 'B2C'],
  5: ['Excel', 'Finance', 'Accounting', 'SQL'],
  6: ['Education', 'Methodology', 'Mentoring'],
};

function makeLogo(company) {
  const initials = company
    .split(/\\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2);
  const colors = ['0D8ABC', 'ff5722', '4caf50', '673ab7', '2196f3', 'e91e63', 'ffc107'];
  const bg = colors[(company.length + initials.length) % colors.length];
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=${bg}&color=fff`;
}

function buildJobs() {
  const jobs = [];
  let id = 1;
  for (let i = 0; i < 50; i++) {
    const catIndex = i % CATEGORY_DEFS.length;
    const category = CATEGORY_DEFS[catIndex];
    const city = CITIES[i % CITIES.length];
    const type = TYPES[i % TYPES.length];
    const company = COMPANY_NAMES[(i * 3) % COMPANY_NAMES.length];
    const titles = TITLES_BY_CATEGORY[category.id];
    const baseTitle = titles[i % titles.length];
    const levelPrefix = ['Стажер', 'Младший', 'Junior'][i % 3];
    const title = `${levelPrefix} ${baseTitle}`;
    const salaryFromBase = [30000, 35000, 40000, 45000, 50000, 60000, 70000][i % 7];
    const salaryFrom = salaryFromBase + (i % 5) * 5000;
    const tagsPool = TAGS_BY_CATEGORY[category.id];
    const tags = [
      tagsPool[i % tagsPool.length],
      tagsPool[(i + 1) % tagsPool.length],
    ];
    const description =
      'Работа в команде над реальными задачами, наставничество и развитие. Ищем внимательного к деталям студента с желанием расти.';
    const requirements = ['Желание учиться', 'Базовые знания по направлению', 'Готовность работать в команде'];
    const salary = `от ${salaryFrom.toLocaleString('ru-RU')} ₽`;
    const posted = ['Сегодня', '1 день назад', '2 дня назад', '3 дня назад', 'На этой неделе'][i % 5];

    jobs.push({
      id: id++,
      title,
      company,
      location: city,
      salary,
      salaryFrom,
      type,
      posted,
      description,
      requirements,
      tags,
      categoryId: category.id,
      specialty: category.specialty,
      logo: makeLogo(company),
    });
  }
  return jobs;
}

export const jobs = buildJobs();

export const categories = CATEGORY_DEFS.map((c) => {
  const count = jobs.filter((j) => j.categoryId === c.id).length;
  return { id: c.id, name: c.name, count, icon: c.icon };
});
