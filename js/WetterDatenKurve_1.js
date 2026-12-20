/*
 WetterDatenKurve_1.js
 
 Berechnet aus den WetterDaten 1 die Darstellung der
 Wetterdaten eine Kurve für die Darstellung
 Locarno 20. November 2025
*/

  function WetterDatenKurve_1(welcheDaten) {
      
      aktuelleKurve = welcheDaten;
      document.getElementById("TextKurve2").innerHTML =  "";
      document.getElementById("TextKurve2").style.color = "black";
      
      nZeilen = arrWetterDaten.length;
      var TestVariable_2 = 0;
      var TestVariable_1 = 100;
      var  ai = 0;
      
      // Ascii  => Floatingpoint
      // Anfangswerte zum maximalen und minimalen Wert ermitteln
      /*    for(i = 0; arrWetterDaten[i].length != nDateninZeile && i < nZeilen -1 ; i++) { // sicherstellen, daß erster Wert O.K.
       ai = i;
       }
       */
      
      Temp_max = parseFloat( arrWetterDaten[ai][TempDat]);
      Temp_min = parseFloat( arrWetterDaten[ai][TempDat]);
      Feucht_max = parseFloat( arrWetterDaten[ai][FeuchtDat]);
      Feucht_min = parseFloat( arrWetterDaten[ai][FeuchtDat]);
      LuftDruck_max = parseFloat( arrWetterDaten[ai][LuftdruckDat]);
      LuftDruck_min = parseFloat(arrWetterDaten[ai][LuftdruckDat]);
      LuftQuali_max = parseFloat( arrWetterDaten[ai][LuftqualiDat]);
      LuftQuali_min = parseFloat(arrWetterDaten[ai][LuftqualiDat]);
      
      let nMax = 0;
      let nMin = 9;
      TestVariable_1 = 0;
      for (  let  i = 0, ai = 0; i <= nZeilen - 2; i++, ai++) {       // Minimum und Maximum der Messwerte
          
          nMax = Math.max(nMax, arrWetterDaten[ai].length);
          nMin =  Math.min(nMin, arrWetterDaten[ai].length);
          
          if (  nDateninZeile = arrWetterDaten[ai].length) {
              TestVariable_1++;
              Temp_max = Math.max( Temp_max, parseFloat( arrWetterDaten[ai][TempDat] ));
              Temp_min = Math.min( Temp_min, parseFloat( arrWetterDaten[ai][TempDat] ));
              Feucht_max = Math.max( Feucht_max, parseFloat( arrWetterDaten[ai][FeuchtDat] ));
              Feucht_min= Math.min( Feucht_min, parseFloat( arrWetterDaten[ai][FeuchtDat] ));
              //LuftDruck_max = Math.max( LuftDruck_max, parseFloat( arrWetterDaten[ai][LuftdruckDat] ));
              //LuftDruck_min = Math.min( LuftDruck_min, parseFloat( arrWetterDaten[ai][LuftdruckDat] ));
              LuftQuali_max = Math.max( LuftQuali_max, parseFloat( arrWetterDaten[ai][LuftqualiDat] ));
              LuftQuali_min = Math.min( LuftQuali_min, parseFloat( arrWetterDaten[ai][LuftqualiDat] ));
          }
      }
      /*    Der höchste Luftdruck in Deutschland wurde mit 1060,8 hPa am 23. Januar 1907 in Greifswald gemessen, der niedrigste mit 954,4 hPa am 27. November 1983 in Emden.
       */
      if(Temp_max > 40) Temp_max = 40;
      LuftDruck_max = 1010; // 1060;
      LuftDruck_min = 940;    // 950;
      
      document.getElementById("sss_4").innerHTML = "TestVariable_1  " + TestVariable_1;
      
      document.getElementById("sss_2").innerHTML = "nMax: " + nMax + "   " + "nMin: " + nMin;
      document.getElementById("sss_3").innerHTML = "Temp_max: " + Temp_max + "   "+ Temp_min + " " + "nDateninZeile: " + nDateninZeile;
      /*
       Datum        Zeit      IP Quelle      Nr.   Temp  Feu  Druck      Quali        Quali   Text
       0             1              2               3       4       5        6             7               8        9           10          11
       28.03.2022 23:11 192.168.0.17 694 16.94 27.90 978.04 3115900.00 297.28 gut 28.03.2022 23:11
       eine Zeile hat 11 "Elemente", bei der Datenübertragung passieren Unterbrechungen,
       so daß Daten verloren gehen. ==> Die Daten fehlen oder stehen an der Falschen "Stelle".
       */
      
      
      // für die Skalierung Min- und Maxwerte
      // Math.ceil aufrunden, Math.floor abrunden
      if ( (Temp_max - Temp_min) < 14) {
          Temp_max = Temp_max + 7;
          Temp_min = Temp_min - 7;
      }
      Temp_max = Math.ceil(Temp_max);
      Temp_mitte = Math.ceil(Temp_min + ((Temp_max - Temp_min) / 2));
      Temp_min = Math.floor(Temp_min);
      Feucht_max = Math.ceil(Feucht_max);
      Feucht_min = Math.floor(Feucht_min);
      LuftDruck_max = Math.ceil(LuftDruck_max);
      LuftDruck_min = Math.floor(LuftDruck_min);
      LuftQuali_max = Math.ceil(LuftQuali_max);
      LuftQuali_min = Math.floor(LuftQuali_min);
      
      let TempWertInPixel = Y_DatenBereich / (Temp_max - Temp_min);
      let FeuchtWertInPixel = Y_DatenBereich / 100;
      let DruckWertInPixel = Y_DatenBereich / (LuftDruck_max - LuftDruck_min);
      let LuftQualiWertInPixel = Y_DatenBereich / (LuftQuali_max - LuftQuali_min);
      
      // Polyline leeren. Datenkurven
      arrPolylineTemp = [];
      arrPolylineFeucht = [];
      arrPolylineDruck = [];
      arrPolylineLuftquali = [];
      
      for ( i = 0, iPoly = 0;             // Verlauf der Kurven erstellen. Poliline
           i <= nZeilen - 2;
           i +=  nteDatum, iPoly++) {
          if(nDateninZeile == arrWetterDaten[i].length) {
              PixelWertT = Math.floor(  ((parseFloat( arrWetterDaten[i][TempDat] )
                                          - Temp_min) * TempWertInPixel) );
                                          PixelWertF = Math.floor(  ((parseFloat( arrWetterDaten[i][FeuchtDat] ) ) * FeuchtWertInPixel));
                                          PixelWertD = Math.floor(  ((parseFloat( arrWetterDaten[i][LuftdruckDat] )
                                                                      - LuftDruck_min) * DruckWertInPixel) );
                                                                      PixelWertQ = Math.floor(  ((parseFloat( arrWetterDaten[i][LuftqualiDat] )
                                                                                                  - LuftQuali_min) * LuftQualiWertInPixel));
                                                                                                  
                                                                                                  arrPolylineTemp.push( [X_DatenAnfang + iPoly, Y_DatenBereich - PixelWertT] );
                                                                                                  arrPolylineFeucht.push([X_DatenAnfang + iPoly,  Y_DatenBereich - PixelWertF]);
                                                                                                  arrPolylineDruck.push( [X_DatenAnfang + iPoly, Y_DatenBereich - PixelWertD] );
                                                                                                  arrPolylineLuftquali.push([X_DatenAnfang + iPoly,  Y_DatenBereich - PixelWertQ]);
                                                                                                  //document.getElementById("sss_4").innerHTML = "Darstellen:  "  + nZeilen;
                                                                                                  
          }
      }
           document.getElementById("Dim").innerHTML = "";
      
          DatumA = arrWetterDaten[0][DatumDat];
          DatumE =arrWetterDaten[nZeilen - 2][DatumDat];
          ZeitA = arrWetterDaten[0][ZeitDat];
          ZeitE =arrWetterDaten[nZeilen - 2][ZeitDat];
          document.getElementById("DatumA").innerHTML = DatumA;
          document.getElementById("ZeitA").innerHTML = ZeitA;
          document.getElementById("DatumE").innerHTML = DatumE;
          document.getElementById("ZeitE").innerHTML = ZeitE;
      
           switch (aktuelleKurve) {
               
               case "Temperatur":
               document.getElementById("polyline").setAttribute("stroke", "red" );
               document.getElementById("polyline").setAttribute("points", arrPolylineTemp );
               document.getElementById("maxWert").innerHTML = Temp_max + " °C";
               document.getElementById("mitteT").innerHTML =  Temp_mitte + " °C";
               document.getElementById("minWert").innerHTML = Temp_min + " °C";
               document.getElementById("TextKurve").innerHTML = "Temperatur";
               break;
               case "Luftfeuchtigkeit":
               document.getElementById("polyline").setAttribute("stroke", "blue" );
               document.getElementById("polyline").setAttribute("points", arrPolylineFeucht);
               document.getElementById("maxWert").innerHTML = "100 %";
               document.getElementById("mitteT").innerHTML =  "";
               document.getElementById("minWert").innerHTML = " 0 %";
               document.getElementById("TextKurve").innerHTML = "Luftfeuchtigkeit";
               break;
               case "Luftdruck":
               document.getElementById("polyline").setAttribute("stroke", "green" );
               document.getElementById("polyline").setAttribute("points", arrPolylineDruck);
               document.getElementById("maxWert").innerHTML = LuftDruck_max;
               document.getElementById("mitteT").innerHTML =  "";
               document.getElementById("minWert").innerHTML = LuftDruck_min;
               document.getElementById("Dim").innerHTML = " hPa";
               document.getElementById("TextKurve").innerHTML = "Luftdruck";
               break;
               case "Luftqualität":
               document.getElementById("polyline").setAttribute("stroke", "black" );
               document.getElementById("polyline").setAttribute("points", arrPolylineLuftquali);
               document.getElementById("maxWert").innerHTML = LuftQuali_max;
               document.getElementById("mitteT").innerHTML =  "";
               document.getElementById("minWert").innerHTML = LuftQuali_min;
               document.getElementById("Dim").innerHTML = " Ω";
               document.getElementById("TextKurve").innerHTML = "Luftqualiät";
               break;
           }
           
           
  }
