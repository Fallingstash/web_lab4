# Карта API (json-server)

- GET /lists — получить все списки
- POST /lists — создать список
- PATCH /lists/:id — переименовать список
- DELETE /lists/:id — удалить список (и его задачи)

- GET /tasks?listId=:id — получить задачи конкретного списка
- POST /tasks — создать задачу
- PATCH /tasks/:id — обновить задачу (название, статус, подзадачи)
- DELETE /tasks/:id — удалить задачу