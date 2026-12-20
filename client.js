async function getUsers() {
    const response = await fetch('/api/users');
    const users = await response.json();
    return users;
}

getUsers().then(console.log);
