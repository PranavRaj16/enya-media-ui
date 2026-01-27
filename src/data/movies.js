// src/data/movies.js

// IMPORTANT: filenames must match EXACTLY what is inside /public/videos/shortfilms/
// const SF_BASE = "/videos";

// export const sections = [
//   {
//     title: "Recommended",
//     items: [
//       {
//         id: "m9",
//         title: "Water Melon vs Ants (Clip)",
//         duration: "10:10",
//         uploadedAt: "2026-01-21",
//         video: `${SF_BASE}/YTDown.com_YouTube_2-Minute-Timer-ANTS-vs-WATERMELON_Media_YhvLXwmCO4E_002_720p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m10",
//         title: "Pranavalaya (Clip)",
//         duration: "03:47",
//         uploadedAt: "2026-01-21",
//         video: `${SF_BASE}/YTDown.com_YouTube_Pranavalaya-8K-Video-Song-Shyam-Singha-R_Media_hovezwINQMo_001_1080p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m11",
//         title: "Nannu Dochukunduvate (Clip)",
//         duration: "03:26",
//         uploadedAt: "2026-01-21",
//         video: `${SF_BASE}/YTDown.com_YouTube_Nannu-Dochukunduvate-Colorized-Gulebakav_Media_Wf-VNOlSVI0_001_360p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m12",
//         title: "Bharatha Vedam (Clip)",
//         duration: "07:43",
//         uploadedAt: "2026-01-21",
//         video: `${SF_BASE}/YTDown.com_YouTube_Media_VcTrHobgwYM_001_720p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m13",
//         title: "Shiva Shiva Shankara (Clip)",
//         duration: "05:12",
//         uploadedAt: "2026-01-21",
//         video: `${SF_BASE}/YTDown.com_YouTube_Shiva-Shiva-Shankara-Song-Damarukam-Naga_Media_lW9RwNQTSfs_001_1080p.mp4`,
//         thumb: "",
//       },
//     ],
//   },
// ];


// // Short Films page
// export const shortFilms = [
//   {
//     id: "s1",
//     title: "Shiva Shiva Shankara(Clip)",
//     duration: "05:12",
//     uploadedAt: "2026-01-21",
//     video: `${SF_BASE}/YTDown.com_YouTube_Shiva-Shiva-Shankara-Song-Damarukam-Naga_Media_lW9RwNQTSfs_001_1080p.mp4`,
//     thumb: "",
//   },
//   {
//     id: "s2",
//     title: "Bharatha Vedam(Clip)",
//     duration: "07:43",
//     uploadedAt: "2026-01-21",
//     video: `${SF_BASE}/YTDown.com_YouTube_Media_VcTrHobgwYM_001_720p.mp4`,
//     thumb: "",
//   },
//   {
//     id: "s3",
//     title: "Nannu Dochukunduvate (Clip)",
//     duration: "03:26",
//     uploadedAt: "2026-01-21",
//     video: `${SF_BASE}/YTDown.com_YouTube_Nannu-Dochukunduvate-Colorized-Gulebakav_Media_Wf-VNOlSVI0_001_360p.mp4`,
//     thumb: "",
//   },
//   {
//     id: "s4",
//     title: "Pranavalaya (Clip)",
//     duration: "03:47",
//     uploadedAt: "2026-01-21",
//     video: `${SF_BASE}/YTDown.com_YouTube_Pranavalaya-8K-Video-Song-Shyam-Singha-R_Media_hovezwINQMo_001_1080p.mp4`,
//     thumb: "",
//   },
// ];

// // keep these exports so your other pages don’t crash
// export const movies = [
//   {
//     id: "mv1",
//     title: "Movie: Srikanth And oOha",
//     duration: "15:57",
//     thumb: "https://picsum.photos/seed/mv1/500/280.jpg",
//     uploadedAt: "2026-01-20",
//     video: `${SF_BASE}/YTDown.com_YouTube_Srikanth-And-ooha-Superhit-Movie-Part-2_Media_4l1L4M-qYQU_001_1080p.mp4`,
//   },
 
// ];

// export const rereleases = [
//   {
//     id: "r1",
//     title: "Gundamma Katha (Re-release)",
//     thumb: "https://picsum.photos/seed/r1/500/700",
//     duration: "2:45:00",
//     hero: "N.T. Rama Rao",
//     heroine: "Savitri",
//     director: "K. Kamalakara Kameswara Rao",
//     originalReleaseDate: "1962-01-31",
//     rereleaseDate: "2026-02-01",
//     genre: "Comedy / Drama",
//     video: "${SF_BASE}/YTDown.com_YouTube_Srikanth-And-ooha-Superhit-Movie-Part-2_Media_4l1L4M-qYQU_001_1080p.mp4",
//   },
// ];

