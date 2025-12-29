// components/step.jsx
import { useState,useEffect } from "react";
import API from "../../api/api";
import { useNavigate, useParams } from "react-router-dom";

const Step = () => {
  const {id} = useParams();
  const [step,setStep] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState("");
  const [project, setProject] = useState(null)

  const navigate = useNavigate();

  useEffect(() => {
    const fetchOneStep = async () => {
      try {
        const res = await API.get(`/step/${id}`);
        setStep(res.data);
        setProject(res.data.step.project) 
        console.log(res.data) 
      } catch (error) {
        if(error.response?.status === 404){
          navigate('/404')
        }else{
        console.log("error during fetching one step:", error);
      }
      }

    }
    
    fetchOneStep();
  },[id,navigate]);


//                                     +++ step CRUD handlers +++

  const handleStepDelete = async () => {
    try {
      await API.delete(`/step/${id}`);
      navigate(`/projects/${project}`);
    } catch (error) {
      console.error("Error deleting step:", error);
    }
  };

  const handleStepEdit = async () => {
    try {
       const res = await API.put(
          `/step/${id}`,
          { title: editedTitle }
        );
      setStep(res.data)
    } catch (error) {
      console.error("Error editing step:", error);
    }
  };

  const handleSave = () => {
    handleStepEdit();
    setIsEditing(false);
  };

  console.log(step)
  if (!step || !project) {
    return <div>Loading step...</div>;
  }
  return (
    <div className="step">
      <div className="step-header">
        {isEditing ? (
          <>
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
            />
            <button onClick={handleSave}>Save</button>
            <button onClick={() => setIsEditing(false)}>Cancel</button>
          </>) : (
          <>
            <h3>{step.step.title}</h3>
                <button onClick={() => {setEditedTitle(step.step.title);
                  setIsEditing(true)}
                  }>Edit</button>
                <button onClick={() => handleStepDelete(step._id)}>Delete</button>
          </>)}
      </div>

    </div>
  );
};

export default Step;
