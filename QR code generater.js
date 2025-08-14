        function generateQRCode(){
            const text = document.getElementById("label").value;
            const generateQRCode = document.getElementById("QR");
            generateQRCode.innerHTML = "";
            if(text.trim() !== ""){
                new QRCode(generateQRCode,{text : text,width:190,height:190});
                localStorage.setItem("Name",text);
            }
            document.getElementById("QR").style.display = "block";
            document.getElementById("name").innerHTML = text;
        }
        window.generateQRCode = generateQRCode;
