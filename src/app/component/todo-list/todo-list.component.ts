import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Itodo } from 'src/app/models/todo';
import { SnakbarService } from 'src/app/services/snakbar.service';
import { TodoserviceService } from 'src/app/services/todoservice.service';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  todoarr !: Array<Itodo>
  constructor(
    private matdilog: MatDialog,
    private todoservice: TodoserviceService,
    private snakbar: SnakbarService
  ) { }

  ngOnInit(): void {
    this.todoservice.fetchdata().subscribe({
      next: res => {
        this.todoarr = res
      },
      error: err => {
        console.log(err);

      }
    })
  }

  trackbyfun(index: number, todo: Itodo) {
    return todo.todoId
  }

  onRemove(todo: Itodo) {
    this.matdilog.open(GetconfirmComponent, {
      width: '500px',
      disableClose: true,
      data: `Are you sure do you want to remove todo whose id is ${todo.todoId}`
    }).afterClosed().subscribe({
      next: res => {
        if (res) {
          this.todoservice.removetodo(todo)
            .subscribe({
              next: res => {
                this.snakbar.OpenSnakbar(res.msg)
              },
              error: err => {
                console.log(err);
              }
            })
        }
      }
    })
  }

  onEdit(todo:Itodo){
    this.todoservice.editobj$.next(todo)
  }
}
