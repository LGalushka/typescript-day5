type UserKey = keyof { id: number, name: string }; 
//"id" | "name"

type MyParticak<T> = {
  [P in keyof T]?: T[P];
};

interface User {
  id: number;
  name: string;
}

const ghostUser: MyParticak<User> = { name: "Alice" };

/**
 * Делает все свойства типа Т только для чтения
 */
type MyReadonly<T> = {
  readonly [P in keyof T]: T[P];
};

const frozenUser: MyReadonly<User> = { id: 1, name: "Bob" };

type Stringify<T> = {
  [P in keyof T]: string;
};

type RequiredAndMutable<T> = {
  -readonly [P in keyof T]-?: T[P];
}

interface ProtectedUser {
  readonly id?: number;
  readonly bio?: string;
};

const res: RequiredAndMutable<ProtectedUser> = { id: 5, bio: "Instinct"}
console.log(res);
