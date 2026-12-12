import { getUsers } from "./users.js";
import { getPosts } from "./posts.js";
import { renderusers, renderposts } from "./ui.js";

const users = await getUsers();
const select = document.getElementById("sort");

async function showposts(id, list) {
    const posts = await getPosts(id);
    renderposts(posts, list);
}

function sortusers() {
    if (select.value === "name") {
        users.sort((a, b) => a.name.localeCompare(b.name));
    } else {
        users.sort((a, b) => a.address.city.localeCompare(b.address.city));
    }

    renderusers(users, showposts);
}

select.onchange = sortusers;

sortusers();

// ui.js should only display data.
// separating fetch and localStorage makes the code easier to maintain and test.