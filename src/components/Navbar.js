// import React, { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";

// export default function Navbar() {
//   const [solid, setSolid] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     const onScroll = () => setSolid(window.scrollY > 40);
//     window.addEventListener("scroll", onScroll);
//     onScroll();
//     return () => window.removeEventListener("scroll", onScroll);
//   }, [location.pathname]);

//   return (
//     <div className={`nx-nav ${solid ? "nx-nav--solid" : ""}`}>
//       <div className="nx-nav__left">
//         <Link className="nx-logo" to="/" style={{ cursor: "pointer" }}>
//           ENYA
//         </Link>

//         <div className="nx-nav__links">
//           <Link className="nx-link" to="/short-films">
//             Short Films
//           </Link>
//           <Link className="nx-link" to="/movies">
//             Movies
//           </Link>
//           <Link className="nx-link" to="/rerelease">
//             Rerelease
//           </Link>
//         </div>
//       </div>

//       <div className="nx-nav__right">
//         <div className="nx-search">
//           <span className="nx-ic">⌕</span>
//           <input placeholder="Search titles, people, genres" />
//         </div>
//         <button className="nx-btn nx-btn--ghost">Sign In</button>
//       </div>
//     </div>
//   );
// }




// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Navbar({ query, setQuery }) {
//   const nav = useNavigate();
//   const [solid, setSolid] = useState(false);

//   // ✅ basic auth state
//   const [isSignedIn, setIsSignedIn] = useState(
//     localStorage.getItem("enya_signed_in") === "1"
//   );

//   // ✅ dropdown
//   const [open, setOpen] = useState(false);
//   const menuRef = useRef(null);

//   useEffect(() => {
//     const onScroll = () => setSolid(window.scrollY > 20);
//     onScroll();
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // close dropdown when clicking outside
//   useEffect(() => {
//     const onDown = (e) => {
//       if (!menuRef.current) return;
//       if (!menuRef.current.contains(e.target)) setOpen(false);
//     };
//     window.addEventListener("mousedown", onDown);
//     return () => window.removeEventListener("mousedown", onDown);
//   }, []);

//   const signIn = () => {
//     localStorage.setItem("enya_signed_in", "1");
//     setIsSignedIn(true);
//     setOpen(true);
//   };

//   const signOut = () => {
//     localStorage.removeItem("enya_signed_in");
//     localStorage.removeItem("enya_profile"); // optional: clear profile data
//     setIsSignedIn(false);
//     setOpen(false);
//     nav("/"); // go home after signout
//   };

//   return (
//     <div className={`nx-nav ${solid ? "nx-nav--solid" : ""}`}>
//       <div className="nx-nav__left">
//         <div className="nx-logo" onClick={() => nav("/")} style={{ cursor: "pointer" }}>
//           ENYA
//         </div>

//         <div className="nx-nav__links">
//           <button className="nx-link" onClick={() => nav("/")}>
//             Home
//           </button>
//           <button className="nx-link" onClick={() => nav("/short-films")}>
//             Short Films
//           </button>
//         </div>
//       </div>

//       <div className="nx-nav__right">
//         <div className="nx-search">
//           <span className="nx-ic">🔎</span>
//           <input
//             value={query || ""}
//             onChange={(e) => setQuery?.(e.target.value)}
//             placeholder="Search"
//           />
//         </div>

//         {/* ✅ SIGN IN BUTTON + POPUP MENU */}
//         <div className="nx-userMenu" ref={menuRef}>
//           <button
//             className="signInBtn"
//             onClick={() => {
//               // if not signed in -> sign in, else toggle menu
//               if (!isSignedIn) signIn();
//               else setOpen((v) => !v);
//             }}
//           >
//             {isSignedIn ? "Account" : "Sign In"}
//           </button>

//           {open && (
//             <div className="nx-userDropdown">
//               <button
//                 className="nx-userItem"
//                 onClick={() => {
//                   setOpen(false);
//                   nav("/profile");
//                 }}
//               >
//                 Profile
//               </button>