// export function allMoviesFlat() {
//   return [
//     ...sections.flatMap((s) => s.items),
//     ...shortFilms,
//     ...movies,
//     ...rereleases,
//   ];
// }

// export function findMovieById(id) {
//   return allMoviesFlat().find((x) => x.id === id) || null;
// }



// src/data/movies.js

// IMPORTANT: filenames must match EXACTLY what is inside /public/videos/
// const SF_BASE = "/videos";

// export const sections = [
//   {
//     title: "Recommended",
//     items: [
//       {
//         id: "m9",
//         title: "Water Melon vs Ants (Clip)",
//         duration: "10:10",
//         uploadedAt: "2026-01-21",
//         video: `${SF_BASE}/YTDown.com_YouTube_2-Minute-Timer-ANTS-vs-WATERMELON_Media_YhvLXwmCO4E_002_720p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m10",
//         title: "Pranavalaya (Clip)",
//         duration: "03:47",
//         uploadedAt: "2026-01-21",
//         video: `${SF_BASE}/YTDown.com_YouTube_Pranavalaya-8K-Video-Song-Shyam-Singha-R_Media_hovezwINQMo_001_1080p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m11",
//         title: "Nannu Dochukunduvate (Clip)",
//         duration: "03:26",
//         uploadedAt: "2026-01-21",
//         video: `${SF_BASE}/YTDown.com_YouTube_Nannu-Dochukunduvate-Colorized-Gulebakav_Media_Wf-VNOlSVI0_001_360p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m12",
//         title: "Bharatha Vedam (Clip)",
//         duration: "07:43",
//         uploadedAt: "2026-01-21",
//         video: `${SF_BASE}/YTDown.com_YouTube_Media_VcTrHobgwYM_001_720p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m13",
//         title: "Shiva Shiva Shankara (Clip)",
//         duration: "05:12",
//         uploadedAt: "2026-01-21",
//         video: `${SF_BASE}/YTDown.com_YouTube_Shiva-Shiva-Shankara-Song-Damarukam-Naga_Media_lW9RwNQTSfs_001_1080p.mp4`,
//         thumb: "",
//       },
//     ],
//   },

//   // ✅ ADDED: Latest section (shows below Recommended)
//   {
//     title: "Latest",
//     items: [
//       {
//         id: "m13L",
//         title: "Latest: Shiva Shiva Shankara (Clip)",
//         duration: "05:12",
//         uploadedAt: "2026-01-22",
//         video: `${SF_BASE}/YTDown.com_YouTube_Shiva-Shiva-Shankara-Song-Damarukam-Naga_Media_lW9RwNQTSfs_001_1080p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m12L",
//         title: "Latest: Bharatha Vedam (Clip)",
//         duration: "07:43",
//         uploadedAt: "2026-01-22",
//         video: `${SF_BASE}/YTDown.com_YouTube_Media_VcTrHobgwYM_001_720p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m11L",
//         title: "Latest: Nannu Dochukunduvate (Clip)",
//         duration: "03:26",
//         uploadedAt: "2026-01-22",
//         video: `${SF_BASE}/YTDown.com_YouTube_Nannu-Dochukunduvate-Colorized-Gulebakav_Media_Wf-VNOlSVI0_001_360p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m10L",
//         title: "Latest: Pranavalaya (Clip)",
//         duration: "03:47",
//         uploadedAt: "2026-01-22",
//         video: `${SF_BASE}/YTDown.com_YouTube_Pranavalaya-8K-Video-Song-Shyam-Singha-R_Media_hovezwINQMo_001_1080p.mp4`,
//         thumb: "",
//       },
//       {
//         id: "m9L",
//         title: "Latest: Water Melon vs Ants (Clip)",
//         duration: "10:10",
//         uploadedAt: "2026-01-22",
//         video: `${SF_BASE}/YTDown.com_YouTube_2-Minute-Timer-ANTS-vs-WATERMELON_Media_YhvLXwmCO4E_002_720p.mp4`,
//         thumb: "",
//       },
//     ],
//   },
// ];

