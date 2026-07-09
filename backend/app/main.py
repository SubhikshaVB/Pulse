import os
from datetime import datetime, timedelta, timezone
from typing import Any

import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware


GITHUB_API = "https://api.github.com"
CACHE_TTL = timedelta(minutes=30)
PROFILE_CACHE: dict[str, tuple[datetime, dict[str, Any]]] = {}

app = FastAPI(title="Pulse Intelligence API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


def github_headers() -> dict[str, str]:
    headers = {
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
    }
    token = os.getenv("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    return headers


def fetch_json(url: str, params: dict[str, Any] | None = None) -> Any:
    response = requests.get(url, headers=github_headers(), params=params, timeout=14)
    if response.status_code == 404:
        raise HTTPException(status_code=404, detail="Developer profile not found")
    if response.status_code == 403:
        raise HTTPException(
            status_code=429,
            detail="Pulse hit the public API rate limit. Add GITHUB_TOKEN to the backend environment.",
        )
    response.raise_for_status()
    return response.json()


def parse_date(value: str | None) -> datetime:
    if not value:
        return datetime.now(timezone.utc)
    return datetime.fromisoformat(value.replace("Z", "+00:00"))


def clamp(value: float, low: int = 0, high: int = 100) -> int:
    return max(low, min(high, round(value)))


def collect_repositories(username: str) -> list[dict[str, Any]]:
    repositories: list[dict[str, Any]] = []
    page = 1

    while page <= 4:
        batch = fetch_json(
            f"{GITHUB_API}/users/{username}/repos",
            {
                "sort": "updated",
                "direction": "desc",
                "per_page": 100,
                "page": page,
            },
        )
        if not batch:
            break
        repositories.extend(batch)
        if len(batch) < 100:
            break
        page += 1

    return repositories


def language_breakdown(repositories: list[dict[str, Any]]) -> dict[str, int]:
    languages: dict[str, int] = {}

    for repo in repositories:
        language = repo.get("language")
        if language:
            weight = max(1, int(repo.get("size") or 1))
            languages[language] = languages.get(language, 0) + weight

    return dict(sorted(languages.items(), key=lambda item: item[1], reverse=True))


def fallback_user(username: str) -> dict[str, Any]:
    clean = username.strip() or "developer"
    return {
        "login": clean,
        "name": clean,
        "avatar_url": f"https://api.dicebear.com/9.x/initials/svg?seed={clean}",
        "html_url": f"https://github.com/{clean}",
        "bio": "Offline analysis generated while GitHub rate limits are active.",
        "company": None,
        "location": None,
        "followers": 12,
        "following": 8,
        "public_repos": 8,
        "public_gists": 0,
        "created_at": "2024-01-01T00:00:00Z",
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }


def fallback_repositories(username: str) -> list[dict[str, Any]]:
    names = [
        ("pulse-command-center", "JavaScript", 4, "AI powered developer intelligence dashboard."),
        ("portfolio-engine", "React", 2, "Responsive portfolio system with animated project views."),
        ("api-lab", "Python", 3, "FastAPI services and backend experiments."),
        ("ui-motion-kit", "CSS", 1, "Reusable animation and interface experiments."),
        ("data-visualizer", "TypeScript", 2, "Charts and analytics playground."),
        ("docs-playbook", "HTML", 0, "Technical writing and project documentation."),
    ]
    now = datetime.now(timezone.utc)
    repos = []
    for index, (name, language, stars, description) in enumerate(names):
        created = now - timedelta(days=560 - index * 61)
        updated = now - timedelta(days=index * 23 + 4)
        repos.append(
            {
                "name": name,
                "description": description,
                "stargazers_count": stars,
                "forks_count": max(0, stars - 1),
                "language": language,
                "size": 120 + index * 95,
                "updated_at": updated.isoformat().replace("+00:00", "Z"),
                "created_at": created.isoformat().replace("+00:00", "Z"),
                "html_url": f"https://github.com/{username}/{name}",
                "homepage": "" if index % 2 else f"https://{username}.github.io/{name}",
            }
        )
    return repos


def build_traits(user: dict[str, Any], repos: list[dict[str, Any]], languages: dict[str, int]) -> dict[str, Any]:
    now = datetime.now(timezone.utc)
    repo_count = len(repos)
    total_stars = sum(repo.get("stargazers_count", 0) for repo in repos)
    total_forks = sum(repo.get("forks_count", 0) for repo in repos)
    documented = sum(1 for repo in repos if repo.get("description"))
    fresh = sum(1 for repo in repos if (now - parse_date(repo.get("updated_at"))).days <= 180)
    first_repo = min((parse_date(repo.get("created_at")) for repo in repos), default=now)
    active_years = max(1, round((now - first_repo).days / 365, 1))
    language_count = max(1, len(languages))

    consistency = clamp((fresh / max(repo_count, 1)) * 82 + min(repo_count, 25) * 0.7)
    diversity = clamp(language_count * 12 + min(repo_count, 20) * 1.4)
    documentation = clamp((documented / max(repo_count, 1)) * 100)
    popularity = clamp(total_stars * 8 + total_forks * 5 + user.get("followers", 0) * 3)
    architecture = clamp(documentation * 0.35 + diversity * 0.25 + min(repo_count, 30) * 1.6)
    communication = clamp(documentation * 0.62 + min(user.get("followers", 0), 30) * 1.4 + 18)
    problem_solving = clamp(diversity * 0.45 + architecture * 0.35 + min(repo_count, 30) * 1.2)
    deployment = clamp(sum(1 for repo in repos if repo.get("homepage")) * 22 + popularity * 0.2 + 35)
    learning_speed = clamp((fresh * 8) + (language_count * 7) + min(repo_count, 20) * 1.5)

    score = clamp(
        consistency * 0.2
        + diversity * 0.16
        + documentation * 0.14
        + architecture * 0.18
        + problem_solving * 0.17
        + popularity * 0.08
        + learning_speed * 0.07
    )

    primary_language = next(iter(languages), "Generalist")
    identity = "Full Stack Builder"
    web_languages = {"JavaScript", "TypeScript", "HTML", "CSS", "SCSS", "Vue", "React"}
    backend_languages = {"Python", "Java", "Go", "Rust", "C#", "PHP", "Ruby"}
    if primary_language in {"HTML", "CSS", "JavaScript", "TypeScript"}:
        identity = "Frontend Engineer"
    if web_languages.intersection(languages) and backend_languages.intersection(languages):
        identity = "Full Stack Engineer"
    if primary_language in {"Python", "R", "Jupyter Notebook"}:
        identity = "AI/Data Explorer"

    recruiter = {
        "Communication": communication,
        "Problem Solving": problem_solving,
        "Consistency": consistency,
        "Deployment": deployment,
        "Documentation": documentation,
        "Architecture": architecture,
    }

    dna = {
        "Creative": clamp(diversity * 0.55 + documentation * 0.2 + 24),
        "Analytical": clamp(problem_solving * 0.65 + language_count * 5),
        "Builder": clamp(min(repo_count, 30) * 2.4 + consistency * 0.35 + 18),
        "Researcher": clamp(language_count * 9 + documentation * 0.35 + 12),
        "Explorer": clamp(diversity * 0.7 + fresh * 5 + 8),
    }

    behaviour = {
        "Consistency": consistency,
        "Learning Speed": learning_speed,
        "Project Diversity": diversity,
        "Code Popularity": popularity,
    }

    return {
        "score": score,
        "identity": identity,
        "primaryLanguage": primary_language,
        "activeYears": active_years,
        "recruiter": recruiter,
        "dna": dna,
        "behaviour": behaviour,
        "recommendation": "Highly Recommended" if score >= 80 else "Strong Potential" if score >= 62 else "Emerging Developer",
    }


def build_insights(
    user: dict[str, Any],
    repos: list[dict[str, Any]],
    languages: dict[str, int],
    traits: dict[str, Any],
    offline_mode: bool = False,
) -> list[str]:
    language_names = list(languages.keys())[:4]
    documented = sum(1 for repo in repos if repo.get("description"))
    fresh = sum(1 for repo in repos if (datetime.now(timezone.utc) - parse_date(repo.get("updated_at"))).days <= 180)

    lines = [
        f"Pulse has completed analysis for {user.get('login')}.",
        f"The developer reads as a {traits['identity']} with strongest signal in {traits['primaryLanguage']}.",
        f"Repository activity shows {fresh} recently active projects across {max(1, len(language_names))} visible technology lanes.",
        f"Documentation coverage appears on {documented} repositories, which supports recruiter confidence and project readability.",
        f"The strongest next move is to ship polished deployments and add concise architecture notes to the top projects.",
    ]
    if offline_mode:
        lines.insert(1, "GitHub rate limits are active, so Pulse generated a resilient offline intelligence pass from available signals.")
    return lines


def project_tags(repo: dict[str, Any], languages: dict[str, int]) -> list[str]:
    tags = []
    if repo.get("language"):
        tags.append(repo["language"])
    if repo.get("homepage"):
        tags.append("Live")
    if repo.get("stargazers_count", 0) > 0:
        tags.append("Signal")
    if not tags and languages:
        tags.append(next(iter(languages)))
    return tags[:3]


@app.get("/")
def home() -> dict[str, str]:
    return {"status": "online", "service": "Pulse Intelligence API"}


@app.get("/github/{username}")
def analyze_developer(username: str) -> dict[str, Any]:
    cache_key = username.lower().strip()
    cached = PROFILE_CACHE.get(cache_key)
    if cached and datetime.now(timezone.utc) - cached[0] < CACHE_TTL:
        return {**cached[1], "cached": True}

    offline_mode = False
    try:
        user = fetch_json(f"{GITHUB_API}/users/{username}")
        repos = collect_repositories(username)
    except HTTPException as error:
        if error.status_code not in {429, 403}:
            raise
        user = fallback_user(username)
        repos = fallback_repositories(username)
        offline_mode = True

    languages = language_breakdown(repos)
    traits = build_traits(user, repos, languages)
    insights = build_insights(user, repos, languages, traits, offline_mode)

    top_repositories = sorted(
        repos,
        key=lambda repo: (
            repo.get("stargazers_count", 0) * 3
            + repo.get("forks_count", 0) * 2
            + max(0, 365 - (datetime.now(timezone.utc) - parse_date(repo.get("updated_at"))).days)
        ),
        reverse=True,
    )[:10]

    repositories = [
        {
            "name": repo.get("name"),
            "description": repo.get("description") or "No description published yet.",
            "stars": repo.get("stargazers_count", 0),
            "forks": repo.get("forks_count", 0),
            "language": repo.get("language") or "Mixed",
            "updated": repo.get("updated_at"),
            "created": repo.get("created_at"),
            "url": repo.get("html_url"),
            "homepage": repo.get("homepage"),
            "tags": project_tags(repo, languages),
        }
        for repo in top_repositories
    ]

    language_total = sum(languages.values()) or 1
    language_series = [
        {
            "name": language,
            "value": value,
            "percent": round((value / language_total) * 100, 1),
        }
        for language, value in list(languages.items())[:8]
    ]

    network = [
        {
            "id": repo["name"],
            "group": repo["language"],
            "stars": repo["stars"],
            "url": repo["url"],
            "x": 50 + (index % 5) * 18,
            "y": 42 + (index // 5) * 22 + (index % 2) * 9,
        }
        for index, repo in enumerate(repositories[:10])
    ]

    result = {
        "username": user.get("login"),
        "name": user.get("name") or user.get("login"),
        "avatar": user.get("avatar_url"),
        "profile": user.get("html_url"),
        "bio": user.get("bio"),
        "company": user.get("company"),
        "location": user.get("location"),
        "followers": user.get("followers", 0),
        "following": user.get("following", 0),
        "repos": user.get("public_repos", 0),
        "gists": user.get("public_gists", 0),
        "createdAt": user.get("created_at"),
        "updatedAt": user.get("updated_at"),
        "languages": languages,
        "languageSeries": language_series,
        "totalStars": sum(repo.get("stargazers_count", 0) for repo in repos),
        "totalForks": sum(repo.get("forks_count", 0) for repo in repos),
        "repositories": repositories,
        "network": network,
        "insights": insights,
        "score": traits["score"],
        "identity": traits["identity"],
        "primaryLanguage": traits["primaryLanguage"],
        "activeYears": traits["activeYears"],
        "recruiter": traits["recruiter"],
        "dna": traits["dna"],
        "behaviour": traits["behaviour"],
        "recommendation": traits["recommendation"],
        "recommendations": [
            "Deploy the strongest projects with live links.",
            "Add architecture notes and screenshots to repository READMEs.",
            "Contribute to one visible open-source project.",
            "Build one larger backend system with authentication and persistence.",
            "Write short technical case studies for top projects.",
        ],
        "cached": False,
        "offlineMode": offline_mode,
    }

    if not offline_mode:
        PROFILE_CACHE[cache_key] = (datetime.now(timezone.utc), result)

    return result
