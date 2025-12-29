import { useState } from "react";
import API from "../../api/api";


const StepForm = ({project,onStepCreated})=>{
    const [title,setTitle] = useState('');
    const [description,setDescription] = useState('');
    const [posting,setPosting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return ;
        try {
            setPosting(true);
            const res = await API.post('/step',{
            title,
            description,
            project
        });
        onStepCreated(res.data.step);
        setTitle('');
        setDescription('');
        setPosting(false);
        } catch (error) {
            if(error.response?.status === 409){
                alert(error.response?.data?.message || 'Duplicate Title!');
            }else{
                console.error('error during creating project:', error)
            }
        }
    };
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="step title" value={title} onChange={(e)=>setTitle(e.target.value)} />
            <input type="text" placeholder="step description" value={description} onChange={(e)=>setDescription(e.target.value)} />
            <button type="submit" disabled={posting|| !title.trim()}>Add step</button>
        </form>
    );
};

export default StepForm;