// Basic JavaScript for M. R. & Sons website (Modules 6 & 7)

// 1. Mobile navigation toggle
var menuBtn = document.getElementById("menu-btn");
var navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
  });
}

// 2. Category filter on services.html
var filterButtons = document.querySelectorAll(".filter-btn");
var vegCards = document.querySelectorAll(".veg-card");

if (filterButtons.length > 0) {
  for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
      var category = this.getAttribute("data-category");

      for (var j = 0; j < filterButtons.length; j++) {
        filterButtons[j].classList.remove("active");
      }
      this.classList.add("active");

      for (var k = 0; k < vegCards.length; k++) {
        var itemCat = vegCards[k].getAttribute("data-category");
        if (category === "all" || itemCat === category) {
          vegCards[k].classList.remove("hidden");
        } else {
          vegCards[k].classList.add("hidden");
        }
      }
    });
  }
}

// 3. Simple Sabzi List builder on services.html
var myItems = [];
var addBtns = document.querySelectorAll(".add-veg-btn");
var listEl = document.getElementById("sabzi-list");
var emptyMsg = document.getElementById("empty-msg");
var clearListBtn = document.getElementById("clear-list-btn");
var sendWhatsAppListBtn = document.getElementById("send-list-wa-btn");

function updateSabziList() {
  if (!listEl || !emptyMsg) return;
  listEl.innerHTML = "";

  if (myItems.length === 0) {
    emptyMsg.style.display = "block";
    return;
  }

  emptyMsg.style.display = "none";
  for (var i = 0; i < myItems.length; i++) {
    var li = document.createElement("li");
    li.textContent = myItems[i] + " ";

    var delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.textContent = "Remove";
    delBtn.className = "btn btn-nude btn-small";
    delBtn.setAttribute("data-pos", String(i));
    delBtn.addEventListener("click", function () {
      var idx = Number(this.getAttribute("data-pos"));
      myItems.splice(idx, 1);
      updateSabziList();
    });

    li.appendChild(delBtn);
    listEl.appendChild(li);
  }
}

for (var a = 0; a < addBtns.length; a++) {
  addBtns[a].addEventListener("click", function () {
    var vegName = this.getAttribute("data-item");
    if (myItems.indexOf(vegName) === -1) {
      myItems.push(vegName);
      updateSabziList();
    }
  });
}

if (clearListBtn) {
  clearListBtn.addEventListener("click", function () {
    myItems = [];
    updateSabziList();
  });
}

if (sendWhatsAppListBtn) {
  sendWhatsAppListBtn.addEventListener("click", function () {
    var text = "Namaste M. R. & Sons, I want to ask rates for: ";
    if (myItems.length > 0) {
      text = text + myItems.join(", ");
    } else {
      text = "Namaste M. R. & Sons, I want to enquire about vegetables.";
    }
    window.open("https://wa.me/917620991683?text=" + encodeURIComponent(text), "_blank");
  });
}

// 4. Contact form check & WhatsApp message on contact.html
var enquiryForm = document.getElementById("enquiry-form");
var msgBox = document.getElementById("form-msg");
var waFormBtn = document.getElementById("wa-form-btn");

function checkFormInputs() {
  var name = document.getElementById("cust-name").value.trim();
  var phone = document.getElementById("cust-phone").value.trim();
  var type = document.getElementById("cust-type").value;
  var area = document.getElementById("cust-area").value.trim();
  var list = document.getElementById("veg-input").value.trim();

  if (name === "") {
    return { valid: false, msg: "Please enter your name." };
  }
  if (phone.length < 10) {
    return { valid: false, msg: "Please enter a 10-digit phone number." };
  }
  if (list === "") {
    return { valid: false, msg: "Please write your vegetable list." };
  }

  return {
    valid: true,
    name: name,
    phone: phone,
    type: type,
    area: area,
    list: list
  };
}

if (enquiryForm && msgBox) {
  enquiryForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var res = checkFormInputs();
    if (!res.valid) {
      msgBox.className = "msg-box error";
      msgBox.textContent = res.msg;
      return;
    }
    msgBox.className = "msg-box ok";
    msgBox.textContent = "Thank you " + res.name + ". Click 'Send on WhatsApp' to message this list to Nikhil (76209 91683).";
  });
}

if (waFormBtn && msgBox) {
  waFormBtn.addEventListener("click", function () {
    var res = checkFormInputs();
    if (!res.valid) {
      msgBox.className = "msg-box error";
      msgBox.textContent = res.msg;
      return;
    }
    var waText =
      "Namaste M. R. & Sons,\n" +
      "Name: " + res.name + "\n" +
      "Phone: " + res.phone + "\n" +
      "For: " + res.type + "\n" +
      (res.area ? "Area: " + res.area + "\n" : "") +
      "List: " + res.list;

    window.open("https://wa.me/917620991683?text=" + encodeURIComponent(waText), "_blank");
  });
}

// 5. Simple FAQ toggle on contact.html
var faqBtns = document.querySelectorAll(".faq-btn");
for (var f = 0; f < faqBtns.length; f++) {
  faqBtns[f].addEventListener("click", function () {
    this.parentElement.classList.toggle("open");
  });
}
