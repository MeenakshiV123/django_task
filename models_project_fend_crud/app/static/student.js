let button = document.getElementById("btn");
let studentList = document.getElementById("studentList");

function loadStudents() {
    fetch("http://127.0.0.1:8000/get_students/")
        .then(res => res.json())
        .then(data => {
            studentList.innerHTML = "";
            data.forEach(student => {
                let li = document.createElement("li");
                li.textContent = student.name;
                studentList.appendChild(li);
            });
        })
        .catch(err => console.error(err));
}

loadStudents();


button.addEventListener("click", function () {
    let n = document.querySelector('input[name="name"]').value;
    let a = document.querySelector('input[name="age"]').value;
    let e_mail = document.querySelector('input[name="email"]').value;
    let c = document.querySelector('select[name="course"]').value;
    let student_data = {
        name: n,
        age: a,
        email: e_mail,
        course: c
    };

    fetch("http://127.0.0.1:8000/add_student/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student_data)
    })
    .then(response => {
        return response.json();
    })
    .then(data => {
        console.log(data.message);
        console.log(data.data);
        loadStudents();
    })
    .catch(error => {
        console.error(error);
    });
});
