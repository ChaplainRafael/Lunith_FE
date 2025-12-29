import { useContext, useEffect, useState } from "react";
import API from "../api/api";
import {AuthContext} from '../context/AuthContext';
import { useNavigate } from "react-router-dom";
import './ProjectPage.css'
import Modal from "../components/changelings/OverlayModal";

const ProjectsPage = ()=>{
    const {user} = useContext(AuthContext);
    const [projects,setProjects]= useState([]);
    const [newTitle,setNewTitle] = useState('');
    const [activeProject,setActiveProject] = useState([]);
    const [newDescription,setNewDescription] = useState('');
    const [showForm, setShowForm] = useState(false);
    const navigate = useNavigate();
    
    useEffect(()=>{
        const fetchedProjects = async () => {
            try {
                const res = await API.get('/projects');
                console.log(res)
                setProjects(res.data);
            } catch (error) {
                if (error.response?.status === 401) {
                    navigate("/login");
                } else {
                    console.error("error during fetching projects: ", error);
                }
            }
        };
        fetchedProjects();
    },[navigate]);
// see project
    const handleProjectClick = async (id)=>{
        try {
          const res = await API.get(`projects/${id}`);
          console.log(res.data)
          setActiveProject(res.data);
        } catch (error) {
          console.log("error During fetching single project : ", error)
        }
    };
// make project
    const handleProjectCreation = async(e)=>{
        e.preventDefault();
        
        if(!newTitle) return;
        try {
            const res = await API.post('/projects',{
                title:newTitle,
                description:newDescription,
            });
            setProjects((prev)=>[...prev,res.data.project]);
            setNewTitle('');
            setNewDescription('');
            setShowForm(false)
        } catch (error) {
            if(error.response?.status === 409){
                alert(error.response?.data?.message || 'Duplicate Title!');
            }else{
                console.error('error during creating project:', error)
            }
        }

    }
    
    if (!user) return <div>Loading...</div>; // or null, or a spinner

return (
  <div className="projects-page">
    {/* project list */}
    <div className="projects-list">
    <h2>PROJECTS</h2>
    <ul className="projects-ul">
      
      {projects.map((project) => (
        <li onClick={() => handleProjectClick(project._id)} key={project._id} className="project-item">
          <span>{project.title}</span>
        </li>
      ))}
    </ul>
    <button onClick={()=>{setShowForm(true)}}>NEW PROJECT</button>
    </div>
    <div className="active-project">
      {activeProject.title||"SELECTED PROJECT"}
    </div>

    <div className="project-details">
      <div className="steps">
        {activeProject?.steps?.map((step,index)=>(
          <div className="step" key={step._id}>
          <img src="done.png" alt="" />
          <div className="status">{step.status}</div>
          <h3>{step.name}</h3>
          <div className="step-tag">{index + 1}</div>
        </div>
        ))}

      </div>
      <div className="project-info">
        <h2>INFO</h2>
        <p>{activeProject.description}</p>
      </div>
    </div>
      {/* project creation */}
    <Modal isOpen={showForm} onClose={()=>setShowForm(false)}>
      <h2>Create Project</h2>

      <form className="project-form" onSubmit={handleProjectCreation}>
            <input
              type="text"
              placeholder="Project Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />

            <input
              type="text"
              placeholder="Description"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
            />

            <button type="submit">Create</button>
      </form>
    </Modal>
  </div>
);

};

export default ProjectsPage;