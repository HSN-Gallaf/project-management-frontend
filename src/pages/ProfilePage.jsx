import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { updateUser, getAllUsers } from "../services/authService";
import "./ProfilePage.css";

function ProfilePage() {
  const { user, setUser } = useAuth();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [imageError, setImageError] = useState("");
  const [formData, setFormData] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    username: user.username,
    profileImage: user.profileImage,
  });

  useEffect(() => {
    async function loadImage() {
      try {
        const users = await getAllUsers();
        const me = users.find((oneUser) => oneUser._id === user._id);
        if (me && me.profileImage) {
          setUser({ ...user, profileImage: me.profileImage });
          setFormData((oldData) => ({
            ...oldData,
            profileImage: me.profileImage,
          }));
        }
      } catch (err) {
        setImageError(err?.response?.data?.message);
      }
    }
    loadImage();
  }, []);

  function handleChange(event) {
    setError("");
    setMessage("");
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const updatedUser = await updateUser(user._id, formData);
      setUser({ ...user, ...updatedUser });
      setMessage("Your details were saved.");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  async function saveImage(profileImage) {
    try {
      const updatedUser = await updateUser(user._id, {
        ...formData,
        profileImage,
      });
      setUser({ ...user, ...updatedUser });
      setFormData({ ...formData, profileImage });
      setImageError("");
    } catch (err) {
      setImageError(err?.response?.data?.message);
    }
  }

  function handleImageChange(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Please choose an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        // make the image a small 256x256 square so it is saved easily
        const canvas = document.createElement("canvas");
        canvas.width = 256;
        canvas.height = 256;
        const size = Math.min(image.width, image.height);
        const x = (image.width - size) / 2;
        const y = (image.height - size) / 2;
        canvas
          .getContext("2d")
          .drawImage(image, x, y, size, size, 0, 0, 256, 256);
        saveImage(canvas.toDataURL("image/jpeg", 0.8));
      };
      image.onerror = () => setImageError("This image could not be read");
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  return (
    <main className="container page">
      <div className="page-header">
        <div>
          <h1>My profile</h1>
          <p>Manage your personal details and profile image</p>
        </div>
      </div>

      <div className="profile-layout">
        <section className="card profile-photo-card">
          {user.profileImage ? (
            <img
              className="avatar avatar-big profile-photo"
              src={user.profileImage}
              alt="Profile"
            />
          ) : (
            <span className="avatar avatar-big">
              {user.firstName[0]}
              {user.lastName[0]}
            </span>
          )}
          <h2>
            {user.firstName} {user.lastName}
          </h2>
          <p className="profile-email">{user.username}</p>
          <span className="profile-role">{user.role}</span>

          <div className="profile-photo-actions">
            <label className="btn btn-small">
              Change photo
              <input
                className="profile-hidden"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </label>
            {user.profileImage ? (
              <button
                className="btn btn-small btn-danger"
                onClick={() => saveImage("")}
              >
                Remove
              </button>
            ) : null}
          </div>
          {imageError ? <p className="error">{imageError}</p> : null}
        </section>
        <div className="profile-forms">
          <form className="card form" onSubmit={handleSubmit}>
            <h2>Personal details</h2>
            <p className="error">{error}</p>
            {message ? <p className="success">{message}</p> : null}
            <div className="form-row">
              <div className="field">
                <label htmlFor="firstName">First name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="lastName">Last name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="username">Email</label>
              <input
                type="email"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-actions">
              <button className="btn btn-primary">Save changes</button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default ProfilePage;