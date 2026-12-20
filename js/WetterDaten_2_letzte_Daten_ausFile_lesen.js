
// 22222222222222222222222222222 NEU 222222222222222222222222222222
// WetterDaten_2_letzte_Daten_ausFile_lesen.js

document.getElementById('XX').addEventListener('submit', function (e) {
  e.preventDefault();
  
  const formData = new FormData(this);
  
  //fetch('Test_1.php', {
  //fetch('php/aktuelleWetterDaten_lesen_1.php', {
  fetch('php/letzteWetterDaten_oder_ein_Tag.php', {
      method: 'POST',
      body: formData
  })
  .then(response => response.text())
  .then(data => {
      Ergebnis_2 = data;        // die daten sind in einer Zeile
      //document.getElementById("sss_1").innerHTML = ' Hallo  ';   // + arrWetterDaten;
      //               document.getElementById('sss_1').innerHTML = Ergebnis;
      arrWetterDaten_2 = Ergebnis_2.trim().split('\n');         // Es ist ein Array entstanden
      //               document.getElementById('sss_2').innerHTML = arrWetterDaten[2];
      lengthArrWetterDaten_2 = arrWetterDaten_2.length;     // Anzahl der im Array
      //              document.getElementById('sss_3').innerHTML = lengthArrWetterDaten;
      
      for ( i = 0; i < lengthArrWetterDaten_2; i++) {
          
          // Blank " " am Anfang vom Datum enfernen
          while (arrWetterDaten_2[i].indexOf(" ") == 0)  {
              arrWetterDaten_2[i] = arrWetterDaten_2[i].slice(1);   // jeder Teil des Arrays / Zeile wird ein Array
          }
          arrWetterDaten_2[i] = arrWetterDaten_2[i].split(" "); // jede Datenzeile => Array einzelnes Datum
      }
      nZeilen_2 = arrWetterDaten_2.length;
      /*
       192.168.0.17 410 11.84 78.56 960.78 1278287.60 446.22 mittelmäßig
       Datum        Zeit      IP Quelle      Nr.   Temp  Feu  Druck      Quali        Quali   Text
       0             1              2               3       4       5        6             7               8        9           10          11
       28.03.2022,17:45,192.168.0.17,94,21.70,19.50,978.06,2881429.30,297.11,mittelmäßig,28.03.2022,17:45
       28.03.2022 23:11 192.168.0.17 694 16.94 27.90 978.04 3115900.00 297.28 gut 28.03.2022 23:11
       Eine Zeile hat 11 "Elemente". Bei der Datenübertragung passieren Unterbrechungen,
       so das Daten verloren gehen. ==> Die Daten fehlen oder stehen an der Falschen "Stelle".
       */
      document.getElementById("sss_2").innerHTML = '2  ' + nZeilen_2;
      
      // letzte Ziffer vom jeweiligen Datum entfernen
      //  => nur eine Stelle hinter dem Komma
      var i;
      for ( i = 0; i < nZeilen_2 - 1; i++) {
          if(arrWetterDaten_2[i].length = nDateninZeile_2) {   // alle Daten wurden übertragen
              arrWetterDaten_2[i][TempDat_2] = arrWetterDaten_2[i][TempDat_2].slice(0, -1);
              arrWetterDaten_2[i][FeuchtDat_2] = arrWetterDaten_2[i][FeuchtDat_2].slice(0, -1);
              arrWetterDaten_2[i][LuftdruckDat_2] = arrWetterDaten_2[i][LuftdruckDat_2].slice(0, -1);
          }
          //document.getElementById("sss_4").innerHTML = "geht es noch? " + i;
      }
      
      //document.getElementById("sss_3").innerHTML = "geht es noch?";
      // Aktuell "Messgerät", Datum Urzeit anzeigen
      document.getElementById("Quelle_2").innerHTML = "IP-Datenquelle_2 " +
      arrWetterDaten_2[nZeilen_2-2][ip_Datenquelle_2];
      document.getElementById("flex_Datum_2").innerHTML =
      arrWetterDaten_2[nZeilen_2-2][DatumDat_2];
      document.getElementById("flex_Zeit_2").innerHTML =
      arrWetterDaten_2[nZeilen_2-2][ZeitDat_2];
      
      
      // steigend, fallend Temperatur
      if (arrWetterDaten_2[nZeilen_2-2][TempDat_2] < arrWetterDaten_2[nZeilen_2-4][TempDat_2]) {
          document.getElementById("flex_Temp_2").innerHTML =
          arrWetterDaten_2[nZeilen_2-2][TempDat_2] + " °C " + Pfeil_nach_unten;
      } else if (arrWetterDaten_2[nZeilen_2-2][TempDat_2] > arrWetterDaten_2[nZeilen_2-4][TempDat_2]) {
          document.getElementById("flex_Temp_2").innerHTML =
          arrWetterDaten_2[nZeilen_2-2][TempDat_2] + " °C " + Pfeil_nach_oben;
      } else {
          document.getElementById("flex_Temp_2").innerHTML =
          arrWetterDaten_2[nZeilen_2-2][TempDat_2] + " °C ";
      }
      document.getElementById("flex_Temp_2").style.color =
      FarbeFuerTemperaturWert(arrWetterDaten_2[nZeilen_2-2][TempDat_2]);
      
      document.getElementById("flex_Feucht_2").innerHTML =
      arrWetterDaten_2[nZeilen_2-2][FeuchtDat_2] + " %";
      
      // steigend, fallend Luftdruck
      if (arrWetterDaten_2[nZeilen_2-2][LuftdruckDat_2] < arrWetterDaten_2[nZeilen_2-4][LuftdruckDat_2]) {
          document.getElementById("flex_Druck_2").innerHTML =
          arrWetterDaten_2[nZeilen_2-2][LuftdruckDat_2] + " hPa" + Pfeil_nach_unten;
      } else if (arrWetterDaten_2[nZeilen_2-2][LuftdruckDat_2] > arrWetterDaten_2[nZeilen_2-4][LuftdruckDat_2]) {
          document.getElementById("flex_Druck_2").innerHTML =
          arrWetterDaten_2[nZeilen_2-2][LuftdruckDat_2] + " hPa" + Pfeil_nach_oben;
      }else { document.getElementById("flex_Druck_2").innerHTML =
          arrWetterDaten_2[nZeilen_2-2][LuftdruckDat_2] + " hPa";
      }
      
      document.getElementById("flex_Druck_0_2").innerHTML =
      parseFloat(arrWetterDaten_2[nZeilen_2-2][LuftdruckDat_2] ) + Höhe_NN + " hPa";
      document.getElementById("flex_Luft_Quali_2").innerHTML =
      arrWetterDaten_2[nZeilen_2-2][LuftqualiDat_2] + " Ω";
      document.getElementById("flex_Luft_Quali_Text_2").innerHTML =
      arrWetterDaten_2[nZeilen_2-2][LuftqualiDatText_2];
      
      
  })
});
                                

