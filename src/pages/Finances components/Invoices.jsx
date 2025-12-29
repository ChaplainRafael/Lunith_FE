import React from "react";
import './Invoices.css'

const Invoices = ()=>{

    return(
        <div className="invoice-container">
            <div className="top">
                <h2>INVOICES</h2>
                <div className="btns">
                    <button>add</button>
                    <button>remove</button>
                </div>
            </div>
            <div className="table-grid">
                <div className="table-header">
                    <div>ID</div>
                    <div>NAME</div>
                    <div>AMOUNT</div>
                    <div>ISSUE DATE</div>
                    <div>DUE DATE</div>
                    <div>STATUS</div>
                </div>
                <div className="row">
                    <div>23</div>
                    <div>john doe</div>
                    <div>$ 150</div>
                    <div>2025/5/12</div>
                    <div>2025/7/10</div>
                    <div class="status paid">PAID</div>
                </div>
                <div className="row">
                    <div>12</div>
                    <div>none doe</div>
                    <div>$ 50</div>
                    <div>2025/5/22</div>
                    <div>2025/7/25</div>
                    <div class="status pending">PENDING</div>
                </div>
                <div className="row">
                    <div>12</div>
                    <div>none doe</div>
                    <div>$ 50</div>
                    <div>2025/5/22</div>
                    <div>2025/7/25</div>
                    <div class="status pending">PENDING</div>
                </div>
                <div className="row">
                    <div>12</div>
                    <div>done doe</div>
                    <div>$ 50</div>
                    <div>2025/5/22</div>
                    <div>2025/7/25</div>
                    <div class="status canceled">CANCELLED</div>
                </div>
            </div>
        </div>
    )
}

export default Invoices;