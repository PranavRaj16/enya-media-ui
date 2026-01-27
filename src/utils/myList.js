// const KEY = "enya_my_list";

// export function getMyListIds() {
//   try {
//     return JSON.parse(localStorage.getItem(KEY) || "[]");
//   } catch {
//     return [];
//   }
// }

// export function toggleMyList(id) {
//   const curr = getMyListIds();
//   const next = curr.includes(id) ? curr.filter((x) => x !== id) : [id, ...curr];
//   localStorage.setItem(KEY, JSON.stringify(next));
//   return next;
// }



// src/utils/myList.js


// const KEY = "enya_mylist_ids_v1";

// export function getMyListIds() {
//   try {
//     const raw = localStorage.getItem(KEY);
//     const ids = raw ? JSON.parse(raw) : [];
//     return Array.isArray(ids) ? ids : [];
//   } catch {
//     return [];
//   }
// }

// export function isInMyList(id) {
//   return getMyListIds().includes(id);
// }

// export function toggleMyList(id) {
//   const ids = getMyListIds();
//   const next = ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids];
//   localStorage.setItem(KEY, JSON.stringify(next));
//   return next;
// }

// export function clearMyList() {
//   localStorage.removeItem(KEY);
// }



// const KEY = "enya_mylist_ids";

// export function getMyListIds() {
//   try {
//     const raw = localStorage.getItem(KEY);
//     const arr = raw ? JSON.parse(raw) : [];
//     return Array.isArray(arr) ? arr : [];
//   } catch {
//     return [];
//   }
// }

// export function isInMyList(id) {
//   return getMyListIds().includes(id);
// }

// export function toggleMyList(id) {
//   const list = getMyListIds();
//   const exists = list.includes(id);

//   let next;
//   if (exists) {
//     next = list.filter((x) => x !== id);
//   } else {
//     // ✅ add only once
//     next = [id, ...list.filter((x) => x !== id)];
//   }

//   localStorage.setItem(KEY, JSON.stringify(next));
//   return next;
// }


const KEY = "enya_mylist_ids";

export function getMyListIds() {
  try {
    const raw = localStorage.getItem(KEY);
    const arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) return [];
    // ✅ dedupe
    return Array.from(new Set(arr.map(String)));
  } catch {
    return [];
  }
}

export function isInMyList(id) {
  const set = new Set(getMyListIds());
  return set.has(String(id));
}

export function toggleMyList(id) {
  const key = String(id);
  const set = new Set(getMyListIds());

  if (set.has(key)) set.delete(key);
  else set.add(key);

  const next = Array.from(set);
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function clearMyList() {
  localStorage.removeItem(KEY);
}