//               <button className="nx-userItem nx-userItem--danger" onClick={signOut}>
//                 Sign Out
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ query, setQuery }) {
  const nav = useNavigate();
  const [solid, setSolid] = useState(false);

  // auth state
  const [isSignedIn, setIsSignedIn] = useState(
    localStorage.getItem("enya_signed_in") === "1"
  );

  // dropdown (when signed in)
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // sign-in popup
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginErr, setLoginErr] = useState("");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close dropdown when clicking outside
  useEffect(() => {
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, []);

  const getRegisteredEmail = () => {
    try {
      const p = JSON.parse(localStorage.getItem("enya_profile") || "null");
      return (p?.email || "").trim().toLowerCase();
    } catch {
      return "";
    }
  };

  const openLogin = () => {
    setLoginErr("");
    setLoginEmail("");
    setLoginOpen(true);
  };

  const doLogin = () => {
    const regEmail = getRegisteredEmail();
    const entered = loginEmail.trim().toLowerCase();

    if (!regEmail) {
      setLoginErr("No account found. Please create an account first.");
      return;
    }
    if (!entered) {
      setLoginErr("Please enter your email.");
      return;
    }
    if (entered !== regEmail) {
      setLoginErr("Email is not registered.");
      return;
    }

    localStorage.setItem("enya_signed_in", "1");
    setIsSignedIn(true);
    setLoginOpen(false);
    setMenuOpen(true);
  };

  const signOut = () => {
    localStorage.removeItem("enya_signed_in");
    setIsSignedIn(false);
    setMenuOpen(false);
    nav("/");
  };

  return (
    <div className={`nx-nav ${solid ? "nx-nav--solid" : ""}`}>
      <div className="nx-nav__left">
        <div
          className="nx-logo"
          onClick={() => nav("/")}
          style={{ cursor: "pointer" }}
        >
          ENYA
        </div>

        <div className="nx-nav__links">
  <button className="nx-link" onClick={() => nav("/")}>
    Home
  </button>

  <button className="nx-link" onClick={() => nav("/short-films")}>
    Short Films
  </button>

  {/* ✅ these go to ViewAll list pages */}
  <button className="nx-link" onClick={() => nav("/view-all/movies")}>
    Movies
  </button>

  <button className="nx-link" onClick={() => nav("/view-all/rereleases")}>
    Re-releases
  </button>
  <button className="nx-link" onClick={() => nav("/my-list")}>
  My List
</button>

</div>

      </div>

      <div className="nx-nav__right">
        <div className="nx-search">
          <span className="nx-ic">🔎</span>
          <input
            value={query || ""}
            onChange={(e) => setQuery?.(e.target.value)}
            placeholder="Search"
          />
        </div>

        {/* Account / Sign In */}
        <div className="nx-userMenu" ref={menuRef}>
          <button
            className="signInBtn"
            onClick={() => {
              if (!isSignedIn) openLogin();
              else setMenuOpen((v) => !v);
            }}
          >
            {isSignedIn ? " 👤" : "Sign In"}
          </button>

          {/* dropdown when signed in */}
          {isSignedIn && menuOpen && (
            <div className="nx-userDropdown">
              <button
                className="nx-userItem"
                onClick={() => {
                  setMenuOpen(false);
                  nav("/profile");
                }}
              >
                Profile
              </button>

              <button
                className="nx-userItem nx-userItem--danger"
                onClick={signOut}
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Login popup */}
      {loginOpen && (
        <div className="nx-authOverlay" onClick={() => setLoginOpen(false)}>
          <div
            className="nx-authModal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nx-authTitle">Sign In</div>
            <div className="nx-authSub">
              Enter your registered email to login.
            </div>

            <label className="nx-authLabel">Email</label>
            <input
              className="nx-authInput"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="you@example.com"
              type="email"
            />

            {loginErr && <div className="nx-authError">{loginErr}</div>}

            <div className="nx-authActions">
              <button className="nx-btn nx-btn--primary" onClick={doLogin}>
                Login
              </button>
              <button
                className="nx-btn nx-btn--ghost"
                onClick={() => {
                  setLoginOpen(false);
                  nav("/profile");
                }}
              >
                Create Account
              </button>
              <button
                className="nx-btn nx-btn--ghost"
                onClick={() => setLoginOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}




