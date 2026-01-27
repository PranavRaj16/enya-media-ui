// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";

// export default function Profile() {
//   const nav = useNavigate();
//   const [profile, setProfile] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("enya_profile") || "null");
//     } catch {
//       return null;
//     }
//   });

//   const [name, setName] = useState(profile?.name || "");
//   const [email, setEmail] = useState(profile?.email || "");

//   useEffect(() => {
//     const signed = localStorage.getItem("enya_signed_in") === "1";
//     if (!signed) nav("/");
//   }, [nav]);

//   const save = () => {
//     const data = { name: name.trim(), email: email.trim() };
//     localStorage.setItem("enya_profile", JSON.stringify(data));
//     setProfile(data);
//   };

//   return (
//     <div className="nx-app">
//       <Navbar />

//       <div className="nx-profilePage">
//         <div className="nx-profileCard">
//           <div className="nx-profileTitle">Profile</div>
//           <div className="nx-profileSub">Create Account</div>

//           <div className="nx-profileForm">
//             <label className="nx-profileLabel">Name</label>
//             <input
//               className="nx-profileInput"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Your name"
//             />

//             <label className="nx-profileLabel">Email</label>
//             <input
//               className="nx-profileInput"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="you@example.com"
//             />

//             <div className="nx-profileActions">
//               <button className="nx-btn nx-btn--primary" onClick={save}>
//                 Save
//               </button>
//               <button className="nx-btn nx-btn--ghost" onClick={() => nav(-1)}>
//                 Back
//               </button>
//             </div>

//             {profile && (
//               <div className="nx-profileSaved">
//                 <b>Saved:</b> {profile.name || "-"} {profile.email ? `(${profile.email})` : ""}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Profile() {
  const nav = useNavigate();

  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("enya_profile") || "null");
    } catch {
      return null;
    }
  });

  const [name, setName] = useState(saved?.name || "");
  const [email, setEmail] = useState(saved?.email || "");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    setMsg("");
  }, [name, email]);

  const save = () => {
    const e = email.trim().toLowerCase();
    if (!e) {
      setMsg("Email is required to create an account.");
      return;
    }
    const data = { name: name.trim(), email: e };
    localStorage.setItem("enya_profile", JSON.stringify(data));
    setSaved(data);
    setMsg("Account created successfully. Now you can Sign In.");
  };

  return (
    <div className="nx-app">
      <Navbar />

      <div className="nx-profilePage">
        <div className="nx-profileCard">
          <div className="nx-profileTitle">Profile</div>
          <div className="nx-profileSub">Create Account</div>

          <div className="nx-profileForm">
            <label className="nx-profileLabel">Name</label>
            <input
              className="nx-profileInput"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />

            <label className="nx-profileLabel">Email (required)</label>
            <input
              className="nx-profileInput"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              type="email"
            />

            <div className="nx-profileActions">
              <button className="nx-btn nx-btn--primary" onClick={save}>
                Create Account
              </button>
              <button className="nx-btn nx-btn--ghost" onClick={() => nav(-1)}>
                Back
              </button>
            </div>

            {msg && <div className="nx-profileMsg">{msg}</div>}

            {saved && (
              <div className="nx-profileSaved">
                <b>Registered:</b> {saved.name || "-"}{" "}
                {saved.email ? `(${saved.email})` : ""}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
