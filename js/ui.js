const container = document.getElementById("users");

export function renderusers(users, callback) {
    container.innerHTML = "";

    users.forEach((user) => {
        const div = document.createElement("div");
        const name = document.createElement("button");
        const city = document.createElement("p");
        const list = document.createElement("ul");

        name.textContent = user.name;
        city.textContent = user.address.city;

        name.onclick = () => callback(user.id, list);

        div.append(name, city, list);
        container.append(div);
    });
}

export function renderposts(posts, list) {
    list.innerHTML = "";

    posts.forEach((post) => {
        const li = document.createElement("li");
        li.textContent = post.title;
        list.append(li);
    });
}
