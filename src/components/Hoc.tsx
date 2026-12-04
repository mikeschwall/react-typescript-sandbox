import React, { ComponentType, useContext } from "react";
import AuthContext from "../context/Store";

export default function WithAuth<P extends {}>(WrappedComponent:React.ComponentType<P>) {

    const Wrapper = (props:P) => {
        const {logStatus} = useContext(AuthContext);
        if (!logStatus) return (
            <div>
                <h2>Sorry please login first</h2>
            </div>
        )

        return <WrappedComponent {...props}></WrappedComponent>

    }

    return Wrapper;

}