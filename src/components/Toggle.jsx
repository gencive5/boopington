import '../App.css';
import { useState } from 'react';
import Logo from '../assets/logos/logok.svg?react';

function Toggle(){

    const [btnState, setBtnState] = useState(false)

    function handleClick(){
        setBtnState(btnState => !btnState);
    }

    let stateCheck = btnState ? 'active' : '';

return(
    <Logo
    className={`boop-btn ${stateCheck}`}
    onClick={handleClick}
    />
)

}

export default Toggle;




