const data = await response.json();
if (!response.ok) throw new Error(data.message || "Signup failed");

// Store user + JWT
localStorage.setItem(
  "user",
  JSON.stringify({
    name: data.user?.name || formData.name,
    email: data.user?.email || formData.email,
    role: activeRole,
    _id: data.user?._id,
    token: data.token // <-- save JWT for protected API calls
  })
);