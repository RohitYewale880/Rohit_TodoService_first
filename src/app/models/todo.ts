export interface Itodo {
    todoId: number;
    todoItem: string;
}

export interface Ires<T> {
    msg : string,
    data : T
}