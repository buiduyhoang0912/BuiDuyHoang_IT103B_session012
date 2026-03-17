const weirdMoments = [
  {
    "id": 1,
    "date": "2026-02-15",
    "description": "Con mèo hàng xóm ngồi trên bờ tường nhìn chằm chằm mình qua cửa sổ suốt 20 phút, không chớp mắt một lần nào.",
    "weirdnessLevel": 7,
    "location": "Nhà riêng, ban công tầng 3, quận Cầu Giấy",
    "tags": ["động vật", "creepy", "hàng xóm"],
    "reaction": "Cười 5 phút rồi chạy vào nhà đóng rèm, tối đó không dám ra ban công nữa."
  },
  {
    "id": 2,
    "date": "2026-02-20",
    "description": "Bà cụ lạ mặt mặc áo dài trắng, đứng giữa công viên hỏi mình: 'Con có phải là người trong giấc mơ tối qua của bà không?' rồi quay lưng bỏ đi ngay.",
    "weirdnessLevel": 9,
    "location": "Công viên Cầu Giấy, gần hồ điều hòa",
    "tags": ["người lạ", "siêu thực", "Hà Nội", "giấc mơ"],
    "reaction": "Đứng hình 30 giây, sau đó cười như điên rồi chạy về nhà kể cho bạn nghe."
  },
  {
    "id": 3,
    "date": "2026-03-02",
    "description": "Đang xếp hàng mua trà sữa thì ông chú đứng trước mặt tự nhiên quay lại nói: 'Cậu giống hệt thằng cháu trai tôi... mà nó mất tích năm 2008 rồi'.",
    "weirdnessLevel": 8,
    "location": "Quán Phúc Long, phố Nguyễn Khuyến",
    "tags": ["người lạ", "giống nhau", "creepy", "trà sữa"],
    "reaction": "Cười gượng, giả vờ nghe điện thoại rồi lùi ra sau hàng."
  },
  {
    "id": 4,
    "date": "2026-03-10",
    "description": "Lúc 2h sáng đi bộ về nhà, nghe rõ tiếng ai đó huýt sáo giai điệu bài 'Happy Birthday' ngay sau lưng, quay lại thì không thấy ai, chỉ có gió.",
    "weirdnessLevel": 6,
    "location": "Ngõ nhỏ phố Hàng Bông, Hoàn Kiếm",
    "tags": ["âm thanh lạ", "đêm khuya", "ma quái nhẹ", "Hà Nội cổ"],
    "reaction": "Đi nhanh hơn, vừa đi vừa tự hát to 'Happy birthday to me' để át tiếng huýt sáo."
  }
];

let choice
const displayMenu=()=>{
    let menu=`
--- WEIRD MOMENT TRACKER ---
1. Xem bộ sưu tập khoảnh khắc kỳ quặc
2. Thêm khoảnh khắc lạ mới hôm nay
3. Tìm chi tiết theo ID 
4. Cập nhật (thêm chi tiết, đổi mức độ lạ, thêm tag/reaction)
5. Xóa khoảnh khắc 
6. Thoát
`
    choice=+prompt(menu)
}


// 1. Xem danh sách Hiển thị tất cả khoảnh khắc Định dạng mỗi dòng:
// [Level 9] 2026-02-20 - Bà cụ hỏi "Con có phải người trong giấc mơ..." (siêu thực, người lạ)
// [Level 7] 2026-02-15 - Con mèo hàng xóm nhìn chằm chằm... (creepy, động vật)
// [Level 4] 2026-03-05 - Gặp crush cũ mặc đồ ngủ đi siêu thị lúc 3h chiều... (hài hước, tình cờ)
    const displayMoment=(arrayMoment)=>{
        let sortMoment=arrayMoment.toSorted((el1,el2)=>{
            return el1["weirdnessLevel"]-el2["weirdnessLevel"]
        })
        sortMoment.reverse()
        let resultDisplay=sortMoment.map((el)=>{
            return `[Level ${el["weirdnessLevel"]}] ${el["date"]} - ${el["description"]} (${el["tags"].join(", ")}) \n`
        })
        return resultDisplay.join("")
        
    }


// Thêm khoảnh khắc mới
// •	Ngày tự động lấy hôm nay
// •	Nhập lần lượt (dùng prompt):
    // 1.	Mô tả khoảnh khắc (bắt buộc, không được để trống)
    // 2.	Mức độ lạ (số từ 1 đến 10)
    // 3.	Địa điểm xảy ra
    // 4.	Tags (nhập chuỗi cách nhau dấu phẩy, ví dụ: creepy,người lạ,Hà Nội) → chuyển thành mảng
    // 5.	Phản ứng / cảm xúc của bạn lúc đó
