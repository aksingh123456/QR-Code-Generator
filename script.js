const wrapper = document.querySelector(".wrapper"),
      qrinput = wrapper.querySelector(".form input"),
      generatedbtn = wrapper.querySelector(".form button"),
      qrimg = wrapper.querySelector(".qr-code img");

generatedbtn.addEventListener("click", () => {
    let qrvalue = qrinput.value.trim();  // input ka value lena
    
    if (!qrvalue) return;
    
    qrimg.src = `https://api.qrserver.com/v1/create-qr-code/?data=${qrvalue}`;
    
    wrapper.classList.add("active");
});
