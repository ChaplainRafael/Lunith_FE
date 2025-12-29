import { useState } from "react";
import API from '../../api/api';

const AddParticipantModal = async ({boardId,onClose}) => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAdd = async () => {
        setLoading(true)
        try {
            await API.patch(`boards/${boardId}/participants`,{email});
            onClose();
        } catch (error) {
            console.error(error);
            setError('Failed to add user. Make sure the email is correct.');            
        }finally{
            setLoading(false);
        }
    }
    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
            <div className="bg-white p-4 rounded shadow-md w-[300px]">
                <h2 className="text-lg font-semibold mb-2">Add Participant</h2>
                <input
                className="w-full border p-2 mb-2"
                placeholder="User email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <div className="flex justify-end gap-2">
                <button onClick={onClose} className="text-gray-500">Cancel</button>
                <button onClick={handleAdd} disabled={loading} className="bg-blue-600 text-white px-3 py-1 rounded">
                    {loading ? 'Adding...' : 'Add'}
                </button>
                </div>
            </div>
        </div>
    );
}

export default AddParticipantModal;