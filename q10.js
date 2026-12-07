fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => {
        if (!response.ok)
            throw new Error("Failed to fetch data");
        return response.json();
    })
    .then(data => console.log(data.name))
    .catch(error => console.log("Error:", error.message));
