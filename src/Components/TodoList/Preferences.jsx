
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleDarkMode } from '../../redux/features/preferences/preferences';

const Preferences = () => {
    const darkmood = useSelector((state) => state.preferences?.darkMode)
    const dispatch = useDispatch()

    useEffect(() => {
        if (darkmood) {
            document.documentElement.classList.add("dark")
        } else {
            document.documentElement.classList.remove("dark")
        }
    }, [darkmood])

    return (
        <div className='flex mt-12 flex-col items-center space-y-4 '>
            <h1 className='text-xl font-bold'>Preferences</h1>
            <p>Dark Mode:{darkmood ? "Enabled" : "Disabled"}</p>
            <button onClick={() => dispatch(toggleDarkMode())} className='px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600'>Toogle Dark Mode</button>
        </div>
    );
};

export default Preferences;
