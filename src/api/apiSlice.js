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
      query: (id) => ({
        url: `/tasks/${id}`,
        method: "DELETE",
        }),
      invalidatesTags: ['Task'],
    }),

    updateTask: builder.mutation({
      query: ({id, changes}) => ({
        url: `tasks/${id}`,
        method: "PATCH",
        body: changes,
      }),
      invalidatesTags: ['Task']
    })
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
