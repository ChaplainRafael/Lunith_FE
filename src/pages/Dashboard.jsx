import React, { useState } from 'react';
import './dash.css'
import Home from './Home';
import Clients from './Clients';
import Finances from './Finances';
import Settings from './Settings';
import ProjectsPage from '../projects/ProjectsPage'

export default function Dashboard() {
    const [page, setPage] = useState("home");
    
    const views = {
        home: <Home/>,
        projects: <ProjectsPage/>,
        clients: <Clients/>,
        finances: <Finances/>,
        settings: <Settings/>,
    }

    return (
        <div className="dashboard-wrapper">
            <div className="top-btns">
                <div className="page-btns">
                    <button
                        onClick={() => setPage('home')}
                        className={page === 'home' ? 'active' : ''}>
                        HOME
                    </button>
                    <button
                        onClick={() => setPage('projects')}
                        className={page === 'projects' ? 'active' : ''}>
                        PROJECTS
                    </button>
                    <button
                        onClick={() => setPage('clients')}
                        className={page === 'clients' ? 'active' : ''}>
                        CLIENTS
                    </button>
                    <button
                        onClick={() => setPage('finances')}
                        className={page === 'finances' ? 'active' : ''}>
                        FINANCES
                    </button>
                    </div>
                <button onClick={() =>setPage('settings')}>settings</button>
            </div>
            <div className="main">
                {views[page]??<h1>How did you even get here???</h1>}
            </div>
        </div>
    );
}