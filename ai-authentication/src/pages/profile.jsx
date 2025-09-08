import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ✅ Same avatar set
const avatars = [
  "https://api.dicebear.com/7.x/bottts/svg?seed=avatar1",
  "https://api.dicebear.com/7.x/bottts/svg?seed=avatar2",
  "https://api.dicebear.com/7.x/bottts/svg?seed=avatar3",
  "https://api.dicebear.com/7.x/bottts/svg?seed=avatar4",
  "https://api.dicebear.com/7.x/bottts/svg?seed=avatar5",
  "https://api.dicebear.com/7.x/bottts/svg?seed=avatar6",
];

function Profile() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [selectedAvatar, setSelectedAvatar] = useState(
    storedUser?.avatar || avatars[0]
  );

  const handleSave = () => {
    if (storedUser) {
      const updatedUser = { ...storedUser, avatar: selectedAvatar };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      alert("✅ Avatar updated!");
      navigate("/dashboard");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-[500px]">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Choose Your Avatar
        </h2>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {avatars.map((avatar, index) => (
            <img
              key={index}
              src={avatar}
              alt="avatar option"
              className={`w-24 h-24 rounded-full cursor-pointer border-4 ${
                selectedAvatar === avatar
                  ? "border-blue-500"
                  : "border-transparent"
              }`}
              onClick={() => setSelectedAvatar(avatar)}
            />
          ))}
        </div>

        <button
          onClick={handleSave}
          className="bg-green-600 hover:bg-green-700 p-2 rounded w-full font-semibold"
        >
          Save Avatar
        </button>
      </div>
    </div>
  );
}

export default Profile;
