import { Injectable } from '@nestjs/common';

import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';

@Injectable()
export class TodosService {

  private todos: Todo[] = [];

  findAll() {
    return this.todos;
  }

  findOne(id: number) {
    return this.todos.find(todo => todo.id === id);
  }

  create(createTodoDto: CreateTodoDto) {

    const todo: Todo = {

      id: Date.now(),

      ...createTodoDto

    };

    this.todos.push(todo);

    return todo;
  }

  update(id: number, updateTodoDto: UpdateTodoDto) {

    const todo = this.findOne(id);

    if (!todo) {

      return 'Todo not found';

    }

    Object.assign(todo, updateTodoDto);

    return todo;
  }

  remove(id: number) {

    const index = this.todos.findIndex(

      todo => todo.id === id

    );

    if (index === -1) {

      return 'Todo not found';

    }

    const deletedTodo = this.todos[index];

    this.todos.splice(index, 1);

    return deletedTodo;
  }

}
