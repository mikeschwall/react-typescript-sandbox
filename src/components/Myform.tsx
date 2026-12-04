import {useForm} from 'react-hook-form';

export interface FormProps {
    getData: (d:any) => void;
}

const Myform = ({getData}:FormProps) => {

    const {reset, register, handleSubmit} = useForm();
    const handleClick = (d:any) => {

        getData(d.mytodo)
        reset();
    }

    return <>
        <form onSubmit={handleSubmit(handleClick)}>
            <input type="text" {...register("mytodo")} id="mytodo"/> <button type="submit">add todo</button>
        </form>
    </>
}

export default Myform;