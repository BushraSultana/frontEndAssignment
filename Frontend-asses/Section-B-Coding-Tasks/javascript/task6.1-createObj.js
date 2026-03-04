const student = {
    name: "Vaishnavi",
    age: 22,
    course: "MCA",
    getDetails: function () {
        return `Name: ${this.name}, Age: ${this.age}, Course: ${this.course}`;
    }
};

console.log(student.getDetails());