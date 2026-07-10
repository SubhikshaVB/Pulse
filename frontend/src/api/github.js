const API = "https://pulse-5myc.onrender.com";

export async function getGithubProfile(username) {

    const response = await fetch(`${API}/github/${username}`);

    if (!response.ok) {
        throw new Error("User not found");
    }

    return response.json();
}