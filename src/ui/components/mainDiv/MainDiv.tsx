import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchData } from '../../../core/api/Slice.ts';
import type {RootState, AppDispatch} from '../../../core/api/Store.ts';
import "./MainDiv.css";

const DataComponent = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { items, loading, error } = useSelector((state: RootState) => state.data);

    useEffect(() => {
        dispatch(fetchData());
    }, [dispatch]);

    if (loading) return <div>Загрузка...</div>;
    if (error) return <div>Ошибка: {error}</div>;

    return (
        <div id={"mainDiv"}>
                {items.map((item) => (
                    <div className={"divCard"} key={item.id}>
                        <p className={"cardTittle"}>{item.title}</p>
                        <p className={"cardBody"}>{item.body}</p>
                    </div>
                ))}
        </div>
    );
};

export default DataComponent;
