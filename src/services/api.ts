const API_URL = import.meta.env.VITE_API_URL;

/* ---------- helper: normalize movie ---------- */
const normalizeMovie = (m: any) => ({
  ...m,
  id: m._id,
  runtime: m.runtime ?? m.duration ?? 0,
  backdrop: m.backdrop || m.poster,
  director: m.director || "Unknown",
  cast: Array.isArray(m.cast) ? m.cast : []
});

/* ---------------- MOVIES API ---------------- */

export const movieApi = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/api/movies`);
    const data = await res.json();
    return data.map(normalizeMovie);
  },

  getById: async (id: string) => {
    const res = await fetch(`${API_URL}/api/movies/${id}`);
    const data = await res.json();
    if (!data) return null;
    return normalizeMovie(data);
  },

  getTopRated: async () => {
    const res = await fetch(`${API_URL}/api/movies/top-rated`);
    const data = await res.json();
    return data.map(normalizeMovie);
  },

  getSimilar: async (id: string) => {
    const res = await fetch(`${API_URL}/api/movies/similar/${id}`);
    const data = await res.json();
    return data.map(normalizeMovie);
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
  // 🔑 LOGIN
  login: async (data: { email: string; password: string }) => {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      throw new Error("Login failed");
    }

    return res.json();
  },

  // 📝 REGISTER
  register: async (data: { username: string; email: string; password: string }) => {
    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: data.username, // ✅ backend expects "name"
        email: data.email,
        password: data.password
      })
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Registration failed");
    }

    return res.json();
  },

  // 🔐 GET CURRENT USER
  getCurrentUser: async (token: string) => {
    const res = await fetch(`${API_URL}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!res.ok) {
      throw new Error("Unauthorized");
    }

    return res.json();
  },

  // 🚪 LOGOUT (optional for JWT)
  logout: async () => {
    const token = localStorage.getItem("reviewflix_token");
    if (!token) return;

    await fetch(`${API_URL}/api/auth/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }
};

