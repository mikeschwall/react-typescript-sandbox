import { useDispatch, useSelector } from "react-redux";
import { AppState } from "../reducers";
import { ThunkDispatch } from "redux-thunk";
import { addTodo, deleteTodo, fetchTodos, todoAction } from "../actions";
import { useEffect } from "react";
import Myform from "./Myform";
import WithAuth from "./Hoc";

const Todolist = () => {

    const todos = useSelector((state:AppState) => state.todos);
    const header = useSelector((state:AppState) => state.header);
    const dispatch:ThunkDispatch<AppState, void, todoAction> = useDispatch();
    const Enhanced = WithAuth(Myform);

    useEffect(() => {
        dispatch(fetchTodos());
    },[dispatch]);

    const handleData = (d:any) => {
        const todo = {id:Math.random(),title:d, completed: true};
        dispatch(addTodo(todo));
    }


    return (
        <div>
            <h2>{header.title}</h2>
            <Enhanced getData={handleData}></Enhanced>
            {todos?.map(item => <li onClick={() => dispatch(deleteTodo(item.id))} key={item.id}>{item.title}</li>)}
        </div>
    )
}

export default Todolist;