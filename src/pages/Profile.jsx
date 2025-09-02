import { toast } from "react-toastify";
import API from "../api/api";
import { useEffect, useState } from "react";

const Profile = () => {
  const [user , setUser] = useState("");
  const [file, setFile] = useState(null);
  const [token , setToken] = useState("");

  function getData (){
  const userData = localStorage.getItem("username");
  const userToken = localStorage.getItem("token");
  setUser(userData);
  setToken(userToken);
  }

  useEffect(()=>{
    getData();
  })

  const urlHandler = async (e) => {
    e.preventDefault(); 

    if (!file) {
      toast.error("Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    try {
      const { data } = await API.post("/auth/post", formData, {
        headers: { 
        "Content-Type": "multipart/form-data",
         Authorization: `Bearer ${token}`,
      },
      });

      console.log(data);
      toast.success("File uploaded successfully!");
    } catch (err) {
      if (err.response) {
        toast.error(err.response.data.message);
        console.log(err.response.data.message);
      } else {
        toast.error("Something went wrong!");
        console.log(err);
      }
    }
  };

  return (
    <>
      <h1>Logged in user : {user}</h1>
      <form onSubmit={urlHandler}>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="outline-none w-1/3 hover:outline-b-indigo-800"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Send
        </button>
      </form>
    </>
  );
};

export default Profile;
