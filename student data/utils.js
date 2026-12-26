const students=[
    {name:"Hana", score:90,track:"Frontend"},
    {name:"Dawit", score:72,track:"Backend"},
    {name:"Sara", score:85,track:"Frontend"},
    {name:"Samuel", score:58,track:"Backend"}
]

const calculateGrade=(score)=>{
    if (score >=90){
        return "A"
    }
    else if (score >=80){
        return "B"
    }
    else if (score >=70){
        return "C"
    }
    else{
        return "F"
    }
}

const filterStudents=(students,s)=>{
    return students.filter(student=> student.score >=s)
}

const averageScore=(students)=>{
    if (students.length ===0){
        return 0
    }
    const scoring=students.map(student=>student.score)
    const total=scoring.reduce((sum,score)=> {
        
        return ((score+sum))
    },0) 
    return (Number((total/students.length).toFixed(2)))
}


const searchByName=(students,names)=>{
    return students.filter(student => student.name.toLowerCase().includes(names.toLowerCase()))

}
const getSummary=(student)=>{
    const scores=student.map((s)=>s.score)
    const pass=student.filter(s=>s.score >=70)
    return{
        total : student.length,
        average:averageScore(student),
        highest :Math.max(...scores),
        lowest :Math.min(...scores),
        passrate: Number(((pass.length/student.length)*100).toFixed(2))
}    
}
console.log("1. calculate grade" ,calculateGrade(72));

console.log("2. filterStudents", filterStudents(students, 85));

console.log("3.calculate average", averageScore(students));

console.log("4.search students starts with sa" , searchByName(students, "sa"));

console.log("5.get summary of report", getSummary(students));

