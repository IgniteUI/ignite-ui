<?php

$dbhost = '127.0.0.1';
$dbuser = 'tester';
$dbpass = 'tester';

$conn = mysql_connect($dbhost, $dbuser, $dbpass) or die(mysql_error());

$dbname = 'test';
mysql_select_db($dbname) or die (mysql_error());

$data = mysql_query("SELECT * FROM country") or die(mysql_error()); 

$res = mysql_query("SELECT COUNT(*) AS count FROM country");
$row = mysql_fetch_array($res,MYSQL_ASSOC);
$count = $row['count'];


$i=0;
while($row = mysql_fetch_assoc($data)) {
   // $rows[] = $r;
    $response->rows[$i]['id']=$i;
	$response->records = $count;
	 $response->rows[$i]['cell']=array($row[Code],$row[Name],$row[Continent],$row[Region],$row[Population],$row[LifeExpectancy],$row[GNP], $row[HeadOfState], $row[Capital]);
	 $i++;
}
header("Content-type: text/plain");
echo json_encode($response);

mysql_close($conn);

?>

