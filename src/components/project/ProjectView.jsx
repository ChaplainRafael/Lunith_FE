import { useState, useEffect } from "react";
import API from "../../api/api";
import { useParams,Link, useNavigate } from "react-router-dom";
import StepForm from "../step/StepForm";
import '../../style/ProjectView.css'

const ProjectView = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [steps,setSteps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await API.get(`/projects/${id}`);
        setProject(res.data);
      } catch (error) {
        if(error.response?.status === 404){
          navigate('/404')
        }else{
          console.log("error while fetching project:",error)
        }
      }
    };

    const fetchSteps =async () => {
      try {
        const res = await API.get(`step/project/${id}`);
        setSteps(res.data);
      } catch (error) {
        console.error("Error fetching steps:", error);
      }
    }

    fetchProjects();
    fetchSteps();
  }, [id,navigate]);

  const handleProjectDelete = async(id) => {
    try {
      const res = await API.delete(`projects/${id}`);
      alert(res.data.message);
      navigate("/projects");
    } catch (error) {
      console.log("Error during project deletion:",error)
    }
  }
  

  const handleStepCreation = (newStep) => {
    setSteps(prev => [...prev, newStep]);
  };

  if (!project) return <div>Loading Project...</div>;

  return (
    <div className="project-container">
      <h1>{project.title}</h1>
      <p>{project.description}</p>

      <button onClick={() => handleProjectDelete(project._id)}>Delete Project</button>

      <StepForm project={project._id} onStepCreated={handleStepCreation} />

      <div className="steps">
        <h3>Steps:</h3>
        {steps?.length > 0 ? (
          steps.map((step) => (
            <div key={step._id} className="step-item">
              <Link to={`/step/${step._id}`}>
                {step.title}
              </Link>
            </div>
          ))
        ) : (
          <p>No steps yet.</p>
        )}
      </div>
    </div>
  );
};

export default ProjectView;
