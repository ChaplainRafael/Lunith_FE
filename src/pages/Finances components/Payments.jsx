import React, { useEffect, useState } from "react";
import './Payments.css';
import API from "../../api/api";
import Modal from "../../components/changelings/OverlayModal";

const Payments = ()=>{

    const [loading,setLoading] = useState(false);
    const [creating, setCreating] = useState(false);
    const [selectedClient, setSelectedClient] = useState("");
    const [payments,setPayments] = useState([]);

    const [showForm,setShowForm] = useState(false);
    
    const [amount,setAmount] = useState(0);
    const [date, setDate] = useState(() => new Date());
    const [client,setClient] = useState('');

    const [clients,setClients] = useState([]);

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
        const fetchClients = async () => {
            try {
                const res = await API.get('/clients');
                setClients(res.data);
            } catch (error) {
                console.error('fetching payments failed', error);
            }
        }
        fetchPayments();
        fetchClients();
    }, []);

    const handleCreatePayment = async (e) => {
        if (!selectedClient) return alert("Select a client");
        e.preventDefault();

        setCreating(true);
        try {
            const res = await API.post('/payments',{
            amount:amount,
            client:selectedClient,
            date: new Date(date)
        });
        setPayments((prev)=>[...prev,res.data]);
        setAmount(0);
        setClient('');
        setDate(new Date());
        } catch (error) {
            console.error('creating payment failed', error);
        }finally{
            setCreating(false); 
            setShowForm(false);
        }
    }

    const markAsPaid = async (id) => {
        const res = await API.put(`/payments/${id}`, { status: "paid" });

        setPayments(prev =>
            prev.map(p => p._id === id ? res.data : p)
        );
    };

    const removePayment = async (id) => {
        await API.delete(`/payments/${id}`);

        setPayments(prev => prev.filter(p => p._id !== id));
    };


    if (loading) return <div>Loading...</div>;
    if (creating) return <div>Creating...</div>;

    return(
    <div className="payments-page">

        <header className="payments-header">
        <h1>Payments</h1>
        <button className="btn-primary" onClick={()=> setShowForm(true)}>+ Add Payment</button>
        </header>

        <section className="payments-summary">
        <div className="summary-card">
            <h3>Total Received</h3>
            <p>$1,240</p>
        </div>
        <div className="summary-card">
            <h3>This Month</h3>
            <p>$320</p>
        </div>
        <div className="summary-card">
            <h3>Pending</h3>
            <p>$150</p>
        </div>
        </section>

        <section className="payments-table">
            <div className="table-header" >
                <div>Client</div>
                <div>Date</div>
                <div>Amount</div>
                <div>Status</div>
            </div>
            {payments.map((payment)=>(
                <div className="table-row" key={payment._id}>
                    <div>{payment.client}</div>
                    <div>{new Date(payment.date).toLocaleDateString()}</div>
                    <div>{payment.amount}</div>
                    <div className={`status ${payment.status}`}>{payment.status}</div>

                    <div className="actions">
                        <button onClick={() => removePayment(payment._id)}>
                                    Remove
                                </button>
                        {payment.status !== "PAID" && (
                            <>
                                <button onClick={() => markAsPaid(payment._id)}>
                                    Mark as paid
                                </button>
                                
                            </>
                        )}
                    </div>
                </div>
            ))}
        </section>
                  {/* payment creation */}
    <Modal isOpen={showForm} onClose={()=>setShowForm(false)}>
        <h2>Create Payment</h2>

            <form onSubmit={handleCreatePayment}>
                <label>
                    Client:
                    <select
                    value={selectedClient}
                    onChange={(e) => setSelectedClient(e.target.value)}
                    >
                    <option value="" >--Select Client--</option>
                    {clients.map((client) => (
                        <option key={client._id} value={client._id}>
                        {client.name}
                        </option>
                    ))}
                    </select>
                </label>

                <label>
                    Amount:
                    <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    />
                </label>

                <label>
                    Date:
                    <input
                    type="date"
                    value={date.toISOString().split("T")[0]}
                    onChange={(e) => setDate(new Date(e.target.value))}
                    />
                </label>

                <button type="submit">Create Payment</button>
                </form>
    </Modal>
    </div>
    );
};

export default Payments;