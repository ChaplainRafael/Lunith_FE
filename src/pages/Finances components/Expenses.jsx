import React from "react";
import './Expenses.css';

const Expenses = ()=>{

    return(
        <div className="expenses-container">
            <div className="balance">
                <h4>Current Balance: $2.500</h4>
                <h4>Estimated Balance: $1.500</h4>
            </div>
            <div className="expenses-main">
                <div className="side-bar">
                    <div className="e-actions">
                        <button>BILLS</button>
                        <button>HOME</button>
                        <button>FAMILY</button>
                        <button>FOR ME</button>
                    </div>
                    <button className="new-category">NEW CATEGORY</button>
                </div>
                <div className="category">
                    <div className="table-header">
                        <div className="table-balance">
                            <h4>ALLOCATED AMOUNT : $ 150</h4>
                            <button>CHANGE</button>
                        </div>
                        <button>NEW</button>
                    </div>
                    <div className="table">
                        <div className="row">
                            <div>electricity</div>
                            <div>$ 20</div>
                            <div>2025/05/12</div>
                            <div className="status pending">Pending</div>
                            <button>Pay</button>
                        </div>

                        <div className="row">
                            <div>internet</div>
                            <div>$ 15</div>
                            <div>2025/07/12</div>
                            <div className="status paid">Paid : 2025/07/11</div>
                        </div>
                    </div>
                    <button>edit category</button>
                </div>
            </div>
        </div>
    )
}

export default Expenses;