import { useState } from "react"
import API from "../../api/api";

const CommentForm = ({onCreate,taskId})=>{
    const [comment,setComment] = useState('');
    const [loading,setLoading] = useState(false);
    const handleSubmit = async(e)=>{
        e.preventDefault();
        if (!comment.trim()) return;
        setLoading(true);

        try {
            await API.post(`/comment`,{text:comment,taskId});
            setComment('');
        } catch (error) {
            if (error.response?.status === 401) {
            alert("Session expired. Please log in again.");
            }
            console.error('Error during Comment Creation: ',error);
        }finally{
            setLoading(false);
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            <textarea 
            value={comment} 
            onChange={(e)=>setComment(e.target.value)}
            rows={2}
            placeholder="Add your comment ..." />
            <button type="submit" disabled={loading|| !comment.trim()}>
                {loading ? 'Posting...' : 'Post'}
            </button>
        </form>
    );
}

export default CommentForm;