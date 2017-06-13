
		//  Total number of appointments that will be generated
		var appointmentCount = 100;

		//  Total number of resources
		var resourceCount = 100;

		//  Number of months prior to the current one to span for appointments
		var monthsToSpanInPast = 1;

		//  Number of months following the current one to span for appointments
		var monthsToSpanInFuture = 1;
		avDaySel = 0;
		
			//  Generate test data
			//	var today = $.ig.Date.prototype.today();
			//	var firstOfThisMonth = $.ig.Date.prototype.fromValues(today.getFullYear(), $.ig.Date.prototype.getMonth(today), 1, 0, 0, 0, 0);
			//	var min = $.ig.Date.prototype.addMonths(firstOfThisMonth, monthsToSpanInPast * -1);
			//	var max = $.ig.Date.prototype.addMonths(firstOfThisMonth, monthsToSpanInFuture + 1);

			//	var ds = $.ig.DataSourceFactory.prototype.create1(min, max, appointmentCount, resourceCount);
				var appointments = new $.ig.DataSource({
				    primaryKey: "id",
				    dataSource: [
                        {
                            "resourceId": "grape",
                            "id": "ID_1",
                            "start": new Date("2017-04-08T11:00:00.000Z"),
                            "end": new Date("2017-04-08T12:00:00.000Z"),
                            "subject": "tusktorgjs",
                            "location": null,
                            "description":
                                "tvwgonioibinroxormobyngccpcxbriueybijbbwnvjgfusawqorsnlutmlfrvroihdlxrpmfwxskgtkjxmklkxlrxoebptouuub"
                        }, {
                            "resourceId": "lime",
                            "id": "ID_5",
                            "start": new Date("2017-04-24T12:45:00.000Z"),
                            "end": new Date("2017-04-24T14:45:00.000Z"),
                            "subject": "bsjdpaxsbq",
                            "location": null,
                            "description":
                                "bbdpwlceigmxaebveufvonhmsdfmltnrsfhxjkqkpxudqnwbibexfvtdqkytmautrveiqqiunhvjrsggxqfmaomfvbnsbwqgapgy"
                        }, {
                            "resourceId": "fuchsia",
                            "id": "ID_8",
                            "start": new Date("2017-04-30T11:00:00.000Z"),
                            "end": new Date("2017-04-30T12:00:00.000Z"),
                            "subject": "fuchsia",
                            "location": null,
                            "description":
                                "coxhtrvlutcsxneqrdvsrkiinwinfbkmjeaxwbldxbpmhfoauxscdufuirhtlwsowgtkicmuvhdwyvgutuafuxbotimkgcwpfjlo"
                        }, {
                            "resourceId": "sunflower",
                            "id": "ID_15",
                            "start": new Date("2017-04-10T05:45:00.000Z"),
                            "end": new Date("2017-04-10T06:15:00.000Z"),
                            "subject": "ogljkqnlcd",
                            "location": null,
                            "description":
                                "hjmgkjqhjlimtenhprufcshoycroiapifekbotokxjbrjmwbxbvqmrvqcimmsnrrsdweqadnqodnpcckpxbdonliodkjpdyxsxot"
                        }, {
                            "resourceId": "pumpkin",
                            "id": "ID_16",
                            "start": new Date("2017-04-03T12:45:00.000Z"),
                            "end": new Date("2017-04-03T13:45:00.000Z"),
                            "subject": "csgdsswfwi",
                            "location": null,
                            "description":
                                "fcdrpuyesebxpssugpkmdhgqcindaqliqjablmbbgjnisilvgtvnwwpuvslsddgvjavrdqwirlpulhgejudpwbbllkpwwnxhygwi"
                        }, {
                            "resourceId": "teal",
                            "id": "ID_17",
                            "start": new Date("2017-04-14T07:45:00.000Z"),
                            "end": new Date("2017-04-15T07:45:00.000Z"),
                            "subject": "fxlrjbherw",
                            "location": null,
                            "description":
                                "lmugicngukpsjiwrwvhggotguhovnhesqqgirpvojxgehpxgoxdrctjhgdmviituxfxwwkglbwkmpclfatvrpxdxmxadfxcyujif"
                        }, {
                            "resourceId": "leafy",
                            "id": "ID_19",
                            "start": new Date("2017-04-09T11:45:00.000Z"),
                            "end": new Date("2017-04-10T11:45:00.000Z"),
                            "subject": "lxnukfkwjf",
                            "location": null,
                            "description":
                                "mqtcwdiluhnhvbsydtfmkpdbhvtiohvqsyrargrfahjdodhdwmoeilarcxhmyjqqbmddtijenygbffpcuuquqilfnkkvwwupucmm"
                        }, {
                            "resourceId": "indigo",
                            "id": "ID_21",
                            "start": new Date("2017-04-25T13:15:00.000Z"),
                            "end": new Date("2017-04-27T13:15:00.000Z"),
                            "subject": "fxyceiwyuf",
                            "location": null,
                            "description":
                                "imdkkqfuyrgftxnvofntjvxlrnlywijkggxovqjtnbyqxuavwaqimdytbmbkrsncwyxwuwwrgugjwjmmtxtgyhlysjqfcfncvqce"
                        }, {
                            "resourceId": "skye",
                            "id": "ID_27",
                            "start": new Date("2017-04-19T09:45:00.000Z"),
                            "end": new Date("2017-04-19T09:55:00.000Z"),
                            "subject": "nqknxsbihk",
                            "location": null,
                            "description":
                                "qokcmrrdhnmbfijsocwiafpwertkuhsoostqxpwipygardbwwlapfuwcxkummuwgfetxkhsrsgnbkrahxgpyfiwssdlxnncjjowg"
                        }, {
                            "resourceId": "strawberry",
                            "id": "ID_29",
                            "start": new Date("2017-04-04T08:00:00.000Z"),
                            "end": new Date("2017-04-04T08:30:00.000Z"),
                            "subject": "hqvplmdnmw",
                            "location": null,
                            "description":
                                "todgwydkejcekwnsuotkhnmsivwtxsotbsduaeicorobgexjlhehcohvaisvmnpsmixvuippqjfudbjrdneyvfjomusykfsfvsct"
                        }, {
                            "resourceId": "chocolate",
                            "id": "ID_33",
                            "start": new Date("2017-04-02T06:45:00.000Z"),
                            "end": new Date("2017-04-03T06:45:00.000Z"),
                            "subject": "njljlwwvcc",
                            "location": null,
                            "description":
                                "tjyytrfvojdebpiflpgyqvevwebmvduocxwtfhbogduhpmeflgpyuhshylfgxjyfdtvwdmpdgvqkqyiqppvhadeokgjxnmunwlrs"
                        }, {
                            "resourceId": "resource-12",
                            "id": "ID_36",
                            "start": new Date("2017-04-26T13:45:00.000Z"),
                            "end": new Date("2017-04-26T21:45:00.000Z"),
                            "subject": "gdvqgwlgmf",
                            "location": null,
                            "description":
                                "xtpvkqmlqsgjlrhlgmmoujmbonnxwduvmjxltempeianwoqpsmbspegsyyubcelprepeqskxwirqnttpjltpxrummbuonrnrfmew"
                        }
				    ]
				});

				resources = [
                    {
                        id: "grape",
                        displayName: "Grape",
                        colorScheme: $.ig.scheduler.ScheduleResourceColorScheme.grape
                    },
                    {
                        id: "lime",
                        displayName: "Lime"
                    },
                    {
                        id: "fuchsia",
                        displayName: "Fuchsia"
                    },
                    {
                        id: "sunflower",
                        displayName: "Sunflower"
                    },
                    {
                        id: "pumpkin",
                        displayName: "Pumpkin"
                    },
                    {
                        id: "teal",
                        displayName: "Teal"
                    },
                    {
                        id: "leafy",
                        displayName: "Leafy"
                    },
                    {
                        id: "indigo",
                        displayName: "Indigo"
                    },
                    {
                        id: "skye",
                        displayName: "Skye"
                    },
                    {
                        id: "strawberry",
                        displayName: "Strawberry"
                    },
                    {
                        id: "chocolate",
                        displayName: "Chocolate"
                    }
				];

				appointments.dataBind();
				scheduleListDataSource = new $.ig.scheduler.ScheduleListDataSource();
				scheduleListDataSource.resourceItemsSource(resources);
				scheduleListDataSource.appointmentItemsSource(appointments);

				ds2 = new $.ig.DataSource({
				    primaryKey: "id",
				    rowAdded: function () {
				        console.log("added");
				    },
				    rowDeleted: function () {
				        console.log("deleted");
				    },
				    rowUpdated: function () {
				        console.log("update");
				    },
				    dataSource: [{
				        "resourceId": "grape",
				        "id": "ID_1",
				        "start": new Date("2017-04-08T11:00:00.000Z"),
				        "end": new Date("2017-04-08T12:00:00.000Z"),
				        "subject": "tusktorgjs",
				        "location": null,
				        "description": "tvwgonioibinroxormobyngccpcxbriueybijbbwnvjgfusawqorsnlutmlfrvroihdlxrpmfwxskgtkjxmklkxlrxoebptouuub"
				    }, {
				        "resourceId": "lime",
				        "id": "ID_5",
				        "start": new Date("2017-04-24T12:45:00.000Z"),
				        "end": new Date("2017-04-24T14:45:00.000Z"),
				        "subject": "bsjdpaxsbq",
				        "location": null,
				        "description": "bbdpwlceigmxaebveufvonhmsdfmltnrsfhxjkqkpxudqnwbibexfvtdqkytmautrveiqqiunhvjrsggxqfmaomfvbnsbwqgapgy"
				    }, {
				        "resourceId": "fuchsia",
				        "id": "ID_8",
				        "start": new Date("2017-04-30T11:00:00.000Z"),
				        "end": new Date("2017-04-30T12:00:00.000Z"),
				        "subject": "fuchsia",
				        "location": null,
				        "description": "coxhtrvlutcsxneqrdvsrkiinwinfbkmjeaxwbldxbpmhfoauxscdufuirhtlwsowgtkicmuvhdwyvgutuafuxbotimkgcwpfjlo"
				    }, {
				        "resourceId": "sunflower",
				        "id": "ID_15",
				        "start": new Date("2017-04-10T05:45:00.000Z"),
				        "end": new Date("2017-04-10T06:15:00.000Z"),
				        "subject": "ogljkqnlcd",
				        "location": null,
				        "description": "hjmgkjqhjlimtenhprufcshoycroiapifekbotokxjbrjmwbxbvqmrvqcimmsnrrsdweqadnqodnpcckpxbdonliodkjpdyxsxot"
				    }, {
				        "resourceId": "pumpkin",
				        "id": "ID_16",
				        "start": new Date("2017-04-03T12:45:00.000Z"),
				        "end": new Date("2017-04-03T13:45:00.000Z"),
				        "subject": "csgdsswfwi",
				        "location": null,
				        "description": "fcdrpuyesebxpssugpkmdhgqcindaqliqjablmbbgjnisilvgtvnwwpuvslsddgvjavrdqwirlpulhgejudpwbbllkpwwnxhygwi"
				    }, {
				        "resourceId": "teal",
				        "id": "ID_17",
				        "start": new Date("2017-04-14T07:45:00.000Z"),
				        "end": new Date("2017-04-15T07:45:00.000Z"),
				        "subject": "fxlrjbherw",
				        "location": null,
				        "description": "lmugicngukpsjiwrwvhggotguhovnhesqqgirpvojxgehpxgoxdrctjhgdmviituxfxwwkglbwkmpclfatvrpxdxmxadfxcyujif"
				    }, {
				        "resourceId": "leafy",
				        "id": "ID_19",
				        "start": new Date("2017-04-09T11:45:00.000Z"),
				        "end": new Date("2017-04-10T11:45:00.000Z"),
				        "subject": "lxnukfkwjf",
				        "location": null,
				        "description": "mqtcwdiluhnhvbsydtfmkpdbhvtiohvqsyrargrfahjdodhdwmoeilarcxhmyjqqbmddtijenygbffpcuuquqilfnkkvwwupucmm"
				    }, {
				        "resourceId": "indigo",
				        "id": "ID_21",
				        "start": new Date("2017-04-25T13:15:00.000Z"),
				        "end": new Date("2017-04-27T13:15:00.000Z"),
				        "subject": "fxyceiwyuf",
				        "location": null,
				        "description": "imdkkqfuyrgftxnvofntjvxlrnlywijkggxovqjtnbyqxuavwaqimdytbmbkrsncwyxwuwwrgugjwjmmtxtgyhlysjqfcfncvqce"
				    }, {
				        "resourceId": "skye",
				        "id": "ID_27",
				        "start": new Date("2017-04-19T09:45:00.000Z"),
				        "end": new Date("2017-04-19T09:55:00.000Z"),
				        "subject": "nqknxsbihk",
				        "location": null,
				        "description": "qokcmrrdhnmbfijsocwiafpwertkuhsoostqxpwipygardbwwlapfuwcxkummuwgfetxkhsrsgnbkrahxgpyfiwssdlxnncjjowg"
				    }, {
				        "resourceId": "strawberry",
				        "id": "ID_29",
				        "start": new Date("2017-04-04T08:00:00.000Z"),
				        "end": new Date("2017-04-04T08:30:00.000Z"),
				        "subject": "hqvplmdnmw",
				        "location": null,
				        "description": "todgwydkejcekwnsuotkhnmsivwtxsotbsduaeicorobgexjlhehcohvaisvmnpsmixvuippqjfudbjrdneyvfjomusykfsfvsct"
				    }, {
				        "resourceId": "chocolate",
				        "id": "ID_33",
				        "start": new Date("2017-04-02T06:45:00.000Z"),
				        "end": new Date("2017-04-03T06:45:00.000Z"),
				        "subject": "njljlwwvcc",
				        "location": null,
				        "description": "tjyytrfvojdebpiflpgyqvevwebmvduocxwtfhbogduhpmeflgpyuhshylfgxjyfdtvwdmpdgvqkqyiqppvhadeokgjxnmunwlrs"
				    }, {
				        "resourceId": "resource-12",
				        "id": "ID_36",
				        "start": new Date("2017-04-26T13:45:00.000Z"),
				        "end": new Date("2017-04-26T21:45:00.000Z"),
				        "subject": "gdvqgwlgmf",
				        "location": null,
				        "description": "xtpvkqmlqsgjlrhlgmmoujmbonnxwduvmjxltempeianwoqpsmbspegsyyubcelprepeqskxwirqnttpjltpxrummbuonrnrfmew"
				    }]
				});