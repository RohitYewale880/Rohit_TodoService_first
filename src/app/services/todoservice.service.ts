import { Injectable, OnInit } from '@angular/core';
import { Ires, Itodo } from '../models/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoserviceService implements OnInit {

  editobj$ : Subject<Itodo> = new Subject<Itodo>()
  todoArr !: Array<Itodo>
  constructor() { }

  ngOnInit(): void {
    this.fetchdata()
  }

  fetchdata() {
    if (localStorage.getItem('todoArr')) {
      this.todoArr = JSON.parse(localStorage.getItem('todoArr') || '[]')
    }
    else {
      this.todoArr = []
    }

    return of(this.todoArr)
  }

  Addtodo(todo: Itodo): Observable<Ires<Itodo>> {
    this.todoArr.push(todo)
    localStorage.setItem('todoArr', JSON.stringify(this.todoArr))

    return of({
      msg: 'The todoitem is added successfully!!!',
      data: todo
    })
  }

  removetodo(todo: Itodo) : Observable<Ires<Itodo>>{
    let getindex = this.todoArr.findIndex((ele) => ele.todoId === todo.todoId)
    this.todoArr.splice(getindex, 1)
    localStorage.setItem('todoArr', JSON.stringify(this.todoArr))

    return of({
      msg: 'The todoitem is removed successfully!!!',
      data: todo
    })
  }

  updatetodo(todo : Itodo) : Observable<Ires<Itodo>>{
    let getindex = this.todoArr.findIndex(ele => ele.todoId === todo.todoId)
    this.todoArr[getindex] = todo
    localStorage.setItem('todoArr', JSON.stringify(this.todoArr))

    return of({
      msg: 'The todoitem is updated successfully!!!',
      data: todo
    })
  }
}
