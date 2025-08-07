// FETCH POST
const newData = {
    name: "Nicat",
    surname: "Huseynov",
    age: "18",
    email: "nicat.huseynov2007@icloud.com",
    phone: "+994507792989",
    course: "Frontend Development",
    isGraduated: "false"
};
const sendData = (newData) => {
    fetch("https://655f2b37879575426b44b8f7.mockapi.io/productss", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newData)
    })
        .then((res) => res.json())
        .then((data) => {
            console.log(data);
        })
        .catch((error) => {
            console.error(error);
        });
};
// sendData(newData);   

// FETCH DELETE

const deleteData = (id) => {
    fetch(`https://655f2b37879575426b44b8f7.mockapi.io/productss/${id}`, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(data => console.log("Deleted:", data))
    .catch(error => console.error("Error deleting:", error));
};

// deleteData("1"); 

// FETCH GET 

const getData = () => {
    fetch("https://655f2b37879575426b44b8f7.mockapi.io/productss", {
        method: "GET"
    })
    .then(res => res.json())
    .then(data => {
        console.log("All data:", data);
    })
    .catch(error => console.error("Error fetching data:", error));
};

// getData();

// FETCH PUT
 const patchData = (id, updatedFields) => {
    fetch(`https://655f2b37879575426b44b8f7.mockapi.io/productss/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedFields)
    })
    .then(res => res.json())
    .then(data => console.log("Patched:", data))
    .catch(error => console.error("PATCH error:", error));
};

// patchData("2", { name: "newData" });




// AXIOS POST
let person = {
    name: "Nicat",
    surname: "Huseynov",
    age: "18",
    email: "nicat.huseynov2007@icloud.com",
    phone: "+994507792989",
    course: "Frontend Development",
    isGraduated: "false"
}

function getPostPerson(data) {
    try {
        axios.post(`https://655f2b37879575426b44b8f7.mockapi.io/productss`, data)

    } catch (error) {
        console.log(error);

    }
}
// getPostPerson(person)


// AXIOS DELETE

let person1 = {
    name: "Nicat",
    surname: "Huseynov",
    age: "18",
    email: "nicat.huseynov2007@icloud.com",
    phone: "+994507792989",
    course: "Frontend Development",
    isGraduated: "false"
}

function getDeletePerson(data,id) {
    try {
        axios.delete(`https://655f2b37879575426b44b8f7.mockapi.io/productss/${id}`, data)

    } catch (error) {
        console.log(error);

    }
}
// getDeletePerson(person1,1)


let person2 = {
    name: "Nicat",
    surname: "Huseynov",
    age: "18",
    email: "nicat.huseynov2007@icloud.com",
    phone: "+994507792989",
    course: "Frontend Development",
    isGraduated: "false"
}

// AXIOS PUT

function getPutPerson(data) {
    try {
        axios.put(`https://655f2b37879575426b44b8f7.mockapi.io/productss`, data)

    } catch (error) {
        console.log(error);

    }
}
getPutPerson(person2)


// AXIOS GET
function getGetPerson(data) {
    try {
        axios.get(`https://655f2b37879575426b44b8f7.mockapi.io/productss`, data)

    } catch (error) {
        console.log(error);

    }
}
getGetPerson(person2)