// •	Tạo ID mới tự sinh 
// •	Thông báo: "Khoảnh khắc lạ đã được lưu! ID mới: ${newId}"
    let idOrigin=4
    const createNewMoment=(arrayMoment)=>{
        idOrigin++
        let newMoment={}
        // id
        newMoment["id"]=idOrigin
        // date
        let now =new Date()
        newMoment["date"]=`${now.getDay()}-${now.getMonth()+1}-${now.getFullYear()}`
        // Description
        let newDescription=""
        do {
            newDescription=prompt("Please input your description")
            if(!newDescription){
                alert("New description mustn't empty")
            }
        } while (!newDescription);
        newMoment["description"]=newDescription
        // WeirdnessLevel
        let newWeirdnessLevel=""
        do {
            newWeirdnessLevel=+prompt("Please input weirdnessLevel of description")
            if(!newWeirdnessLevel || !Number.isInteger(newWeirdnessLevel) || newWeirdnessLevel<0 || newWeirdnessLevel>10){
                alert("Invalid weirdnessLevel!!!")
            }
        } while (!newWeirdnessLevel || !Number.isInteger(newWeirdnessLevel) || newWeirdnessLevel<0 || newWeirdnessLevel>10);
        newMoment["weirdnessLevel"]=newWeirdnessLevel
        // location
        let newLocation=""
        do {
            newLocation=prompt("Please input location")
            if(!newLocation){
                alert("Location mustn't empty")
            }
        } while (!newLocation);
        newMoment["location"]=newLocation
        // tags
        let newTag=""
        do {
            newTag=prompt("Please input tag(separated by ,)")
            if(!newTag){
                alert("Tag mustn't empty")
            }
        } while (!newTag);
        newMoment["tags"]=newTag.split(",").map((el)=>{
            return el.trim()
        })
        // reaction
        let newReaction=""
         do {
            newReaction=prompt("Please input reaction")
            if(!newReaction){
                alert("Reaction mustn't empty")
            }
        } while (!newReaction);
        newMoment["reaction"]=newReaction
        // weirdMoments
        arrayMoment.push(newMoment)
        return arrayMoment
    }

// Tìm theo ID
// •	Nhập ID 
// •	Nếu không tìm thấy: "Không tìm thấy khoảnh khắc nào có ID này. Có khi bạn đã cố tình quên rồi đấy..."
// •	Nếu tìm thấy, hiển thị kiểu kể chuyện:
// o	Khoảnh khắc #${id} - Ngày: ${date} (Level lạ: ${weirdLevel}/10 ${weirdLevel >= 8 ? '🔥' : '👀'})
// o	Mô tả: ${description}
// o	Nơi xảy ra: ${location}
// o	Tags: ${tags.join(', ')}
// o	Phản ứng: ${reaction}
    const searchMomentById=(id,arrayMoment)=>{
        let indexSearch=arrayMoment.findIndex((el)=>{
            return el.id==id
        })
        if(indexSearch==-1){
            alert("ID not existed")
        }else{
            console.log(`
${arrayMoment[indexSearch].id} - Ngày: ${arrayMoment[indexSearch].date} (Level lạ: ${arrayMoment[indexSearch].weirdnessLevel}/10 ${arrayMoment[indexSearch].weirdnessLevel >= 8 ? '🔥' : '👀'})
Mô tả: ${arrayMoment[indexSearch].description}
Nơi xảy ra: ${arrayMoment[indexSearch].location}
Tags: ${arrayMoment[indexSearch].tags.join(', ')}
Phản ứng: ${arrayMoment[indexSearch].reaction}`);

        }
    }

