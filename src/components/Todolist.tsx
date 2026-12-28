import { useFetchTodosQuery } from "../store/apis/todoapi";

export interface Todo {
    id:number;
    title:string;
    completed: boolean;
}

const TodoList = () => {

    const {data} = useFetchTodosQuery(null);

    return (
        <div>
            <h2>todos</h2>
            {data?.map((item:Todo) => <li key={item.id}>{item.title}</li>)}
        </div>
    )
}

export default TodoList;