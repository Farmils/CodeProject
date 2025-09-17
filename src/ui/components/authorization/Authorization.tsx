import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setUsername, logout } from '../../../core/api/UserSlice.ts';
import type { AppDispatch } from '../../../core/api/Store.ts';
import type { RootState } from '../../../core/api/Store.ts';
import {useNavigate} from "react-router-dom";

const LoginForm = () => {
    const navigate = useNavigate();
    const [inputUsername, setInputUsername] = useState('');
    const dispatch = useDispatch<AppDispatch>();
    const username = useSelector((state: RootState) => state.user.username);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(setUsername(inputUsername));
        setInputUsername('');
        navigate("/")
    };

    const handleLogOut = () => {
        dispatch(logout());
    };

    return (
        <div>
            {!username ? (
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={inputUsername}
                        onChange={(e) => setInputUsername(e.target.value)}
                        placeholder="Username"
                        required
                    />
                    <button type="submit">Sign In</button>
                </form>
            ) : (
                <div>
                    <button onClick={handleLogOut}>Log Out</button>
                </div>
            )}
        </div>
    );
};

export default LoginForm;
