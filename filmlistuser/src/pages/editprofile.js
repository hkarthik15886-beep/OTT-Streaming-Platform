import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/editprofile.css";

function EditProfile() {

    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [phoneNo, setPhoneNo] = useState("");
    const [email, setEmail] = useState("");
    const [profileImage, setProfileImage] = useState(null);
    const [preview, setPreview] = useState("");

    useEffect(() => {
        getProfile();
    }, []);

    const getProfile = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://127.0.0.1:8000/api/profile/",
                {
                    headers: {
                        "Authorization": `Token ${token}`
                    }
                }
            );

            const data = await response.json();

            if (data.success) {

                setFullName(data.profile.full_name);
                setPhoneNo(data.profile.phone_no);
                setEmail(localStorage.getItem("email"));

                if (data.profile.profile_image) {
                    setPreview(
                        `http://127.0.0.1:8000${data.profile.profile_image}`
                    );
                }

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.log(error);

        }

    };

    const saveProfile = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            const formData = new FormData();

            formData.append("full_name", fullName);
            formData.append("phone_no", phoneNo);

            if (profileImage) {
                formData.append("profile_image", profileImage);
            }

            const response = await fetch(
                "http://127.0.0.1:8000/api/profile/edit/",
                {
                    method: "PUT",
                    headers: {
                        "Authorization": `Token ${token}`
                    },
                    body: formData
                }
            );

            const data = await response.json();

            alert(data.message);

            if (data.success) {

                navigate("/profile");

            }

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="edit-profile-card">

            <h2>✏️ Edit Profile</h2>

            <div className="profile-image-section">

                <img
                    src={
                        preview
                            ? preview
                            : "https://via.placeholder.com/120"
                    }
                    alt="Profile"
                    className="profile-image"
                />

                <input
                    type="file"
                    onChange={(e) => {

                        setProfileImage(e.target.files[0]);

                        setPreview(
                            URL.createObjectURL(e.target.files[0])
                        );

                    }}
                />

            </div>

            <form onSubmit={saveProfile}>

                <div className="input-group">

                    <label>Full Name</label>

                    <input
                        type="text"
                        value={fullName}
                        onChange={(e) =>
                            setFullName(e.target.value)
                        }
                    />

                </div>

                <div className="input-group">

                    <label>Email</label>

                    <input
                        type="email"
                        value={email}
                        readOnly
                    />

                </div>

                <div className="input-group">

                    <label>Phone Number</label>

                    <input
                        type="text"
                        value={phoneNo}
                        onChange={(e) =>
                            setPhoneNo(e.target.value)
                        }
                    />

                </div>

                <button
                    type="submit"
                    className="save-btn"
                >
                    Save Changes
                </button>

            </form>

        </div>

    );

}

export default EditProfile;