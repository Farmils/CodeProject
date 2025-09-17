import {RouterProvider} from "react-router-dom";
import {router} from "../../core/routes/Routes.tsx";
import {ContextProvider} from "../../core/context/Context.tsx";
import {Provider} from "react-redux";
import {store} from "../../core/api/Store.ts";

function App() {
    return(
        <Provider store={store}>
        <ContextProvider>
            <RouterProvider router={router}/>
        </ContextProvider>
        </Provider>
    )
}

export default App
