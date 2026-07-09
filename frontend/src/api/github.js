const API = "http://127.0.0.1:8000";

export async function getGithubProfile(username) {

    const response = await fetch(`${API}/github/${username}`);

    if (!response.ok) {
        throw new Error("User not found");
    }

    return response.json();
}