// // Short Films page
// export const shortFilms = [
//   {
//     id: "s1",
//     title: "Shiva Shiva Shankara (Clip)",
//     duration: "05:12",
//     uploadedAt: "2026-01-21",
//     video: `${SF_BASE}/YTDown.com_YouTube_Shiva-Shiva-Shankara-Song-Damarukam-Naga_Media_lW9RwNQTSfs_001_1080p.mp4`,
//     thumb: "",
//   },
//   {
//     id: "s2",
//     title: "Bharatha Vedam (Clip)",
//     duration: "07:43",
//     uploadedAt: "2026-01-21",
//     video: `${SF_BASE}/YTDown.com_YouTube_Media_VcTrHobgwYM_001_720p.mp4`,
//     thumb: "",
//   },
//   {
//     id: "s3",
//     title: "Nannu Dochukunduvate (Clip)",
//     duration: "03:26",
//     uploadedAt: "2026-01-21",
//     video: `${SF_BASE}/YTDown.com_YouTube_Nannu-Dochukunduvate-Colorized-Gulebakav_Media_Wf-VNOlSVI0_001_360p.mp4`,
//     thumb: "",
//   },
//   {
//     id: "s4",
//     title: "Pranavalaya (Clip)",
//     duration: "03:47",
//     uploadedAt: "2026-01-21",
//     video: `${SF_BASE}/YTDown.com_YouTube_Pranavalaya-8K-Video-Song-Shyam-Singha-R_Media_hovezwINQMo_001_1080p.mp4`,
//     thumb: "",
//   },
// ];

// // keep these exports so your other pages don’t crash
// export const movies = [
//   {
//     id: "mv1",
//     title: "Movie: Srikanth And oOha",
//     duration: "15:57",
//     thumb: "https://picsum.photos/seed/mv1/500/280.jpg",
//     uploadedAt: "2026-01-20",
//     video: `${SF_BASE}/YTDown.com_YouTube_Srikanth-And-ooha-Superhit-Movie-Part-2_Media_4l1L4M-qYQU_001_1080p.mp4`,
//   },
// ];

// export const rereleases = [
//   {
//   id: "r1",
//   title: "Gundamma Katha (Re-release)",
//   video: "/videos/xyz.mp4",
//   thumb: "/thumbs/xyz.jpg",
//   duration: "2:45:00",
//   actor: "NTR",
//   actress: "Savitri",
//   director: "K. Kamalakara Kameswara Rao",
//   originalReleaseDate: "1962-01-31",
//   rereleaseDate: "2026-02-01",
//   genre: "Comedy / Drama",
//   thumb: "/thumbs/gundamma.jpg",

// }

// ];

// export function allMoviesFlat() {
//   return [
//     ...sections.flatMap((s) => s.items),
//     ...shortFilms,
//     ...movies,
//     ...rereleases,
//   ];
// }

// export function findMovieById(id) {
//   return allMoviesFlat().find((x) => x.id === id) || null;
// }



const SF_BASE = "/videos";

export const sections = [
  {
    title: "Recommended",
    items: [
      {
        id: "m9",
        title: "Water Melon vs Ants (Clip)",
        duration: "10:10",
        uploadedAt: "2026-01-21",
        video: `${SF_BASE}/YTDown.com_YouTube_2-Minute-Timer-ANTS-vs-WATERMELON_Media_YhvLXwmCO4E_002_720p.mp4`,
        thumb: "",
      },
      {
        id: "m10",
        title: "Pranavalaya (Clip)",
        duration: "03:47",
        uploadedAt: "2026-01-21",
        video: `${SF_BASE}/YTDown.com_YouTube_Pranavalaya-8K-Video-Song-Shyam-Singha-R_Media_hovezwINQMo_001_1080p.mp4`,
        thumb: "",
      },
      {
        id: "m11",
        title: "Nannu Dochukunduvate (Clip)",
        duration: "03:26",
        uploadedAt: "2026-01-21",
        video: `${SF_BASE}/YTDown.com_YouTube_Nannu-Dochukunduvate-Colorized-Gulebakav_Media_Wf-VNOlSVI0_001_360p.mp4`,
        thumb: "",
      },
      {
        id: "m12",
        title: "Bharatha Vedam (Clip)",
        duration: "07:43",
        uploadedAt: "2026-01-21",
        video: `${SF_BASE}/YTDown.com_YouTube_Media_VcTrHobgwYM_001_720p.mp4`,
        thumb: "",
      },
      {
        id: "m13",
        title: "Shiva Shiva Shankara (Clip)",
        duration: "05:12",
        uploadedAt: "2026-01-21",
        video: `${SF_BASE}/YTDown.com_YouTube_Shiva-Shiva-Shankara-Song-Damarukam-Naga_Media_lW9RwNQTSfs_001_1080p.mp4`,
        thumb: "",
      },
    ],
  },

  // ✅ ADDED: Latest section (shows below Recommended)
  {
    title: "Latest",
    items: [
      {
        id: "m13L",
        title: "Latest: Shiva Shiva Shankara (Clip)",
        duration: "05:12",
        uploadedAt: "2026-01-22",
        video: `${SF_BASE}/YTDown.com_YouTube_Shiva-Shiva-Shankara-Song-Damarukam-Naga_Media_lW9RwNQTSfs_001_1080p.mp4`,
        thumb: "",
      },
      {
        id: "m12L",
        title: "Latest: Bharatha Vedam (Clip)",
        duration: "07:43",
        uploadedAt: "2026-01-22",
        video: `${SF_BASE}/YTDown.com_YouTube_Media_VcTrHobgwYM_001_720p.mp4`,
        thumb: "",
      },
      {
        id: "m11L",
        title: "Latest: Nannu Dochukunduvate (Clip)",
        duration: "03:26",
        uploadedAt: "2026-01-22",
        video: `${SF_BASE}/YTDown.com_YouTube_Nannu-Dochukunduvate-Colorized-Gulebakav_Media_Wf-VNOlSVI0_001_360p.mp4`,
        thumb: "",
      },
      {
        id: "m10L",
        title: "Latest: Pranavalaya (Clip)",
        duration: "03:47",
        uploadedAt: "2026-01-22",
        video: `${SF_BASE}/YTDown.com_YouTube_Pranavalaya-8K-Video-Song-Shyam-Singha-R_Media_hovezwINQMo_001_1080p.mp4`,
        thumb: "",
      },
      {
        id: "m9L",
        title: "Latest: Water Melon vs Ants (Clip)",
        duration: "10:10",
        uploadedAt: "2026-01-22",
        video: `${SF_BASE}/YTDown.com_YouTube_2-Minute-Timer-ANTS-vs-WATERMELON_Media_YhvLXwmCO4E_002_720p.mp4`,
        thumb: "",
      },
    ],
  },
];

