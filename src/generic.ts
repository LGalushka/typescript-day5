/**
 * Универсальный интерфейс для ответа от сервера.
 * Сервер может присылать разные данные: то список пользователей, то информацию о продукте
 */

// Создаем "шаблон" ответа
interface ApiResponse<T> {
  status: 'success' | 'error';
  data: T;    // Данные будут того типа, который мы подставим в <T>
}

// 1. Используем его для пользователя
interface User {
  name: string;
}

const userResponse: ApiResponse<User> = {
  status: 'success',
  data: { name: 'Liliya' }
};

// 2. Используем тот же шаблон для товара
interface Product {
  title: string;
  price: number;
}

const productResponse: ApiResponse<Product> = {
  status: 'success',
  data: { title: "Phone", price: 50000}
};


function getLastElement<T>(array: T[]): T | undefined {
  return array.at(-1)
}

const numbers = [1, 2, 3, 4, 5]
const lastNum = getLastElement(numbers)
const string = ["яблоко", "банан", "апельсин"];
const lastStr = getLastElement(string);
console.log(lastNum);
console.log(lastStr);


/**
 * Дженерики с ограничениями (Constraints)
 * Функция которая выводит в консоль длину объекта. Но не у всех типов есть свойство .lingth (у числа его нет)
 */

interface HasLenght {
  length: number;
}

// Мы говорим: <T> может быть любым, Но он обязан иметь свойства из HasLenght
function logLength<T extends HasLenght>(item: T): void {
  console.log(`Длина: ${item.length}`);  
}

logLength("Hello!");
logLength([1, 2, 3, 4]);
// logLength(10); // Ошибка! У числа нет length

/**
 * Практика №2: Дженерик-интерфейс для Хранилища
 */

interface DataStorage<T> {
  lastUpdate: Date;
  payload: T;
}

function wrapData<T>(data: T): DataStorage<T> {
  return {
    lastUpdate: new Date(),
    payload: data
};
}

const userStorage = wrapData({ name: "Alice"});
console.log(userStorage.payload.name);

/**
 * Дженерики: Массивы объектов
 * Отфильтровать массив любых объектов по какому-то ID
 */

function filterById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find(item => item.id === id);
};

const users = [
  { id: 1, name: "Ivan" },
  { id: 2, name: "Elena" }
];

const user = filterById(users, 2);
if(user) {
  console.log(user.name);
}

/**
 * Умный трансформатор
 * Функция берет любой объект и превращает его в строку (JSON)
 * Возвращает новый объект, где есть исходные данные и их строковое предстваление
 */

interface ProcessedItem<T> {
  id: number;
  value: T;
  serialized: string;
}

function proccessItem<T extends { id: number }>(item: T): ProcessedItem<T> {
  return {
    id: item.id,
    value: item,
    serialized: JSON.stringify(item)
  }
}

interface Car {
  id: number;
  brand: string;
}

const myCar: Car = { id: 777, brand: "Tesla" };
const processed = proccessItem(myCar);

console.log(processed.value.brand);
console.log(processed.serialized);


/**
 * Дженерики на примере работы с API.
 * Получить не один объект, а список, и при этом знать общее количество.
 */

interface PaginatedResponse<T> {
  data: T[];
  total: number;
  nextPage: boolean;
}

function getLatItem<T>(response: PaginatedResponse<T>): T | undefined {
  return response.data.at(-1);
}

interface Users {
  id: number;
  name: string;
}

const apiResponse: PaginatedResponse<Users> = {
  data: [
    { id: 1, name: "Maria" },
    { id: 2, name: "Cristian"}
  ],
  total: 2,
  nextPage: false
};

const lastUser = getLatItem(apiResponse);
console.log(lastUser?.name);
