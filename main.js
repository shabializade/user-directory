import { getUsers } from "./users.js";
import { getPosts } from "./posts.js";
import { renderusers, renderposts } from "./ui.js";

const users = await getUsers();

async function showposts(id, list) {
    const posts = await getPosts(id);
    renderposts(posts, list);
}

renderusers(users, showposts);

// ui.js should only display data.
// separating fetch and localStorage makes the code easier to maintain and test.