import React, { useEffect, useState } from "react";
import './Payments.css';
import API from "../../api/api";

const Payments = ()=>{

    const [loading,setLoading] = useState(false);
    const [creating, setCreating] = useState(false);
    const [payments,setPayments] = useState([]);
    
    const [amount,setAmount] = useState(0);
    const [date, setDate] = useState(() => new Date());
    const [client,setClient] = useState('');

    useEffect(() => {
        const fetchPayments = async () => {
        setLoading(true);
        try {
            const res = await API.get('/payments');
            setPayments(res.data);
        } catch (error) {
            console.error('fetching payments failed', error);
        } finally {
            setLoading(false);
        }
        };
            fetchPayments();
    }, []);

    const handleCreatePayment = async (e) => {
        e.preventDefault();

        setLoading(true);
        try {
            const res = await API.post('/payments',{
            amount:amount,
            client:client,
            date: new Date(date)
        });
        setPayments((prev)=>[...prev,res.data]);
        setAmount(0);
        setClient('');
        setDate(()=> new Date());
        } catch (error) {
            console.error('creating payment failed', error);
        }finally{
            setCreating(false);
        }
    }

    if (loading) return <div>Loading...</div>;

    return(
    <div class="payments-page">

        <header class="payments-header">
        <h1>Payments</h1>
        <button class="btn-primary">+ Add Payment</button>
        </header>

        <section class="payments-summary">
        <div class="summary-card">
            <h3>Total Received</h3>
            <p>$1,240</p>
        </div>
        <div class="summary-card">
            <h3>This Month</h3>
            <p>$320</p>
        </div>
        <div class="summary-card">
            <h3>Pending</h3>
            <p>$150</p>
        </div>
        </section>

        <section class="payments-table">
        <div class="table-header">
            <div>Client</div>
            <div>Date</div>
            <div>Amount</div>
            <div>Status</div>
        </div>

        <div class="table-row">
            <div>John Doe</div>
            <div>2025-07-11</div>
            <div>$120</div>
            <div class="status paid">Paid</div>
        </div>

        <div class="table-row">
            <div>Acme Corp</div>
            <div>2025-07-15</div>
            <div>$200</div>
            <div class="status pending">Pending</div>
        </div>

        <div class="table-row">
            <div>Jane Smith</div>
            <div>2025-07-18</div>
            <div>$150</div>
            <div class="status pending">Pending</div>
        </div>
        </section>

    </div>
    )
}

export default Payments;