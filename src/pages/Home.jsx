import React from "react";
import './Home.css'

const Home= () => {


    return (
        <div className="main-home">
            <div className="actions">
                <h1>WELCOME HOME</h1>
                <div className="cta-task">
                    <h3>ACTIVE TASK</h3>
                    <h4>PROJECT X : STEP 6/12</h4>
                </div>
                <div className="cta-client">
                    <div className="client-tag"><h3 >ACTIVE CLIENT :</h3></div> 
                    <div className="client-name"><h3>CLIENT NAME</h3></div>
                    
                </div>
            </div>
            <div className="stats">
                <h2>STATUS</h2>
                <div className="stat">
                    latest income : $ xx
                </div>
                <div className="stat">
                    latest invoice : $ xx
                </div>
                <div className="stat">
                    latest payment : $ xx
                </div>
                <h3>CURRENT BALANCE : $2.500</h3>
            </div>
        </div>
    );
}


export default Home;
