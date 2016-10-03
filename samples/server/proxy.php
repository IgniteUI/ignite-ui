<?php

//header('Content-type: text/html');
//header('Content-type: application/json');

$url = "";

foreach ( $_GET as $key=>$value ) {

	if ($key == "url") {
		$url = $value;
	} else {
        // append to $url
		$value_tmp = str_replace(" ", "+", $value); 
        $url = $url . "&" . $key . "=" . $value_tmp;
		
    }
}

// Get that website's content
$handle = fopen($url, "r");

if ($handle) {
    while (!feof($handle)) {
        $buffer = fgets($handle, 4096);
        echo $buffer;
    }
    fclose($handle);
}


?>