// 4. Cập nhật khoảnh khắc
// •	Nhập ID → tìm object
// •	Nếu không có → báo lỗi hài hước
// •	Hiển thị menu con:
// Bạn muốn cập nhật gì cho khoảnh khắc #${id}?
// a) Chỉnh sửa mô tả
// b) Thay đổi mức độ lạ (hiện tại: ${weirdLevel})
// c) Thêm tag mới
// d) Chỉnh sửa / bổ sung phản ứng
// x) Hủy
// •	Thực hiện thay đổi tương ứng
// •	Sau khi cập nhật, in thông báo vui: "Đã nâng level lạ của #${id} lên ${newLevel}/10 – giờ thì đúng là siêu thực luôn!" hoặc "Mô tả đã được chỉnh sửa. Giờ nghe còn creepy hơn nữa..."
    const updeteMomentById=(id,arrayMoment)=>{
        let indexUpdate=arrayMoment.findIndex((el)=>{
            return el.id==id
        })
        if(indexUpdate==-1){
            alert("ID not existed")
        }else{
            let choiceUpdate
            do {
                choiceUpdate=prompt(`
    Bạn muốn cập nhật gì cho khoảnh khắc ${arrayMoment[indexUpdate].id}?
    a) Chỉnh sửa mô tả
    b) Thay đổi mức độ lạ (hiện tại: ${arrayMoment[indexUpdate].weirdnessLevel})
    c) Thêm tag mới
    d) Chỉnh sửa / bổ sung phản ứng
    x) Hủy`)            
            // a) Chỉnh sửa mô tả
                const updateDescription=(arrayMoment)=>{
                    let newDescription=""
                    do {
                        newDescription=prompt("Please input new description")
                        if(!newDescription){
                            alert("New description mustn't empty")
                        }
                    } while (!newDescription);
                    arrayMoment[indexUpdate].description=newDescription;
                }
            // b) Thay đổi mức độ lạ    
                const updateWeirdnessLevel=(arrayMoment)=>{
                    let newWeirdnessLevel=""
                    do {
                        newWeirdnessLevel=+prompt("Please input weirdnessLevel of description")
                        if(!newWeirdnessLevel || !Number.isInteger(newWeirdnessLevel) || newWeirdnessLevel<0 || newWeirdnessLevel>10){
                            alert("Invalid weirdnessLevel!!!")
                        }
                    } while (!newWeirdnessLevel || !Number.isInteger(newWeirdnessLevel) || newWeirdnessLevel<0 || newWeirdnessLevel>10);
                    arrayMoment[indexUpdate].weirdnessLevel=newWeirdnessLevel;
                }
            // c) Thêm tag mới
                const updateTag=(arrayMoment)=>{
                    let newTag=""
                    do {
                        newTag=prompt("Please input tag(separated by ,)")
                        if(!newTag){
                            alert("Tag mustn't empty")
                        }
                    } while (!newTag);
                    arrayMoment[indexUpdate].tags.push(newTag.split(",").map((el)=>{
                        return el.trim()
                    }))
                }
            // d) Chỉnh sửa / bổ sung phản ứng
                const updateReaction=(arrayMoment)=>{
                    let newReaction=""
                    do {
                        newReaction=prompt("Please input reaction")
                        if(!newReaction){
                            alert("Reaction mustn't empty")
                        }
                    } while (!newReaction);
                    arrayMoment[indexUpdate].reaction=newReaction;
                }

                    switch (choiceUpdate) {
                        case "a":
                            updateDescription(arrayMoment)
                            break;
                        case "b":
                            updateWeirdnessLevel(arrayMoment)
                            break;
                        case "c":
                            updateTag(arrayMoment)
                            break;
                        case "d":
                            updateReaction(arrayMoment)
                            break;
                        case "x":
                            alert("Exitd to the main menu")
                            break;
                    
                        default:
                            break;
                    }
            } while (choiceUpdate!=="x");

        }
    }

// 5. Xóa khoảnh khắc
// •	Nhập ID
// •	Xác nhận: Bạn chắc chứ? Khoảnh khắc này quá đỉnh để quên đấy...  hay quá creepy / xấu hổ muốn xóa vĩnh viễn? (gõ "yes" để xóa)
// o	Nếu yes → xóa bằng splice hoặc filter
// o	Thông báo kết thúc: "Đã xóa. Giờ thì nó chỉ còn trong ký ức... nếu bạn còn nhớ."
    const deleteMomentById=(id,arrayMoment)=>{
        let indexDelete=arrayMoment.findIndex((el)=>{
            return el.id==id
        })
        if(indexDelete==-1){
            alert("ID not existed")
        }else{
            let confirmDelete=prompt(`Bạn chắc chứ? Khoảnh khắc này quá đỉnh để quên đấy (gõ "yes" để xóa)`).toLowerCase().trim()
            if(confirmDelete!="yes"){
                alert("Delete cancelled")
            }else{
                arrayMoment.splice(indexDelete,1)
                alert("Delete successful")
            }
        }
    }






do {
    displayMenu()
    switch (choice) {
        case 1:
            console.log(displayMoment(weirdMoments));
            break;
        case 2:
            createNewMoment(weirdMoments)
            alert("Create moment successful")
            break;
        case 3:
            let idSearch=+prompt("Please input id you want to search")
            searchMomentById(idSearch,weirdMoments)
            break;
        case 4:
            let idUpdate=+prompt("Please input id you want to update")
            updeteMomentById(idUpdate,weirdMoments)
            break;
        case 5:
            let idDelete=+prompt("Please input id you want to update")
            deleteMomentById(idDelete,weirdMoments)
            break;
        case 6:
            alert("Thanks for using my web")
            break;
    
        default:
            alert("Error!!! Please input from 0 to 8")
            break;
    }
} while (choice!==6);