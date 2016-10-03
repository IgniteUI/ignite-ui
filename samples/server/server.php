<?php

$dbhost = '127.0.0.1'; // this is the MySQL IP
$dbuser = 'tester'; // those are the MySQL username & password 
$dbpass = 'tester';

// create the MySQL connection
$conn = mysql_connect($dbhost, $dbuser, $dbpass) or die(mysql_error());

$dbname = 'test';
mysql_select_db($dbname) or die (mysql_error());

$pageSize = 0;
$pageIndex = -1;

$where = " WHERE ";
$orderBy = " ORDER BY ";

$multiSort = false;
$multiFilter = false;

foreach ( $_GET as $key=>$value ) {
// translate the filtering, sorting and paging params to the SQL query 
	// handle paging
	if ($key == "psize") {
		$pageSize = $value;
	} else if ($key == "page") {
		$pageIndex = $value;
	}
	// handle sorting
	if (strpos($key, "sort(") >= 0 && strpos($key, "sort(") !== false) {
	
		if ($multiSort) {
		
			$orderBy = $orderBy . ", ";
		}
		$orderBy = $orderBy . substr(substr($key, 0, strlen($key)-1), strpos($key, "(") + 1) . " " . $value;
		$multiSort = true;
	}
	
	// handle filtering
	if (strpos($key, "filter(") >= 0 && strpos($key, "filter(") !== false) {
	
		if ($multiFilter) {
			$where = $where . " AND ";
		}
		
		$where = $where . substr(substr($key, 0, strlen($key)-1), strpos($key, "(") + 1) . " LIKE '%" . substr(substr($value, 0, strlen($value)-1), strpos($value, "(") + 1)  . "%'"; 
		
		$multiFilter = true;
	}
}

$q = "SELECT * FROM country";

// filtering first (WHERE)
if ($where != " WHERE ") {
	$q = $q . $where;
} 

if ($orderBy != " ORDER BY ") {
	// sorting (ORDER BY)
	$q = $q . $orderBy;
}

//paging (LIMIT)
if ($pageSize > 0 && $pageIndex >= 0) {
	$startIndex = $pageIndex * $pageSize;
	$q = $q . " LIMIT $startIndex, $pageSize";
}

//DEBUG
//echo $q;

$data = mysql_query($q) or die(mysql_error()); 
if ($where != " WHERE ") {
	$recQ = "SELECT COUNT(*) from country" . $where;
 } else {
    $recQ = "SELECT COUNT(*) from country";
 }
$recCount = mysql_query($recQ) or die (mysql_error());

$rows = array();
while($r = mysql_fetch_assoc($data)) {
    $rows[] = $r;
}
//header("Content-type: text/plain");
header("Content-type: application/json");
$arr = mysql_fetch_array($recCount);
$response = array("totalCount" => $arr[0], "records" => $rows);

echo json_encode($response);


mysql_close($conn);

?>

