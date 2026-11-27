import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Адрес нашего json-server
const BASE_URL = 'http://localhost:3001';

export const apiSlice = createApi({
  reducerPath: 'api', // Имя среза в Store
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ['List', 'Task'], // Теги для инвалидации кэша (об этом позже)
  endpoints: (builder) => ({
    getLists: builder.query({
        query: () => '/lists',
        providesTags: ['List'], // Говорим кэшу: "Эти данные относятся к тегу List"
    }),

    getTasks: builder.query({
        query: (listId) => `/tasks?listId=${listId}`,
        providesTags: ['Task'],
    }),

    addTask: builder.mutation({
      query: (task) => ({
        url: "/tasks",
        method: "POST",
        body: task,
      }),
      invalidatesTags: ['Task'],
    }),

        deleteTask: builder.mutation({
      query: ({ id }) => ({ // Деструктурируем id
        url: `/tasks/${id}`,
        method: 'DELETE',
      }),
      async onQueryStarted({ id, listId }, { dispatch, queryFulfilled }) {
        // 1. Мгновенно удаляем задачу из кэша
        const patchResult = dispatch(
          apiSlice.util.updateQueryData('getTasks', listId, (draft) => {
            const index = draft.findIndex((t) => t.id === id);
            if (index !== -1) draft.splice(index, 1); // Вырезаем задачу
          })
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo(); // Откат, если сервер упал
          console.error('Не удалось удалить задачу');
        }
      },
      invalidatesTags: ['Task'],
    }),

    updateTask: builder.mutation({
      query: ({ id, changes }) => ({
        url: `/tasks/${id}`,
        method: 'PATCH',
        body: changes,
      }),
      // МАГИЯ ОПТИМИСТИЧНОГО ОБНОВЛЕНИЯ
      async onQueryStarted({ id, listId, changes }, { dispatch, queryFulfilled }) {
        // 1. Мгновенно обновляем кэш для списка listId
        const patchResult = dispatch(
          apiSlice.util.updateQueryData('getTasks', listId, (draft) => {
            const task = draft.find((t) => t.id === id);
            if (task) {
              Object.assign(task, changes); // Меняем поля в кэше
            }
          })
        );

        try {
          await queryFulfilled; // Ждем ответа от сервера
        } catch {
          patchResult.undo(); // Если сервер упал — ОТКАТЫВАЕМ изменения
          // Здесь можно добавить dispatch(showErrorNotification())
          console.error('Не удалось обновить задачу');
        }
      },
      invalidatesTags: ['Task'], // Страховка: если всё ок, перезапросим данные с сервера
    }),
  }),
});

// Не забудь добавить новые хуки в экспорт!
export const { 
  useGetListsQuery, 
  useGetTasksQuery,
  useAddTaskMutation, 
  useDeleteTaskMutation,
  useUpdateTaskMutation
} = apiSlice;
