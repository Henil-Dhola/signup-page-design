
export async function signupUser(data: any) {
  try {
    const response = await fetch("https://atologistinfotech.com/api/register.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    return await response.json();
  } catch (error) {
    console.error("Signup API Error:", error);
  }
}
