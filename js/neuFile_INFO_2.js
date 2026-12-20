// 222222222222222222222222   neuFile_INFO_2.js   222222222222222222222222222222222
// neuFile_INFO_2.js  08. November 2026

function neuFile_INFO_2() {
    
    document.getElementById("InfFil_2").innerHTML = 'XXXXXabcdfXXXXXXX';
        document.getElementById('XX').addEventListener('submit', function(e) {
            document.getElementById("sss_5").innerHTML = 'InnfFil_2';

            e.preventDefault();
            
            const formData = new FormData(this);
            
            //fetch('php/Test_0.php', {
            fetch('php/neuWetterFile_INFO_2.php', {
            //fetch('php/Test_0.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.text())
            .then(data => {
                FileInfoString = data;
                document.getElementById("InfFil_2").innerHTML = FileInfoString;
                
            })
            .catch(error => {
                console.log(error);
            });            
        });
        
}
