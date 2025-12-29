import React, { useState } from "react";
import './Finances.css'
import Overview from "./Finances components/Overview";
import Invoices from "./Finances components/Invoices";
import Payments from "./Finances components/Payments";
import Expenses from "./Finances components/Expenses";

const Finances = ()=>{
    const [page,setPage] = useState('overview');

    const components = {
        overview: <Overview/>,
        invoices: <Invoices/>,
        payments: <Payments/>, 
        expenses: <Expenses/>, 
    }
    return(
        <div className="finances-container">
            {components[page]}
            <div className="buttons">
                <button onClick={()=>setPage('overview')} className= {page==="overview" ? "active":""}>OVERVIEW</button>
                <button onClick={()=>setPage('invoices')} className= {page==="invoices" ? "active":""}>INVOICES</button>
                <button onClick={()=>setPage('payments')} className= {page=== "payments"? "active":""}>PAYMENTS</button>
                <button onClick={()=>setPage('expenses')} className= {page==="expenses" ? "active":""}>EXPENSES</button>
                <button onClick={()=>setPage('profit')} className= {page==="profit" ? "active":""}>PROFIT</button>
            </div>
        </div>
    )
}
export default Finances;