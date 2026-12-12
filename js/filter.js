export function filterusers(users, query) {
    query = query.toLowerCase().trim();

    return users.filter(
        (user) =>
            user.name.toLowerCase().includes(query) ||
            user.address.city.toLowerCase().includes(query),
    );
}

export function sortusers(users, type) {
    return [...users].sort((a, b) => {
        if (type === "city") {
            return a.address.city.localeCompare(b.address.city);
        }

        return a.name.localeCompare(b.name);
    });
}
