import { useEffect } from "react"
import "./OverlayModal.css"


const Modal = ({isOpen, onClose, children})=>{
    useEffect(()=>{
        if(!isOpen) return;
        const handleEscape = (e)=>{
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown",handleEscape);
        return ()=> window.removeEventListener("keydown",handleEscape);
    },[isOpen,onClose]);

    if(!isOpen) return null;

    return(
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
};

export default Modal;