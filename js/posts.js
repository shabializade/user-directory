export async function getPosts(userid) {
    const key = `posts_${userid}`;
    const cached = localStorage.getItem(key);

    if (cached) {
        return JSON.parse(cached);
    }

    const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?userId=${userid}`,
    );

    const posts = await res.json();

    localStorage.setItem(key, JSON.stringify(posts));

    return posts;
}
