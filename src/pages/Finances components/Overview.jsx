import React from "react";
import "../Finances.css"
import MyChart from "../../components/changelings/myChart";


const Overview = ()=>{
    return(
        <>
            <div className="finances-main">
                <div className="overview-info">
                    <h1>FINANCES OVERVIEW</h1>
                    <h3>TOTAL EARNING</h3>
                    <h4>$ 250,000</h4>
                    <h3>TOTAL SPENT</h3>
                    <h4>$ 150,000</h4>
                    <div className="saving">
                        <h2>ESTIMATED SAVING</h2>
                        <h4>$100,000</h4>
                    </div>
                </div>
                <div className="graph">
                    <MyChart/>
                </div>
            </div>
            <div className="notices">
                <h2>PENDING</h2>
                <div className="pendings">
                    INSERT LOGIC HERE
                </div>
            </div>
        </>
    )
}

export default Overview;