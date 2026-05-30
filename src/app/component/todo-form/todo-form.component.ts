import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/models/todo';
import { SnakbarService } from 'src/app/services/snakbar.service';
import { TodoserviceService } from 'src/app/services/todoservice.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  isineditmode :boolean = false
  @ViewChild('todoform') todoform! : NgForm
  editobj ! : Itodo
  constructor(
    private todoservice : TodoserviceService,
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    this.patcheditobj()
  }

  onAddtodo(){
    if(this.todoform.valid){
      let newobj : Itodo = {
        ...this.todoform.value, todoId : Date.now()
      }

      this.todoservice.Addtodo(newobj)
      .subscribe({
        next: res => {
          this.snakbar.OpenSnakbar(res.msg)
        },
        error:err=>{
          console.log(err);
        }
      })
      this.todoform.reset()
    }
  }

  patcheditobj(){
    this.todoservice.editobj$.subscribe({
      next:res =>{
        this.isineditmode = true
        this.editobj = res
        this.todoform.form.patchValue(res)
      }
    })
  }

  updatetodo(){
    if(this.todoform.valid){
      let updated_obj : Itodo = {
        ...this.todoform.value, id : this.editobj.todoId
      }

      this.todoservice.updatetodo(updated_obj)
        .subscribe({
          next: res => {
            this.snakbar.OpenSnakbar(res.msg)
          }
        })
      this.todoform.reset()
      this.isineditmode = false
    }
  }
}
