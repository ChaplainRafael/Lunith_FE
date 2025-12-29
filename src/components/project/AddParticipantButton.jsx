import { useState } from "react";
import AddParticipantModal from "./addParticipantmodal";

const AddParticipantButton = ({boardId}) => {
    const [open,setOpen] = useState(false);

    return(
        <>
            <button
                onClick={() => setOpen(true)}
                className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
            >
                + Add Participant
            </button>
            {open && (
                <AddParticipantModal boardId={boardId} onClose={() => setOpen(false)} />
            )}
        </>
    )
}

export default AddParticipantButton;