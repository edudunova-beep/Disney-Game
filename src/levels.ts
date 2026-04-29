export interface Level {
  id: number;
  character: string;
  imageSeed: string;
  options: string[];
  hint: string;
}

export const DISNEY_LEVELS: Level[] = [
  {
    id: 1,
    character: "Ельза",
    imageSeed: "queen-ice",
    options: ["Ельза", "Анна", "Попелюшка", "Аріель"],
    hint: "Вона має силу льоду та снігу."
  },
  {
    id: 2,
    character: "Міккі Маус",
    imageSeed: "mouse-magic",
    options: ["Дональд Дак", "Гуфі", "Міккі Маус", "Плуто"],
    hint: "Найвідоміша миша у світі."
  },
  {
    id: 3,
    character: "Сімба",
    imageSeed: "lion-king",
    options: ["Муфаса", "Сімба", "Шрам", "Тімон"],
    hint: "Він майбутній король савани."
  },
  {
    id: 4,
    character: "Белль",
    imageSeed: "beauty",
    options: ["Аврора", "Белль", "Жасмін", "Тіана"],
    hint: "Вона дуже любить читати книжки."
  },
  {
    id: 5,
    character: "Немо",
    imageSeed: "clownfish",
    options: ["Доі", "Марлін", "Немо", "Брюс"],
    hint: "Маленька рибка, яка загубилася в океані."
  },
  {
    id: 6,
    character: "Рапунцель",
    imageSeed: "long-hair",
    options: ["Рапунцель", "Меріда", "Моана", "Мулан"],
    hint: "Вона має дуже-дуже довге волосся."
  },
  {
    id: 7,
    character: "Олаф",
    imageSeed: "snowman",
    options: ["Свен", "Крістофф", "Олаф", "Маршмеллоу"],
    hint: "Сніговик, який любить палкі обійми."
  },
  {
    id: 8,
    character: "Аріель",
    imageSeed: "mermaid",
    options: ["Урсула", "Аріель", "Тритон", "Себастьян"],
    hint: "Русалонька, яка мріяла про життя на суші."
  }
];
