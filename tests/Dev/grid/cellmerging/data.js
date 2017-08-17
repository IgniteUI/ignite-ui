var namedData = [
	{ "ProductID": "1", "UnitsInStock": "100", "ProductDescription": "Laptop", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "England", "Brand": "BasKeyboard" },
	{ "ProductID": "2", "UnitsInStock": "15", "ProductDescription": "Hamburger", "UnitPrice": "$ 10", "DateAdded": new Date(), "Country": "USA", "Brand": "KurgerBing" },
	{ "ProductID": "3", "UnitsInStock": "4356", "ProductDescription": "Beer", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Germany", "Brand": "Heineckola" },
	{ "ProductID": "4", "UnitsInStock": "32", "ProductDescription": "mobile phone", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Germany", "Brand": "Huiwei" },
	{ "ProductID": "5", "UnitsInStock": "65", "ProductDescription": "trainers", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "England", "Brand": "Jordans" },
	{ "ProductID": "6", "UnitsInStock": "25", "ProductDescription": "coffee cup", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Poland", "Brand": "IKEA" },
	{ "ProductID": "7", "UnitsInStock": "98", "ProductDescription": "BMW 323 CI", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Ukraine", "Brand": "Bavaria Tech" },
	{ "ProductID": "8", "UnitsInStock": "998", "ProductDescription": "mouse", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "France", "Brand": "Bavaria Tech" },
	{ "ProductID": "9", "UnitsInStock": "43", "ProductDescription": "keyboard", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Greece", "Brand": "Bavaria Tech" },
	{ "ProductID": "10", "UnitsInStock": "69", "ProductDescription": "fish", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Portugal", "Brand": "Fishy" },
	{ "ProductID": "11", "UnitsInStock": "100", "ProductDescription": "Laptop", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Russia", "Brand": "Dumbpad" },
	{ "ProductID": "12", "UnitsInStock": "15", "ProductDescription": "Hamburger", "UnitPrice": "$ 10", "DateAdded": new Date(), "Country": "Russia", "Brand": "KurgerBing" },
	{ "ProductID": "13", "UnitsInStock": "4356", "ProductDescription": "Beer", "UnitPrice": "$ 500", "DateAdded": new Date(), "Country": "Russia", "Brand": "Heineckola" },
	{ "ProductID": "14", "UnitsInStock": "32", "ProductDescription": "mobile phone", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Ukraine", "Brand": "Huiwei" },
	{ "ProductID": "15", "UnitsInStock": "65", "ProductDescription": "trainers", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Poland", "Brand": "Jordans" },
	{ "ProductID": "16", "UnitsInStock": "25", "ProductDescription": "coffee cup", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Holland", "Brand": "IKEA" },
	{ "ProductID": "17", "UnitsInStock": "98", "ProductDescription": "BMW 323 CI", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Germany", "Brand": "Bavaria Cars" },
	{ "ProductID": "18", "UnitsInStock": "998", "ProductDescription": "BMW 323 CI", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Germany", "Brand": "Bavaria Cars" },
	{ "ProductID": "19", "UnitsInStock": "43", "ProductDescription": "keyboard", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Belgium", "Brand": "DasKeyboard" },
	{ "ProductID": "20", "UnitsInStock": "69", "ProductDescription": "fish", "UnitPrice": "$ 1000", "DateAdded": new Date(), "Country": "Bulgaria", "Brand": "Fishy" }
]

var adventureWorksH = {
	"Records": [{
		"ProductID": 1,
		"Name": "Adjustable Race",
		"ProductNumber": "AR-5381",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 1,
				"LocationID": 1,
				"Shelf": "A",
				"Bin": 1,
				"Quantity": 408
			}, {
				"ProductID": 1,
				"LocationID": 6,
				"Shelf": "B",
				"Bin": 5,
				"Quantity": 324
			}, {
				"ProductID": 1,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 5,
				"Quantity": 353
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 2,
		"Name": "Bearing Ball",
		"ProductNumber": "BA-8327",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 2,
				"LocationID": 1,
				"Shelf": "A",
				"Bin": 2,
				"Quantity": 427
			}, {
				"ProductID": 2,
				"LocationID": 6,
				"Shelf": "B",
				"Bin": 1,
				"Quantity": 318
			}, {
				"ProductID": 2,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 6,
				"Quantity": 364
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 3,
		"Name": "BB Ball Bearing",
		"ProductNumber": "BE-2349",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 3,
				"LocationID": 1,
				"Shelf": "A",
				"Bin": 7,
				"Quantity": 585
			}, {
				"ProductID": 3,
				"LocationID": 6,
				"Shelf": "B",
				"Bin": 9,
				"Quantity": 443
			}, {
				"ProductID": 3,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 10,
				"Quantity": 324
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 4,
		"Name": "Headset Ball Bearings",
		"ProductNumber": "BE-2908",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 4,
				"LocationID": 1,
				"Shelf": "A",
				"Bin": 6,
				"Quantity": 512
			}, {
				"ProductID": 4,
				"LocationID": 6,
				"Shelf": "B",
				"Bin": 10,
				"Quantity": 422
			}, {
				"ProductID": 4,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 11,
				"Quantity": 388
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 316,
		"Name": "Blade",
		"ProductNumber": "BL-2036",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 316,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 11,
				"Quantity": 532
			}, {
				"ProductID": 316,
				"LocationID": 10,
				"Shelf": "B",
				"Bin": 1,
				"Quantity": 388
			}, {
				"ProductID": 316,
				"LocationID": 50,
				"Shelf": "B",
				"Bin": 8,
				"Quantity": 441
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 317,
		"Name": "LL Crankarm",
		"ProductNumber": "CA-5965",
		"Color": "Black",
		"ProductInventories": {
			"Records": [{
				"ProductID": 317,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 1,
				"Quantity": 283
			}, {
				"ProductID": 317,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 1,
				"Quantity": 158
			}, {
				"ProductID": 317,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 21,
				"Quantity": 152
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 318,
		"Name": "ML Crankarm",
		"ProductNumber": "CA-6738",
		"Color": "Black",
		"ProductInventories": {
			"Records": [{
				"ProductID": 318,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 2,
				"Quantity": 136
			}, {
				"ProductID": 318,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 2,
				"Quantity": 171
			}, {
				"ProductID": 318,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 22,
				"Quantity": 132
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 319,
		"Name": "HL Crankarm",
		"ProductNumber": "CA-7457",
		"Color": "Black",
		"ProductInventories": {
			"Records": [{
				"ProductID": 319,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 3,
				"Quantity": 308
			}, {
				"ProductID": 319,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 3,
				"Quantity": 184
			}, {
				"ProductID": 319,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 23,
				"Quantity": 305
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 320,
		"Name": "Chainring Bolts",
		"ProductNumber": "CB-2903",
		"Color": "Silver",
		"ProductInventories": {
			"Records": [{
				"ProductID": 320,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 4,
				"Quantity": 481
			}, {
				"ProductID": 320,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 4,
				"Quantity": 372
			}, {
				"ProductID": 320,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 24,
				"Quantity": 283
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 321,
		"Name": "Chainring Nut",
		"ProductNumber": "CN-6137",
		"Color": "Silver",
		"ProductInventories": {
			"Records": [{
				"ProductID": 321,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 6,
				"Quantity": 569
			}, {
				"ProductID": 321,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 6,
				"Quantity": 540
			}, {
				"ProductID": 321,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 26,
				"Quantity": 641
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 322,
		"Name": "Chainring",
		"ProductNumber": "CR-7833",
		"Color": "Black",
		"ProductInventories": {
			"Records": [{
				"ProductID": 322,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 7,
				"Quantity": 622
			}, {
				"ProductID": 322,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 7,
				"Quantity": 587
			}, {
				"ProductID": 322,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 27,
				"Quantity": 475
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 323,
		"Name": "Crown Race",
		"ProductNumber": "CR-9981",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 323,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 35,
				"Quantity": 603
			}, {
				"ProductID": 323,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 12,
				"Quantity": 568
			}, {
				"ProductID": 323,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 28,
				"Quantity": 513
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 324,
		"Name": "Chain Stays",
		"ProductNumber": "CS-2812",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 324,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 36,
				"Quantity": 585
			}, {
				"ProductID": 324,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 13,
				"Quantity": 568
			}, {
				"ProductID": 324,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 29,
				"Quantity": 476
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 325,
		"Name": "Decal 1",
		"ProductNumber": "DC-8732",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 325,
				"LocationID": 1,
				"Shelf": "H",
				"Bin": 1,
				"Quantity": 569
			}, {
				"ProductID": 325,
				"LocationID": 6,
				"Shelf": "G",
				"Bin": 1,
				"Quantity": 540
			}, {
				"ProductID": 325,
				"LocationID": 60,
				"Shelf": "A",
				"Bin": 1,
				"Quantity": 641
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 326,
		"Name": "Decal 2",
		"ProductNumber": "DC-9824",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 326,
				"LocationID": 1,
				"Shelf": "H",
				"Bin": 2,
				"Quantity": 622
			}, {
				"ProductID": 326,
				"LocationID": 6,
				"Shelf": "G",
				"Bin": 2,
				"Quantity": 587
			}, {
				"ProductID": 326,
				"LocationID": 60,
				"Shelf": "A",
				"Bin": 2,
				"Quantity": 475
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 327,
		"Name": "Down Tube",
		"ProductNumber": "DT-2377",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 327,
				"LocationID": 5,
				"Shelf": "K",
				"Bin": 1,
				"Quantity": 408
			}, {
				"ProductID": 327,
				"LocationID": 10,
				"Shelf": "F",
				"Bin": 1,
				"Quantity": 443
			}, {
				"ProductID": 327,
				"LocationID": 50,
				"Shelf": "B",
				"Bin": 9,
				"Quantity": 513
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 328,
		"Name": "Mountain End Caps",
		"ProductNumber": "EC-M092",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 328,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 8,
				"Quantity": 568
			}, {
				"ProductID": 328,
				"LocationID": 10,
				"Shelf": "D",
				"Bin": 1,
				"Quantity": 585
			}, {
				"ProductID": 328,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 14,
				"Quantity": 476
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 329,
		"Name": "Road End Caps",
		"ProductNumber": "EC-R098",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 329,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 9,
				"Quantity": 558
			}, {
				"ProductID": 329,
				"LocationID": 10,
				"Shelf": "D",
				"Bin": 2,
				"Quantity": 576
			}, {
				"ProductID": 329,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 15,
				"Quantity": 467
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 330,
		"Name": "Touring End Caps",
		"ProductNumber": "EC-T209",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 330,
				"LocationID": 5,
				"Shelf": "A",
				"Bin": 10,
				"Quantity": 548
			}, {
				"ProductID": 330,
				"LocationID": 10,
				"Shelf": "D",
				"Bin": 3,
				"Quantity": 566
			}, {
				"ProductID": 330,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 16,
				"Quantity": 457
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 331,
		"Name": "Fork End",
		"ProductNumber": "FE-3760",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 331,
				"LocationID": 5,
				"Shelf": "J",
				"Bin": 5,
				"Quantity": 574
			}, {
				"ProductID": 331,
				"LocationID": 10,
				"Shelf": "C",
				"Bin": 6,
				"Quantity": 441
			}, {
				"ProductID": 331,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 12,
				"Quantity": 390
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 332,
		"Name": "Freewheel",
		"ProductNumber": "FH-2981",
		"Color": "Silver",
		"ProductInventories": {
			"Records": [{
				"ProductID": 332,
				"LocationID": 5,
				"Shelf": "J",
				"Bin": 6,
				"Quantity": 344
			}, {
				"ProductID": 332,
				"LocationID": 10,
				"Shelf": "C",
				"Bin": 7,
				"Quantity": 233
			}, {
				"ProductID": 332,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 13,
				"Quantity": 267
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 341,
		"Name": "Flat Washer 1",
		"ProductNumber": "FW-1000",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 341,
				"LocationID": 1,
				"Shelf": "E",
				"Bin": 4,
				"Quantity": 372
			}, {
				"ProductID": 341,
				"LocationID": 50,
				"Shelf": "G",
				"Bin": 10,
				"Quantity": 392
			}, {
				"ProductID": 341,
				"LocationID": 60,
				"Shelf": "S",
				"Bin": 1,
				"Quantity": 339
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 342,
		"Name": "Flat Washer 6",
		"ProductNumber": "FW-1200",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 342,
				"LocationID": 1,
				"Shelf": "E",
				"Bin": 5,
				"Quantity": 369
			}, {
				"ProductID": 342,
				"LocationID": 50,
				"Shelf": "G",
				"Bin": 12,
				"Quantity": 388
			}, {
				"ProductID": 342,
				"LocationID": 60,
				"Shelf": "G",
				"Bin": 11,
				"Quantity": 336
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 343,
		"Name": "Flat Washer 2",
		"ProductNumber": "FW-1400",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 343,
				"LocationID": 1,
				"Shelf": "E",
				"Bin": 6,
				"Quantity": 568
			}, {
				"ProductID": 343,
				"LocationID": 50,
				"Shelf": "S",
				"Bin": 3,
				"Quantity": 606
			}, {
				"ProductID": 343,
				"LocationID": 60,
				"Shelf": "S",
				"Bin": 2,
				"Quantity": 499
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 344,
		"Name": "Flat Washer 9",
		"ProductNumber": "FW-3400",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 344,
				"LocationID": 1,
				"Shelf": "E",
				"Bin": 7,
				"Quantity": 358
			}, {
				"ProductID": 344,
				"LocationID": 50,
				"Shelf": "G",
				"Bin": 14,
				"Quantity": 332
			}, {
				"ProductID": 344,
				"LocationID": 60,
				"Shelf": "G",
				"Bin": 13,
				"Quantity": 382
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 345,
		"Name": "Flat Washer 4",
		"ProductNumber": "FW-3800",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 345,
				"LocationID": 1,
				"Shelf": "E",
				"Bin": 8,
				"Quantity": 321
			}, {
				"ProductID": 345,
				"LocationID": 50,
				"Shelf": "G",
				"Bin": 15,
				"Quantity": 315
			}, {
				"ProductID": 345,
				"LocationID": 60,
				"Shelf": "S",
				"Bin": 4,
				"Quantity": 300
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 346,
		"Name": "Flat Washer 3",
		"ProductNumber": "FW-5160",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 346,
				"LocationID": 1,
				"Shelf": "E",
				"Bin": 9,
				"Quantity": 585
			}, {
				"ProductID": 346,
				"LocationID": 50,
				"Shelf": "S",
				"Bin": 6,
				"Quantity": 476
			}, {
				"ProductID": 346,
				"LocationID": 60,
				"Shelf": "S",
				"Bin": 5,
				"Quantity": 641
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 347,
		"Name": "Flat Washer 8",
		"ProductNumber": "FW-5800",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 347,
				"LocationID": 1,
				"Shelf": "E",
				"Bin": 10,
				"Quantity": 318
			}, {
				"ProductID": 347,
				"LocationID": 50,
				"Shelf": "G",
				"Bin": 17,
				"Quantity": 246
			}, {
				"ProductID": 347,
				"LocationID": 60,
				"Shelf": "G",
				"Bin": 16,
				"Quantity": 332
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 348,
		"Name": "Flat Washer 5",
		"ProductNumber": "FW-7160",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 348,
				"LocationID": 1,
				"Shelf": "E",
				"Bin": 11,
				"Quantity": 323
			}, {
				"ProductID": 348,
				"LocationID": 50,
				"Shelf": "S",
				"Bin": 8,
				"Quantity": 251
			}, {
				"ProductID": 348,
				"LocationID": 60,
				"Shelf": "S",
				"Bin": 7,
				"Quantity": 337
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 349,
		"Name": "Flat Washer 7",
		"ProductNumber": "FW-9160",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 349,
				"LocationID": 1,
				"Shelf": "E",
				"Bin": 12,
				"Quantity": 328
			}, {
				"ProductID": 349,
				"LocationID": 50,
				"Shelf": "G",
				"Bin": 18,
				"Quantity": 256
			}, {
				"ProductID": 349,
				"LocationID": 60,
				"Shelf": "S",
				"Bin": 9,
				"Quantity": 342
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 350,
		"Name": "Fork Crown",
		"ProductNumber": "FC-3654",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 350,
				"LocationID": 5,
				"Shelf": "J",
				"Bin": 2,
				"Quantity": 622
			}, {
				"ProductID": 350,
				"LocationID": 10,
				"Shelf": "C",
				"Bin": 3,
				"Quantity": 406
			}, {
				"ProductID": 350,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 2,
				"Quantity": 313
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 351,
		"Name": "Front Derailleur Cage",
		"ProductNumber": "FC-3982",
		"Color": "Silver",
		"ProductInventories": {
			"Records": [{
				"ProductID": 351,
				"LocationID": 5,
				"Shelf": "J",
				"Bin": 3,
				"Quantity": 179
			}, {
				"ProductID": 351,
				"LocationID": 10,
				"Shelf": "C",
				"Bin": 4,
				"Quantity": 281
			}, {
				"ProductID": 351,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 3,
				"Quantity": 145
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 352,
		"Name": "Front Derailleur Linkage",
		"ProductNumber": "FL-2301",
		"Color": "Silver",
		"ProductInventories": {
			"Records": [{
				"ProductID": 352,
				"LocationID": 5,
				"Shelf": "J",
				"Bin": 10,
				"Quantity": 300
			}, {
				"ProductID": 352,
				"LocationID": 10,
				"Shelf": "C",
				"Bin": 1,
				"Quantity": 278
			}, {
				"ProductID": 352,
				"LocationID": 50,
				"Shelf": "A",
				"Bin": 20,
				"Quantity": 195
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 355,
		"Name": "Guide Pulley",
		"ProductNumber": "GP-0982",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 355,
				"LocationID": 1,
				"Shelf": "D",
				"Bin": 16,
				"Quantity": 276
			}, {
				"ProductID": 355,
				"LocationID": 6,
				"Shelf": "H",
				"Bin": 16,
				"Quantity": 257
			}, {
				"ProductID": 355,
				"LocationID": 50,
				"Shelf": "C",
				"Bin": 1,
				"Quantity": 289
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 356,
		"Name": "LL Grip Tape",
		"ProductNumber": "GT-0820",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 356,
				"LocationID": 1,
				"Shelf": "D",
				"Bin": 17,
				"Quantity": 262
			}, {
				"ProductID": 356,
				"LocationID": 6,
				"Shelf": "H",
				"Bin": 17,
				"Quantity": 243
			}, {
				"ProductID": 356,
				"LocationID": 50,
				"Shelf": "C",
				"Bin": 2,
				"Quantity": 275
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 357,
		"Name": "ML Grip Tape",
		"ProductNumber": "GT-1209",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 357,
				"LocationID": 1,
				"Shelf": "D",
				"Bin": 18,
				"Quantity": 248
			}, {
				"ProductID": 357,
				"LocationID": 6,
				"Shelf": "H",
				"Bin": 18,
				"Quantity": 228
			}, {
				"ProductID": 357,
				"LocationID": 50,
				"Shelf": "C",
				"Bin": 3,
				"Quantity": 260
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 358,
		"Name": "HL Grip Tape",
		"ProductNumber": "GT-2908",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 358,
				"LocationID": 1,
				"Shelf": "D",
				"Bin": 19,
				"Quantity": 233
			}, {
				"ProductID": 358,
				"LocationID": 6,
				"Shelf": "H",
				"Bin": 19,
				"Quantity": 214
			}, {
				"ProductID": 358,
				"LocationID": 50,
				"Shelf": "C",
				"Bin": 4,
				"Quantity": 246
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 359,
		"Name": "Thin-Jam Hex Nut 9",
		"ProductNumber": "HJ-1213",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 359,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 8,
				"Quantity": 369
			}, {
				"ProductID": 359,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 1,
				"Quantity": 360
			}, {
				"ProductID": 359,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 1,
				"Quantity": 374
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 360,
		"Name": "Thin-Jam Hex Nut 10",
		"ProductNumber": "HJ-1220",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 360,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 9,
				"Quantity": 363
			}, {
				"ProductID": 360,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 2,
				"Quantity": 353
			}, {
				"ProductID": 360,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 2,
				"Quantity": 368
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 361,
		"Name": "Thin-Jam Hex Nut 1",
		"ProductNumber": "HJ-1420",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 361,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 10,
				"Quantity": 499
			}, {
				"ProductID": 361,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 3,
				"Quantity": 601
			}, {
				"ProductID": 361,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 3,
				"Quantity": 531
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 362,
		"Name": "Thin-Jam Hex Nut 2",
		"ProductNumber": "HJ-1428",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 362,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 11,
				"Quantity": 377
			}, {
				"ProductID": 362,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 4,
				"Quantity": 315
			}, {
				"ProductID": 362,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 4,
				"Quantity": 334
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 363,
		"Name": "Thin-Jam Hex Nut 15",
		"ProductNumber": "HJ-3410",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 363,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 12,
				"Quantity": 499
			}, {
				"ProductID": 363,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 5,
				"Quantity": 643
			}, {
				"ProductID": 363,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 5,
				"Quantity": 619
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 364,
		"Name": "Thin-Jam Hex Nut 16",
		"ProductNumber": "HJ-3416",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 364,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 13,
				"Quantity": 368
			}, {
				"ProductID": 364,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 6,
				"Quantity": 358
			}, {
				"ProductID": 364,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 6,
				"Quantity": 326
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 365,
		"Name": "Thin-Jam Hex Nut 5",
		"ProductNumber": "HJ-3816",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 365,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 14,
				"Quantity": 411
			}, {
				"ProductID": 365,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 7,
				"Quantity": 691
			}, {
				"ProductID": 365,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 7,
				"Quantity": 619
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 366,
		"Name": "Thin-Jam Hex Nut 6",
		"ProductNumber": "HJ-3824",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 366,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 15,
				"Quantity": 318
			}, {
				"ProductID": 366,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 8,
				"Quantity": 299
			}, {
				"ProductID": 366,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 8,
				"Quantity": 412
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 367,
		"Name": "Thin-Jam Hex Nut 3",
		"ProductNumber": "HJ-5161",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 367,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 16,
				"Quantity": 643
			}, {
				"ProductID": 367,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 9,
				"Quantity": 689
			}, {
				"ProductID": 367,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 9,
				"Quantity": 569
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 368,
		"Name": "Thin-Jam Hex Nut 4",
		"ProductNumber": "HJ-5162",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 368,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 17,
				"Quantity": 369
			}, {
				"ProductID": 368,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 10,
				"Quantity": 360
			}, {
				"ProductID": 368,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 10,
				"Quantity": 374
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 369,
		"Name": "Thin-Jam Hex Nut 13",
		"ProductNumber": "HJ-5811",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 369,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 18,
				"Quantity": 363
			}, {
				"ProductID": 369,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 11,
				"Quantity": 353
			}, {
				"ProductID": 369,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 11,
				"Quantity": 368
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 370,
		"Name": "Thin-Jam Hex Nut 14",
		"ProductNumber": "HJ-5818",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 370,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 19,
				"Quantity": 252
			}, {
				"ProductID": 370,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 12,
				"Quantity": 155
			}, {
				"ProductID": 370,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 12,
				"Quantity": 476
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 371,
		"Name": "Thin-Jam Hex Nut 7",
		"ProductNumber": "HJ-7161",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 371,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 20,
				"Quantity": 585
			}, {
				"ProductID": 371,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 13,
				"Quantity": 649
			}, {
				"ProductID": 371,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 13,
				"Quantity": 547
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 372,
		"Name": "Thin-Jam Hex Nut 8",
		"ProductNumber": "HJ-7162",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 372,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 21,
				"Quantity": 281
			}, {
				"ProductID": 372,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 14,
				"Quantity": 344
			}, {
				"ProductID": 372,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 14,
				"Quantity": 272
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 373,
		"Name": "Thin-Jam Hex Nut 12",
		"ProductNumber": "HJ-9080",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 373,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 22,
				"Quantity": 284
			}, {
				"ProductID": 373,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 15,
				"Quantity": 347
			}, {
				"ProductID": 373,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 15,
				"Quantity": 275
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 374,
		"Name": "Thin-Jam Hex Nut 11",
		"ProductNumber": "HJ-9161",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 374,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 23,
				"Quantity": 288
			}, {
				"ProductID": 374,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 16,
				"Quantity": 350
			}, {
				"ProductID": 374,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 16,
				"Quantity": 278
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 375,
		"Name": "Hex Nut 5",
		"ProductNumber": "HN-1024",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 375,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 24,
				"Quantity": 291
			}, {
				"ProductID": 375,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 17,
				"Quantity": 353
			}, {
				"ProductID": 375,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 17,
				"Quantity": 281
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 376,
		"Name": "Hex Nut 6",
		"ProductNumber": "HN-1032",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 376,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 25,
				"Quantity": 585
			}, {
				"ProductID": 376,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 18,
				"Quantity": 649
			}, {
				"ProductID": 376,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 18,
				"Quantity": 547
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 377,
		"Name": "Hex Nut 16",
		"ProductNumber": "HN-1213",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 377,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 26,
				"Quantity": 249
			}, {
				"ProductID": 377,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 19,
				"Quantity": 299
			}, {
				"ProductID": 377,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 19,
				"Quantity": 393
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 378,
		"Name": "Hex Nut 17",
		"ProductNumber": "HN-1220",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 378,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 27,
				"Quantity": 244
			}, {
				"ProductID": 378,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 20,
				"Quantity": 294
			}, {
				"ProductID": 378,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 20,
				"Quantity": 388
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 379,
		"Name": "Hex Nut 7",
		"ProductNumber": "HN-1224",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 379,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 28,
				"Quantity": 323
			}, {
				"ProductID": 379,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 21,
				"Quantity": 897
			}, {
				"ProductID": 379,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 21,
				"Quantity": 691
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 380,
		"Name": "Hex Nut 8",
		"ProductNumber": "HN-1420",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 380,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 29,
				"Quantity": 156
			}, {
				"ProductID": 380,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 22,
				"Quantity": 264
			}, {
				"ProductID": 380,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 22,
				"Quantity": 350
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 381,
		"Name": "Hex Nut 9",
		"ProductNumber": "HN-1428",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 381,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 30,
				"Quantity": 163
			}, {
				"ProductID": 381,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 23,
				"Quantity": 270
			}, {
				"ProductID": 381,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 23,
				"Quantity": 356
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 382,
		"Name": "Hex Nut 22",
		"ProductNumber": "HN-3410",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 382,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 31,
				"Quantity": 169
			}, {
				"ProductID": 382,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 24,
				"Quantity": 276
			}, {
				"ProductID": 382,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 24,
				"Quantity": 363
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 383,
		"Name": "Hex Nut 23",
		"ProductNumber": "HN-3416",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 383,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 32,
				"Quantity": 587
			}, {
				"ProductID": 383,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 25,
				"Quantity": 676
			}, {
				"ProductID": 383,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 25,
				"Quantity": 638
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 384,
		"Name": "Hex Nut 12",
		"ProductNumber": "HN-3816",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 384,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 33,
				"Quantity": 299
			}, {
				"ProductID": 384,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 26,
				"Quantity": 217
			}, {
				"ProductID": 384,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 26,
				"Quantity": 304
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 385,
		"Name": "Hex Nut 13",
		"ProductNumber": "HN-3824",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 385,
				"LocationID": 1,
				"Shelf": "C",
				"Bin": 34,
				"Quantity": 619
			}, {
				"ProductID": 385,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 27,
				"Quantity": 526
			}, {
				"ProductID": 385,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 27,
				"Quantity": 633
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}, {
		"ProductID": 386,
		"Name": "Hex Nut 1",
		"ProductNumber": "HN-4402",
		"Color": null,
		"ProductInventories": {
			"Records": [{
				"ProductID": 386,
				"LocationID": 1,
				"Shelf": "D",
				"Bin": 1,
				"Quantity": 148
			}, {
				"ProductID": 386,
				"LocationID": 6,
				"Shelf": "R",
				"Bin": 28,
				"Quantity": 192
			}, {
				"ProductID": 386,
				"LocationID": 50,
				"Shelf": "E",
				"Bin": 28,
				"Quantity": 385
			}],
			"TotalRecordsCount": 0,
			"Metadata": {}
		}
	}]
};