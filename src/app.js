import { getStudents } from "./api/getstudents";
import { renderuser } from "./markup/renderuser";

const renderedData = document.querySelector('.renderedData');
const btnlog = document.getElementById('get-students-btn');
const submitNewStudentForm = document.getElementById('add-student-form');
const inps = submitNewStudentForm.querySelectorAll('input');

const showstudents = () => {
    getStudents().then(res => {
        renderedData.innerHTML = renderuser(res);
    });

}

// some new changes




btnlog.addEventListener('click', showstudents);

submitNewStudentForm.addEventListener('submit', event => {
    event.preventDefault();
    console.log(submitNewStudentForm.children);
    let toInsert = [];
    let inpValues = [];
    inps.forEach(el => {
        console.log(el.value);
        inpValues.push(el.value)
        // el.value = '';

        // toInsertArr.push({
        //     id: getStudents.length + 1,
        //     name: el,
        //     age: 14,
        //     course: "Mobile App Development",
        //     skills: ["Java", "Kotlin", "Android Studio"],
        //     email: "dmytro.shevchenko@example.com",
        //     isEnrolled: false
        // }
        // )


    })
    toInsert.push({
        // id: getStudents.length + 1,
        name: inpValues[0],
        age: inpValues[1],
        course: inpValues[2],
        skills: inpValues[3],
        email: inpValues[4],
        isEnrolled: inpValues[5] === 'on'

    })

    renderedData.insertAdjacentHTML('beforeend', `<tr>
                        <th>${toInsert[0].name}</th>
                        <th>${toInsert[0].age}</th>
                        <th>${toInsert[0].course}</th>
                        <th>${toInsert[0].skills}</th>
                        <th>${toInsert[0].email}</th>
                        <th>${toInsert[0].isEnrolled ? 'enrolled' : 'not enrolled'}</th>
                    </tr>`)



    showstudents()
});




// localStorage.setItem("test", "123");



// Функція для отримання всіх студентів

function getStudents() {

    // твій код



}



// Функція для відображення студентів у таблиці

function renderStudents(students) {

    // твій код



}



// Функція для додавання нового студента

function addStudent(e) {

    // твій код



}



// Функція для оновлення студента

function updateStudent(id) {

    // твій код



}



// Функція для видалення студента

function deleteStudent(id) {

    // твій код

}