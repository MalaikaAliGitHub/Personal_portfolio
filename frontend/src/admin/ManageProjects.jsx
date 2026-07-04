import { useState, useEffect } from "react";
import axios from "axios";

function ManageProjects() {

  const [projects, setProjects] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [liveLink, setLiveLink] = useState("");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = () => {
    axios
      .get("http://localhost:5000/api/projects")
      .then((res) => setProjects(res.data))
      .catch((err) => console.log(err));
  };

  const addProject = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:5000/api/projects", {
        title,
        description,
        techStack,
        githubLink,
        liveLink,
      })
      .then(() => {
        fetchProjects();

        setTitle("");
        setDescription("");
        setTechStack("");
        setGithubLink("");
        setLiveLink("");
      })
      .catch((err) => console.log(err));
  };

  const deleteProject = (id) => {
    axios
      .delete(`http://localhost:5000/api/projects/${id}`)
      .then(() => fetchProjects())
      .catch((err) => console.log(err));
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">

      <h1 className="text-4xl font-bold text-cyan-400 mb-6">
        Manage Projects
      </h1>

      {/* FORM */}
      <form
        onSubmit={addProject}
        className="bg-gray-900 p-6 rounded-xl mb-10"
      >
        <div className="grid gap-4">

          <input value={title} onChange={(e)=>setTitle(e.target.value)}
            placeholder="Title"
            className="p-2 bg-gray-800 rounded"/>

          <input value={description} onChange={(e)=>setDescription(e.target.value)}
            placeholder="Description"
            className="p-2 bg-gray-800 rounded"/>

          <input value={techStack} onChange={(e)=>setTechStack(e.target.value)}
            placeholder="Tech Stack"
            className="p-2 bg-gray-800 rounded"/>

          <input value={githubLink} onChange={(e)=>setGithubLink(e.target.value)}
            placeholder="GitHub Link"
            className="p-2 bg-gray-800 rounded"/>

          <input value={liveLink} onChange={(e)=>setLiveLink(e.target.value)}
            placeholder="Live Link"
            className="p-2 bg-gray-800 rounded"/>

          <button className="bg-cyan-500 p-2 rounded text-black font-bold">
            Add Project
          </button>

        </div>
      </form>

      {/* LIST */}
      <div className="grid gap-4">

        {projects.map((p)=>(
          <div key={p._id} className="bg-gray-900 p-4 rounded flex justify-between">

            <div>
              <h2 className="text-cyan-400 font-bold">{p.title}</h2>
              <p className="text-gray-400">{p.description}</p>
            </div>

            <button
              onClick={()=>deleteProject(p._id)}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ManageProjects;