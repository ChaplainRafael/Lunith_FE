import { useState } from "react";
import {WhatAmI,Features,Pricing,HowToStart} from './GetStartedComponents';
import './GetStarted.css';

const GetStarted = ({onBack}) => {    
    const contentMap = {
        what:<WhatAmI/>,
        features:<Features/>,
        pricing:<Pricing/>,
        start:<HowToStart/>,
    };
    const [content, setContent] = useState('what');
    
    return(
        <div className="get-started">
            {/*Left nav menu*/}
            <div className="sections">
                <ul>
                    <li onClick={()=>setContent("what")}>What Am I?</li>
                    <li onClick={()=>setContent("features")}>My Features</li>
                    <li onClick={()=>setContent("pricing")}>Pricing</li>
                    <li onClick={()=>setContent("start")}>How To Start...</li>
                </ul>
                <button onClick={onBack}>Go Back</button>
            </div>
            {/*middle content*/}
            <div className="main-content-GS">
                {contentMap[content]}
            </div>
        </div>
    );
};

export default GetStarted;