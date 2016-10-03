<?php

$dbhost = '127.0.0.1';
$dbuser = 'tester';
$dbpass = 'tester';

$conn = mysql_connect($dbhost, $dbuser, $dbpass) or die(mysql_error());

$dbname = 'test';
mysql_select_db($dbname) or die (mysql_error());

$pageSize = 0;
$pageIndex = -1;

$childrequest = "";

$where = " WHERE ";
$orderBy = " ORDER BY ";

$multiSort = false;
$multiFilter = false;

$layout = "country";

$level = -1;

foreach ( $_GET as $key=>$value ) {
// translate the filtering, sorting and paging params to the SQL query 
	// handle paging
	if ($key == "psize") {
		$pageSize = $value;
	} else if ($key == "page") {
		$pageIndex = $value;
	}
	
	if ($key == "path") {
		$childrequest = $value;
	}
	
	if ($key == "layout" ) {
		$layout = $value;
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
	if ($key == "dbdepth") {
		$level = $value;
	}
}

if ($childrequest != "") {
	// parse the child request
	if ($layout == "children" || $layout == "children2") {
		$layout = "city";
		$q = "SELECT * FROM city";
		$arr =  split(":", $childrequest);
		if ($where != " WHERE ") {
			$where = $where . " AND CountryCode = '" . $arr[1] . "'";
		} else {
			$where = $where . " CountryCode = '" . $arr[1] . "'";
		}
		if ($where != " WHERE ") {
			$recQ = "SELECT COUNT(*) from city" . $where;
		} else {
			$recQ = "SELECT COUNT(*) from city";
		}
	}
} else {

	$q = "SELECT * FROM " . $layout;
	
	if ($where != " WHERE ") {
		$recQ = "SELECT COUNT(*) from country" . $where;
	 } else {
		$recQ = "SELECT COUNT(*) from country";
	 }
}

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

$data = mysql_query($q) or die(mysql_error()); 

 $recCount = mysql_query($recQ) or die (mysql_error());

$rows = array();
$count = 0;

while($r = mysql_fetch_assoc($data)) {

    $rows[] = $r;

	$children_data = mysql_query("SELECT * FROM city WHERE CountryCode = '" . $rows[$count]['Code']."'") or die(mysql_error()); 
	
	$children_rows = array();
	while($child = mysql_fetch_assoc($children_data)) {
		$children_rows[] = $child;
	}
    $second_level = array(); 
    $second_level_count = 0;
    
    foreach ($children_rows as $value) {
        $second_level[] = $value;
		if ($level >= 2 || $level == -1) {
			$second_level[$second_level_count]['children'] = $children_rows[0]; 
			$second_level[$second_level_count]['children2'] = $children_rows[0]; 
		} else {
			$second_level[$second_level_count]['children'] = array();
			$second_level[$second_level_count]['children2'] = array();
		}
        $second_level_count++;
    }
	if ($level >= 1 || $level == -1) {
		$rows[$count]['children'] = $second_level; 
		$rows[$count]['children2'] = $second_level;
	} else {
		$rows[$count]['children'] = array();
		$rows[$count]['children2'] = array();
	}
	$count++;
}
$arr = mysql_fetch_array($recCount);
$response = array("totalCount" => $arr[0], "records" => $rows);

header("Content-type: text/plain");
echo json_encode($response);

mysql_close($conn);

?>
