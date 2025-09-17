import type {ReactNode} from "react";
import {createBrowserRouter} from "react-router-dom";
import {MainPage} from "../../ui/pages/mainPage/MainPage.tsx";
import {SignPage} from "../../ui/pages/signPage/SignPage.tsx";

type Routes={
    path:string,
    element:ReactNode
}
const routes:Routes[] =[
    {path:"/",element:<MainPage/>},
    {path:"/sign",element:<SignPage/>}
]
const router = createBrowserRouter(routes)
export {router}