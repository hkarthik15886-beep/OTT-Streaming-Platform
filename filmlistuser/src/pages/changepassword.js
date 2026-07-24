import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/changepassword.css";

function ChangePassword() {

    const navigate = useNavigate();

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const updatePassword = async () => {

        if (oldPassword === "" || newPassword === "" || confirmPassword === "") {
            alert("Please fill all fields");
            return;
        }

        if (newPassword !== confirmPassword) {
            alert("New passwords do not match");
            return;
        }

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://127.0.0.1:8000/api/changepassword/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Token ${token}`
                    },
                    body: JSON.stringify({
                        old_password: oldPassword,
                        new_password: newPassword
                    })
                }
            );

            const data = await response.json();

            alert(data.message);

            if (data.success) {

                // Optional: Clear form
                setOldPassword("");
                setNewPassword("");
                setConfirmPassword("");

                // Go back to profile page
                navigate("/profile");
            }

        } catch (error) {

            console.log(error);
            alert("Something went wrong.");

        }

    };

    return (

        <div className="password-card">

            <h2>🔒 Change Password</h2>

            <input
                type="password"
                placeholder="Current Password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
            />

            <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
            />

            <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button onClick={updatePassword}>
                Update Password
            </button>

        </div>

    );
}

export default ChangePassword;