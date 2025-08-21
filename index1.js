// ===================== DOM Elements =====================
var proContainer = [];
var proName = document.getElementById("proName");
var proPrice = document.getElementById("proPrice");
var proCategory = document.getElementById("proCategory");
var proDesc = document.getElementById("proDesc");
var btn = document.getElementById("btn");
var proSearch = document.getElementById("proSearch");

var currentIndex = -1;

// ===================== Load from localStorage =====================
if (localStorage.getItem("AllProducts") !== null) {
    proContainer = JSON.parse(localStorage.getItem("AllProducts"));
    displayPro(proContainer);
}

// ===================== Add / Update =====================
btn.onclick = function() {
    if (proName.value.trim() === "" || proPrice.value.trim() === "" || proCategory.value.trim() === "" || proDesc.value.trim() === "") {
        alert("Please fill all fields!");
        return;
    }

    if (currentIndex === -1) {
        // إضافة منتج جديد
        var pro = {
            name: proName.value,
            price: proPrice.value,
            category: proCategory.value,
            desc: proDesc.value,
        };
        proContainer.push(pro);
    } else {
        // تحديث منتج موجود
        proContainer[currentIndex].name = proName.value;
        proContainer[currentIndex].price = proPrice.value;
        proContainer[currentIndex].category = proCategory.value;
        proContainer[currentIndex].desc = proDesc.value;

        currentIndex = -1;
        btn.innerText = "Add Product";
    }

    localStorage.setItem("AllProducts", JSON.stringify(proContainer));
    displayPro(proContainer);
    clearForm();
};

// ===================== Delete =====================
function delPro(index) {
    proContainer.splice(index, 1);
    localStorage.setItem("AllProducts", JSON.stringify(proContainer));
    displayPro(proContainer);
}

// ===================== Update =====================
function updatePro(index) {
    proName.value = proContainer[index].name;
    proPrice.value = proContainer[index].price;
    proCategory.value = proContainer[index].category;
    proDesc.value = proContainer[index].desc;

    currentIndex = index;
    btn.innerText = "Update Product";
}

// ===================== Display =====================
function displayPro(list) {
    var AllPro = ``;
    for (let i = 0; i < list.length; i++) {
        AllPro += `
         <tr>
            <td>${i + 1}</td>
            <td>${list[i].name}</td>
            <td>${list[i].price}</td>
            <td>${list[i].category}</td>
            <td>${list[i].desc}</td>
            <td>
              <button onclick="delPro(${i})" class="btn btn-danger btn-sm">Delete</button>
              <button onclick="updatePro(${i})" class="btn btn-warning btn-sm">Update</button>
            </td> 
          </tr>`;
    }
    document.getElementById("tbody").innerHTML = AllPro;
}

// ===================== Clear Form =====================
function clearForm() {
    proName.value = "";
    proPrice.value = "";
    proCategory.value = "";
    proDesc.value = "";
}

// ===================== Search =====================
proSearch.onkeyup = function() {
    var keyword = proSearch.value.toLowerCase();
    var results = proContainer.filter(pro => pro.name.toLowerCase().includes(keyword));
    displayPro(results);
};
