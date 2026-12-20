
// 111111111111111111111111111   NEU OK   1111111111111111111111111111111111
// WetterDaten_1_letzte_Daten_ausFile_lesen_Test.js
// 2. August 2026       Information über die gespeicherten Wetterdaten
//                                z.B. Anfangsdatum, Enddatum,  ........

document.getElementById('wetterForm').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    //fetch('php/Test_1.php', {
    //fetch('php/WetterDatenlesen.php', {
    // fetch('php/aktuelleWetterDaten_lesen_1.php', {
    fetch('php/letzteWetterDaten_oder_ein_Tag.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        Ergebnis = data;      // Die eingelesenen Zeilen sind ein String
        arrWetterDaten = Ergebnis.trim().split('\n');             // jede Zeile ein
        lengthArrWetterDaten = arrWetterDaten.length;

        for ( i = 0; i < lengthArrWetterDaten; i++) {
            
            // Blank " " am Anfang vom Datum enfernen
            while (arrWetterDaten[i].indexOf(" ") == 0)  {
                arrWetterDaten[i] = arrWetterDaten[i].slice(1);
            }
            arrWetterDaten[i] = arrWetterDaten[i].split(" "); // jede Datenzeile => Array einzelnes Datum
        }
        //--------------------------------------------------------------------------------------------------
        //    document.getElementById('sss_3').innerHTML = arrWetterDaten[2][0];
        //    document.getElementById('sss_4').innerHTML = arrWetterDaten[2][1];
        
        // ab hier weiter Daten von  VersuchWetter Kopie.html 10.10.2025
        
        nZeilen=arrWetterDaten.length;
        
        document.getElementById("sss_1").innerHTML = '1  ' + nZeilen;

        var i;
        for ( i = 0; i < nZeilen - 1; i++) {
            if(arrWetterDaten[i].length = nDateninZeile) {   // alle Daten wurden übertragen
                arrWetterDaten[i][TempDat] = arrWetterDaten[i][TempDat].slice(0, -1);
                arrWetterDaten[i][FeuchtDat] = arrWetterDaten[i][FeuchtDat].slice(0, -1);
                arrWetterDaten[i][LuftdruckDat] = arrWetterDaten[i][LuftdruckDat].slice(0, -1);
            }
        }
        
        document.getElementById("Quelle").innerHTML = "IP-Datenquelle " + arrWetterDaten[nZeilen-2][ip_Datenquelle];
        document.getElementById("flex_Datum").innerHTML =
        arrWetterDaten[nZeilen-2][DatumDat];
        document.getElementById("flex_Zeit").innerHTML =
        arrWetterDaten[nZeilen-2][ZeitDat];
        
        
        // steigend, fallend Temperatur
        if (arrWetterDaten[nZeilen-2][TempDat] < arrWetterDaten[nZeilen-4][TempDat]) {
            document.getElementById("flex_Temp").innerHTML =
            arrWetterDaten[nZeilen-2][TempDat] + " °C " + Pfeil_nach_unten;
        } else if (arrWetterDaten[nZeilen-2][TempDat] > arrWetterDaten[nZeilen-4][TempDat]) {
            document.getElementById("flex_Temp").innerHTML =
            arrWetterDaten[nZeilen-2][TempDat] + " °C " + Pfeil_nach_oben;
        }else {
            document.getElementById("flex_Temp").innerHTML =
            arrWetterDaten[nZeilen-2][TempDat] + " °C ";
        }
        document.getElementById("flex_Temp").style.color =
        FarbeFuerTemperaturWert(arrWetterDaten[nZeilen-2][TempDat]);
        
        document.getElementById("flex_Feucht").innerHTML =
        arrWetterDaten[nZeilen-2][FeuchtDat] + " %";
        
        
        // steigend, fallend Luftdruck
        if (arrWetterDaten[nZeilen-2][LuftdruckDat] < arrWetterDaten[nZeilen-4][LuftdruckDat]) {
            document.getElementById("flex_Druck").innerHTML =
            arrWetterDaten[nZeilen-2][LuftdruckDat] + " hPa" + Pfeil_nach_unten;
        } else if (arrWetterDaten[nZeilen-2][LuftdruckDat] > arrWetterDaten[nZeilen-4][LuftdruckDat]) {
            document.getElementById("flex_Druck").innerHTML =
            arrWetterDaten[nZeilen-2][LuftdruckDat] + " hPa" + Pfeil_nach_oben;
        }else { document.getElementById("flex_Druck").innerHTML =
            arrWetterDaten[nZeilen-2][LuftdruckDat] + " hPa";
        }
        
        document.getElementById("flex_Druck_0").innerHTML = parseFloat(arrWetterDaten[nZeilen-2][LuftdruckDat] ) + Höhe_NN + " hPa";
        document.getElementById("flex_Luft_Quali").innerHTML =
        arrWetterDaten[nZeilen-2][LuftqualiDat] + " Ω";
        document.getElementById("flex_Luft_Quali_Text").innerHTML =
        arrWetterDaten[nZeilen-2][LuftqualiDatText];
        
        
    })
});


// Ende 111111111    OK




