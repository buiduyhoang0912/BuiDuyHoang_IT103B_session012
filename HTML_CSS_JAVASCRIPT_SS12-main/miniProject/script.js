const seed = [
    { id: "S01", name: "Nguyen Van A", age: 19, gpa: 8.9, status: "active" },
    { id: "S02", name: "Tran Thi B", age: 18, gpa: 7.5, status: "active" },
    { id: "S03", name: "Le Van C", age: 21, gpa: 6.2, status: "active" },
    { id: "S04", name: "Pham Thi D", age: 20, gpa: 0, status: "inactive" },
    { id: "S05", name: "Hoang Van E", age: 22, gpa: 2.8, status: "active" },
    { id: "S06", name: "Do Thi F", age: 17, gpa: 9.1, status: "active" },
    { id: "S07", name: "Bui Van G", age: 25, gpa: 4.9, status: "inactive" },
    { id: "S08", name: "Vu Thi H", age: 23, gpa: 8.4, status: "active" },
    { id: "S09", name: "Dang Van I", age: 28, gpa: 7.0, status: "active" },
    { id: "S10", name: "Nguyen Thi K", age: 16, gpa: 5.5, status: "active" },
  ]


  let choice
  const displayMenu=()=>{
    let menu=`
1. Create Student
2. Update Student
3. Soft Delete Student
4. Restore Student
5. View Students (Pipeline Mode)
6. Analytics Dashboard
7. Exit

`
    choice=+prompt(menu)
  }

// 1.1. Create Student
// Đầu vào:
//  Thông tin sinh viên từ prompt.
// Nghiệp vụ:
// Validate toàn bộ dữ liệu:
// id không trùng.
// age trong [16,60].
// gpa trong [0,10].
// status chỉ "active"/"inactive".
// Chuẩn hóa dữ liệu:
// Loại bỏ khoảng trắng đầu và cuối ở tên.
// Chuẩn hóa status về lowercase.
// Ép kiểu số age, gpa.
// Tự động sinh createdAt (sử dụng new Date()).
// Đầu ra:
//  Thông báo thêm mới thành công hoặc lỗi cụ thể.
  const createStudent=(arrayStudent)=>{
    let newStudent={}
    // id
    let arrayId=arrayStudent.map((el)=>{
        return el.id
    })
    let newIdStudent=""
    do {
        newIdStudent=prompt("Please input id of student").trim()
        if(arrayId.includes(newIdStudent)){
            alert("Id existed")
        }else if (!newIdStudent){
            alert("Id mustn't empty")
        }
    } while (arrayId.includes(newIdStudent) || !newIdStudent);
    newStudent.id=newIdStudent
    // name
    let newNameStudent=""
    do {
        newNameStudent=prompt("Please input name of student")
        if(!newNameStudent){
            alert("Name mustn't empty")
        }
    } while (!newNameStudent);
    newStudent.name=newNameStudent
    // age
    let newAgeStudent=""
    do {
        newAgeStudent=+prompt("Please input age of student")
        if(!newAgeStudent){
            alert("Age mustn't empty")
        }else if(!Number.isInteger(newAgeStudent)){
            newAgeStudent=null
            alert("Age must be a integer")
        }else if(newAgeStudent<15 || newAgeStudent>60){
            newAgeStudent=null
            alert("Please input age of student from 15 to 60")
        }
    } while (!newAgeStudent || newAgeStudent===null);
    newStudent.age=newAgeStudent
    // gpa
    let newGpaStudent=""
    do {
        newGpaStudent=+prompt("Please input GPA of student")
        if(!newGpaStudent){
            alert("GPA mustn't empty")
        }else if(!Number.isInteger(newGpaStudent)){
            newGpaStudent=null
            alert("GPA must be a integer")
        }else if(newGpaStudent<0 || newGpaStudent>10){
            newGpaStudent=null
            alert("Please input GPA of student from 0 to 10")
        }
    } while (!newGpaStudent || newGpaStudent===null);
    newStudent.gpa=newGpaStudent
    // status
    let newStatusStudent=""
    do {
        newStatusStudent=prompt("Please input status of student").toLowerCase().trim()
        if(!newStatusStudent){
            alert("Status mustn't empty")
        }else if(newStatusStudent!=="active" && newStatusStudent!=="inactive"){
            alert("Status must be active or inactive")
        }
    } while (!newStatusStudent || (newStatusStudent!=="active" && newStatusStudent!=="inactive"));
    newStudent.status=newStatusStudent
    let now = new Date()
    let dateCreate=`${now.getDay()}-${now.getMonth()+1}-${now.getFullYear()}`
    newStudent.dateCreate=dateCreate
    arrayStudent.push(newStudent)
    console.log(arrayStudent);
  }



  do {
    displayMenu()
    switch (choice) {
        case 1:
            createStudent(seed)
            break;
        case 2:
            
            break;
        case 3:
            
            break;
        case 4:
            
            break;
        case 5:
            
            break;
        case 6:
            
            break;
        case 7:
            alert("Goodbye")
            break;
    
        default:
            alert("Error!!!! Please input from 1 to 7!")
            break;
    }
  } while (choice!==7);