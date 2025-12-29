import axios from "axios";
import { useState } from "react";

const UpdateUserRole= async (user,token,onRoleUpdated) => {
    const [role,setRole] = useState(user.role);

    const handleChange = async (e) => {
        const newRole = e.target.value;
        setRole(newRole);

        try {
            const res= await axios.patch(`users/${user.id}/role`,{role:newRole});
            onRoleUpdated?.(res.data.user);
            alert(`✅ Role updated to ${newRole}`);
        } catch (err) {
            console.error('Failed to update role:', err);
            alert('❌ Error updating role');
        }
    }
    return (
        <select value={role} onChange={handleChange}>
            <option value="user">User</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
        </select>
  );
}

export default UpdateUserRole;