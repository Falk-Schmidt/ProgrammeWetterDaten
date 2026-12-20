
<?php
// aktuelleWetterDaten_lesen_1.php          05.06.2026
// 14. März 2026 + Anregungen ChatGPT
// falk/programmieren/nicht vergessen/ChatGPT

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $dir  = rtrim($_POST['dir'] ?? '', "/ ") . '/';
    $file = basename($_POST['file'] ?? '');
    $tag  = trim($_POST['tag'] ?? '');
    $prog = trim($_POST['prog'] ?? '');

    // -------------------------
    // Grundprüfungen
    // -------------------------

    if (!is_dir($dir)) {
        exit("❌ Verzeichnis nicht gefunden: " . htmlspecialchars($dir));
    }

    if (!file_exists($dir . $file)) {
        exit("❌ Datei nicht gefunden: " . htmlspecialchars($dir . $file));
    }

    if (!is_file($prog) || !is_executable($prog)) {
        exit("❌ Programm nicht ausführbar: " . htmlspecialchars($prog));
    }

    // -------------------------
    // Hilfsfunktion: Command ausführen
    // -------------------------

    function run_command(array $command) {

        $descriptorSpec = [
            0 => ["pipe", "r"],
            1 => ["pipe", "w"],
            2 => ["pipe", "w"]
        ];

        $process = proc_open($command, $descriptorSpec, $pipes);

        if (!is_resource($process)) {
            return ["error" => "Prozess konnte nicht gestartet werden"];
        }

        fclose($pipes[0]);

        $stdout = stream_get_contents($pipes[1]);
        fclose($pipes[1]);

        $stderr = stream_get_contents($pipes[2]);
        fclose($pipes[2]);

        $exitCode = proc_close($process);

        return [
            "stdout" => $stdout,
            "stderr" => $stderr,
            "exit"   => $exitCode
        ];
    }

    // -------------------------
    // Datum prüfen
    // -------------------------

    $isValidDate = false;

    if (!empty($tag)) {

        if (preg_match('/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/', $tag, $m)) {

            $day   = (int)$m[1];
            $month = (int)$m[2];
            $year  = (int)$m[3];

            if (checkdate($month, $day, $year)) {

                $isValidDate = true;

                $tag = $day . '.' . sprintf('%02d', $month) . '.' . $year;
            }
        }
    }

    // -------------------------
    // Hauptlogik
    // -------------------------

    //echo "<h3>🚀 Start</h3>";
    $letzteZeilen = '-1440';
    
    if (empty($tag)) {          // Systenbefehl tail ausführen
        //$result = run_command(['tail', '-1440', $dir . $file]);
        $result = run_command(['tail', $letzteZeilen,  $dir . $file]);
        echo "<pre>" . htmlspecialchars($result['stdout']) . "</pre>";
    }
    elseif ($isValidDate) {     // Datum O.K.
        echo "📅 Lauf mit Datum: " . htmlspecialchars($tag) . "<br>";
    }
    else {
        exit("❌ Ungültiges Datum: " . htmlspecialchars($tag));
    }

    // -------------------------
    // Hauptprogramm starten für Daten eines gewünschten Tag lesen
    // -------------------------

    $command = [$prog, $dir, $file];

    if ($isValidDate) {
        $command[] = $tag;
    }

    $result = run_command($command);

    echo "<h3>🔎 Ergebnis</h3>";
    echo "<pre>" . htmlspecialchars($result['stdout']) . "</pre>";

    if (!empty($result['stderr'])) {
        echo "<h3>⚠️ Fehler</h3>";
        echo "<pre style='color:red'>" . htmlspecialchars($result['stderr']) . "</pre>";
    }

    echo "<p>🔢 Exit-Code: <strong>{$result['exit']}</strong></p>";
}
?>

