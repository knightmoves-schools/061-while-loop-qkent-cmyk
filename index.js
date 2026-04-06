function markAsDone(todos) {
  let index = 0;

  while (index < todos.length) {
    todos[index] = 'done - ' + todos[index];
    index += 1;
  }

  return todos;
}
