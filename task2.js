async function listUsers() {
    try {
        const response = await fetch("http://localhost:3000/users");
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}// Task 2: listUsers()
module.exports = listUsers;