// Short Films page
export const shortFilms = [
  {
    id: "s1",
    title: "Shiva Shiva Shankara (Clip)",
    duration: "05:12",
    uploadedAt: "2026-01-21",
    video: `${SF_BASE}/YTDown.com_YouTube_Shiva-Shiva-Shankara-Song-Damarukam-Naga_Media_lW9RwNQTSfs_001_1080p.mp4`,
    thumb: "",
  },
  {
    id: "s2",
    title: "Bharatha Vedam (Clip)",
    duration: "07:43",
    uploadedAt: "2026-01-21",
    video: `${SF_BASE}/YTDown.com_YouTube_Media_VcTrHobgwYM_001_720p.mp4`,
    thumb: "",
  },
  {
    id: "s3",
    title: "Nannu Dochukunduvate (Clip)",
    duration: "03:26",
    uploadedAt: "2026-01-21",
    video: `${SF_BASE}/YTDown.com_YouTube_Nannu-Dochukunduvate-Colorized-Gulebakav_Media_Wf-VNOlSVI0_001_360p.mp4`,
    thumb: "",
  },
  {
    id: "s4",
    title: "Pranavalaya (Clip)",
    duration: "03:47",
    uploadedAt: "2026-01-21",
    video: `${SF_BASE}/YTDown.com_YouTube_Pranavalaya-8K-Video-Song-Shyam-Singha-R_Media_hovezwINQMo_001_1080p.mp4`,
    thumb: "",
  },
];

// keep these exports so your other pages don’t crash
export const movies = [
  {
    id: "mv1",
    title: "Movie: Srikanth And oOha",
    duration: "15:57",
    thumb: "https://picsum.photos/seed/mv1/500/280.jpg",
    uploadedAt: "2026-01-20",
    video: `${SF_BASE}/YTDown.com_YouTube_Srikanth-And-ooha-Superhit-Movie-Part-2_Media_4l1L4M-qYQU_001_1080p.mp4`,
  },
];

export const rereleases = [
  {
    id: "r1",
    title: "Gundamma Katha (Re-release)",
    video: "/videos/xyz.mp4",
    thumb: "/thumbs/gundamma.jpg", // ✅ keep ONE thumb only
    duration: "2:45:00",
    actor: "NTR",
    actress: "Savitri",
    director: "K. Kamalakara Kameswara Rao",
    originalReleaseDate: "1962-01-31",
    rereleaseDate: "2026-02-01",
    genre: "Comedy / Drama",
  },
];

export function allMoviesFlat() {
  return [...sections.flatMap((s) => s.items), ...shortFilms, ...movies, ...rereleases];
}

export function findMovieById(id) {
  return allMoviesFlat().find((x) => x.id === id) || null;
}
