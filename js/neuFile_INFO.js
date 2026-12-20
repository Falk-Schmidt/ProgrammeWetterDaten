
// 111111111111111111111111111   neuFile_INFO.js   1111111111111111111111111111111111
// neuFile_INFO.js  14. Oktober 2026

function neuFile_INFO() {
    document.getElementById("InfFil_1").innerHTML = 'XXXXXABCDEFXXXXXXX';
    document.getElementById('wetterForm').addEventListener('submit', function(e) {
    document.getElementById("sss_6").innerHTML = 'YYYYYYYYYYYY';

        e.preventDefault();
                
        const formData = new FormData(this);
        fetch('php/neuWetterFile_INFO.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.text())
        .then(data => {
            FileInfoString = data;
            document.getElementById("InfFil_1").innerHTML = FileInfoString;
            //document.getElementById("sss_6").innerHTML = "Hallo Halll";
            //document.getElementById("sss_3").innerHTML = data;
        })
        .catch(error => {
        console.log(error);
        });
    });
}
