import React, { useEffect, useState } from "react";
import './Clients.css'
import Modal from "../components/changelings/OverlayModal";
import API from "../api/api";

const Clients = ()=>{
    const [clients,setClients] = useState([]);
    const [current,setCurrent] = useState({}||null);
    //pop-up states
    const [openEdit,setOpenEdit] = useState(false);
    const [confirmation,setConfirmation] = useState(false);
    const [creationForm,setCreationForm] = useState(false);
    //create client state
    const [createName,setCreateName] = useState('');
    const [createContact,setCreateContact] = useState('');
    const [createNote,setCreateNote] = useState('');
    //update client state
    const [updateName,setUpdateName] = useState('');
    const [updateContact,setUpdateContact] = useState('');
    const [updateNote,setUpdateNote] = useState('');
    //projects
    const [projects,setProjects] = useState([]);

    useEffect(()=>{
        const fetchClients = async () => {
            try {
                const res = await API.get('/clients');
                console.log("list of clients is : ",res.data);
                setClients(res.data);
            } catch (error) {
                console.log("error during fetching clients: ", error)
            }
        }
        fetchClients();
    }
    ,[]);
    useEffect(()=>{
        if(!current) return;

        const fetchProjects = async () => {
        try {
            const {data} = await API.get(`clients/${current._id}/projects`);
            setProjects(data);
        } catch (error) {
            console.error('Failed to fetch projects', error);
        }
    };
    fetchProjects();
    },[current])

    const handleClientRmv = async (id)=>{
        try {
            const res = await API.delete(`/clients/${id}`);
            setClients((perv)=>
                perv.filter(client => client._id !== id)
            );
        } catch (error) {
            console.error('Error deleting client:', error);
        } 
    }
    const handleCreateClient = async (e)=>{
        e.preventDefault();
        console.log(createName)
        if(!createContact||!createName) return;

        try {
            const res = await API.post('/clients',{
                name:createName,
                email:createContact,
                note:createNote
            });
            console.log("client creation done");
            setClients((perv)=>[...perv,res.data])
            setCreateContact('');
            setCreateName('');
            setCreateNote('');
            setCreationForm(false);
        } catch (error) {
            console.log("error during creating client: ", error)
        }
    }

    const handleUpdateClient = async(e,id)=>{
        e.preventDefault();

        try {
            const res = await API.put(`/client/${id}`,{
                name:updateName,
                email:updateContact,
                note:updateNote
            });
            console.log('Client updated!');
            setUpdateContact('');
            setUpdateName('');
            setUpdateNote('');
            setOpenEdit(false);
        } catch (error) {
            console.error('Error updating client:', error);
        }
    }
    return(
        <div className="ClientPage">
            <div className="client-list">
                <h2>CLIENTS</h2>
                <div className="client-list-scroll">
                    {clients.map((client)=>
                        <div className="client" key={client._id}><img src="./avatar.png" alt="client-icon" onClick={()=>setCurrent(client)} />{client.name}</div>
                    )}
                </div>
            </div>
            <div className="info-container">
                <div className="client-info">
                    <div className="client-projects">
                        <h1>PROJECTS</h1>
                        <h3>HYPERION</h3>
                    </div>
                    <div className="client-details">
                        <h1>INFO</h1>
                        <div className="details">
                            <h4>Full Name : {current.name}</h4>
                            <div className="CB-details">
                                <div className="contacts">
                                    <h4>{current.email}</h4>
                                </div>
                                <div className="business">
                                    <h4>bussiness info</h4>
                                </div>
                            </div>
                            <div className="notes">
                                {current.note}
                            </div>
                            <div className="invoices">
                                <h3>INVOICES</h3>
                                insert invoice grabber here
                            </div>
                        </div>
                    </div>
                </div>
                <div className="buttons">
                    <button onClick={()=>setOpenEdit(true)}>Edit Client</button>
                    <button onClick={()=>setConfirmation(true)}>Remove Client</button>
                    <button onClick={()=>setCreationForm(true)}>New Client</button>
                </div>
            </div>
            {/*Edit client modal*/}
            <Modal isOpen={openEdit} onClose={()=>setOpenEdit(false)}>
                <form onSubmit={handleUpdateClient}>
                    <h2>Edit Client</h2>
                    <input type="text" placeholder="name" onChange={(e)=>setCreateName(e.target.value)}/>
                    <input type="text" placeholder="contact" onChange={(e)=>setCreateName(e.target.value)}/>
                    <input type="text" placeholder="note" onChange={(e)=>setCreateName(e.target.value)}/>
                    <button type="submit">Save</button>
                </form>
            </Modal>
            {/*confirmation of delete modal*/}
            <Modal isOpen={confirmation} onClose={()=>setConfirmation(false)}>
                <h3>ARE YOU SURE YOU WANT TO DELETE THIS CLIENT?</h3>
                <p>this action cannot be reversed</p>
                <button onClick={()=>handleClientRmv(current._id)}>YES</button>
                <button onClick={()=>setConfirmation(false)}>NO</button>
            </Modal>
            {/*new client creation modal*/}
            <Modal isOpen={creationForm} onClose={()=>setCreationForm(false)}>
                <h2>Create New Client</h2>
                <form onSubmit={handleCreateClient}>
                    <input type="text" placeholder="Full name" onChange={(e)=>setCreateName(e.target.value)}/>
                    <input type="text" placeholder="contact info" onChange={(e)=>setCreateContact(e.target.value)}/>
                    <textarea type="text" placeholder="notes" onChange={(e)=>setCreateNote(e.target.value)}/>
                    <button type="submit">SAVE</button>
                </form>
            </Modal>

        </div>
    )
}

export default Clients;