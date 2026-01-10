const API_URL = import.meta.env.VITE_API_URL;

/* ---------------- MOVIES API ---------------- */

export const movieApi = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/api/movies`);
    const data = await res.json();
    return data.map((m: any) => ({ ...m, id: m._id }));
  },

  getById: async (id: string) => {
    const res = await fetch(`${API_URL}/api/movies/${id}`);
    const data = await res.json();
    if (!data) return null;
    return { ...data, id: data._id };
  },

  getTopRated: async () => {
    const res = await fetch(`${API_URL}/api/movies/top-rated`);
    const data = await res.json();
    return data.map((m: any) => ({ ...m, id: m._id }));
  },

  getSimilar: async (id: string) => {
    const res = await fetch(`${API_URL}/api/movies/similar/${id}`);
    const data = await res.json();
    return data.map((m: any) => ({ ...m, id: m._id }));
  }
};

/* ---------------- REVIEWS API ---------------- */

export const reviewApi = {
  getByMovie: async (movieId: string) => {
    const res = await fetch(`${API_URL}/api/reviews/movie/${movieId}`);
    const data = await res.json();
    return data.map((r: any) => ({ ...r, id: r._id }));
  },

  create: async (data: any) => {
    const res = await fetch(`${API_URL}/api/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        movie: data.movieId,
        user: data.username,
        rating: data.rating,
        comment: data.content
      })
    });
    const result = await res.json();
    return { ...result, id: result._id };
  },

  delete: async (id: string) => {
    await fetch(`${API_URL}/api/reviews/${id}`, {
      method: "DELETE"
    });
  }
};

/* ---------------- AUTH API ---------------- */

export const authApi = {
  login: async (data: any) => {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  register: async (data: any) => {
    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return res.json();
  }
};


