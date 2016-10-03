<?php

$dbhost = '127.0.0.1';
$dbuser = 'tester';
$dbpass = 'tester';

$conn = mysql_connect($dbhost, $dbuser, $dbpass) or die(mysql_error());

$dbname = 'test';
mysql_select_db($dbname) or die (mysql_error());

$data = mysql_query("SELECT * FROM country") or die(mysql_error()); 

$rows = array();
while($r = mysql_fetch_assoc($data)) {
    $rows[] = $r;
}
header("Content-type: text/plain");
echo json_encode($rows);

mysql_close($conn);

?>

