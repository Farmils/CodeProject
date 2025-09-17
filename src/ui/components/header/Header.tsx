import "./Header.css";
import {useNavigate} from "react-router-dom";

const Header =()=>{


    const navigate= useNavigate();
    return(
        <div id="main-element">
            <a id="name" href={'/'}>Best Application</a>
            <div id="sign-div">
                    <button id="sign-button" onClick={()=>{
                    navigate("/sign");
                }}>
                    Sign In
                </button>

            </div>
        </div>
    )
}
export {Header};