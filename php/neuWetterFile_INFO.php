//
//  neuWetterFile_INFO.php
//  WetterDaten
//
//  Created by Falk Schmidt (Benutzer) on 20.11.26.
//

<?php
// 111111111111111111111111111   neuFile_INFO.php   1111111111111111111111111111111111
// 25. Juli 2026 14. Oktober 2026

// Info File Wetterdaten:   Anzahl Tage, Anfangsdatum, Enddatum .....

//echo document.getElementById("sss_5").innerHTML = "istda jemend?!";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $dir = rtrim($_POST['dir'] ?? '', "/ ") . '/';
    $file = basename($_POST['file'] ?? '');
    $tag = basename($_POST['tag'] ?? '');
    $prog = $_POST['prog'] ?? '';
    
    // Sicherheitsprüfung
    if (!file_exists($dir . $file)) {
        echo "❌ Datei nicht gefunden: " . htmlspecialchars($dir . $file);
        exit;
    }
    if (!is_executable($prog)) {
        echo "❌ Programm nicht ausführbar: " . htmlspecialchars($prog);
        exit;
    }
    $ttail ='tail -2 ';
    
    //$Wetterdaten = shell_exec($ttail . ' ' . escapeshellarg($dir . $file));  // O.K.
    //echo $Wetterdaten;
    // $command = escapeshellcmd($ttail) . ' ' .
    //            escapeshellarg($dir) .
    //           escapeshellarg($file);      // O.K.
    // $command = escapeshellcmd($ttail).' '.escapeshellarg($dir . $file);   // O.K.
    // $command = escapeshellcmd($ttail).' '.escapeshellarg($dir) .  escapeshellarg($file);  // O.K.
    
    
    //                      Befehl   |           dir              |                file
    // comand <= tail -1440 /home/falk Wetter/192.168.0.222-WetterDaten.txt
    
    //$command = escapeshellcmd($ttail).' '.escapeshellarg($dir . $file);   // O.K.
    //$output = shell_exec($command);
    //echo htmlspecialchars($output);
    //echo $ttail;
    
    //command = escapeshellcmd(escapeshellarg($prog .
    
    
    
   //$output = shell_exec('/home/falk/Wetter/Wetter_Programme/WetterDaten_aufbereiten_Tag/bin/Debug/./WetterDaten_aufbereiten_Tag 2>&1');   // O.K.
    //$output = shell_exec( htmlspecialchars($prog));    // O.K.
    $output = shell_exec( htmlspecialchars($prog . ' ' . htmlspecialchars($dir. ' ' . $file)));
    //$output = shell_exec('/home/falk/Wetter/Wetter_Programme/WetterDaten_aufbereiten_Tag/bin/Debug/./WetterDaten_aufbereiten_Tag');   // nein
   echo "<pre>$output</pre>";
    //echo "<pre>$ttail</pre>";
    //echo "<pre>$prog</pre>";
    
}
?>
