import { getUsers } from "./users.js";
import { getPosts } from "./posts.js";
import { renderusers, renderposts } from "./ui.js";
import { filterusers, sortusers } from "./filter.js";

const users = await getUsers();
const select = document.getElementById("sort");
const search = document.getElementById("search");

async function showposts(id, list) {
    const posts = await getPosts(id);
    renderposts(posts, list);
}

function update() {
    const filtered = filterusers(users, search.value);
    const sorted = sortusers(filtered, select.value);

    renderusers(sorted, showposts);
}

select.onchange = update;
search.oninput = update;

update();

// ui.js should only display data.
// separating fetch and localStorage makes the code easier to maintain and test.
