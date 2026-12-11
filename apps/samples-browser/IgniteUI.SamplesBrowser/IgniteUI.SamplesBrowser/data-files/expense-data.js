function getRandomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function getGridData(){
    var data = [
        {
            "Expenses": "Expense 1",
            "Jan": getRandomBetween(100, 400),
            "Feb": getRandomBetween(100, 400),
            "Mar": getRandomBetween(100, 400),
            "Apr": getRandomBetween(100, 400),
            "May": getRandomBetween(100, 400),
            "Jun": getRandomBetween(100, 400),
            "Jul": getRandomBetween(100, 400),
            "Aug": getRandomBetween(100, 400),
            "Sep": getRandomBetween(100, 400),
            "Oct": getRandomBetween(100, 400),
            "Nov": getRandomBetween(100, 400),
            "Dec": getRandomBetween(100, 400)
        },
        {
            "Expenses": "Expense 2",
            "Jan": getRandomBetween(100, 400),
            "Feb": getRandomBetween(100, 400),
            "Mar": getRandomBetween(100, 400),
            "Apr": getRandomBetween(100, 400),
            "May": getRandomBetween(100, 400),
            "Jun": getRandomBetween(100, 400),
            "Jul": getRandomBetween(100, 400),
            "Aug": getRandomBetween(100, 400),
            "Sep": getRandomBetween(100, 400),
            "Oct": getRandomBetween(100, 400),
            "Nov": getRandomBetween(100, 400),
            "Dec": getRandomBetween(100, 400)
        },
        {
            "Expenses": "Expense 3",
            "Jan": getRandomBetween(100, 400),
            "Feb": getRandomBetween(100, 400),
            "Mar": getRandomBetween(100, 400),
            "Apr": getRandomBetween(100, 400),
            "May": getRandomBetween(100, 400),
            "Jun": getRandomBetween(100, 400),
            "Jul": getRandomBetween(100, 400),
            "Aug": getRandomBetween(100, 400),
            "Sep": getRandomBetween(100, 400),
            "Oct": getRandomBetween(100, 400),
            "Nov": getRandomBetween(100, 400),
            "Dec": getRandomBetween(100, 400)
        },
        {
            "Expenses": "Expense 4",
            "Jan": getRandomBetween(100, 400),
            "Feb": getRandomBetween(100, 400),
            "Mar": getRandomBetween(100, 400),
            "Apr": getRandomBetween(100, 400),
            "May": getRandomBetween(100, 400),
            "Jun": getRandomBetween(100, 400),
            "Jul": getRandomBetween(100, 400),
            "Aug": getRandomBetween(100, 400),
            "Sep": getRandomBetween(100, 400),
            "Oct": getRandomBetween(100, 400),
            "Nov": getRandomBetween(100, 400),
            "Dec": getRandomBetween(100, 400)
        },
        {
            "Expenses": "Expense 5",
            "Jan": getRandomBetween(100, 400),
            "Feb": getRandomBetween(100, 400),
            "Mar": getRandomBetween(100, 400),
            "Apr": getRandomBetween(100, 400),
            "May": getRandomBetween(100, 400),
            "Jun": getRandomBetween(100, 400),
            "Jul": getRandomBetween(100, 400),
            "Aug": getRandomBetween(100, 400),
            "Sep": getRandomBetween(100, 400),
            "Oct": getRandomBetween(100, 400),
            "Nov": getRandomBetween(100, 400),
            "Dec": getRandomBetween(100, 400)
        }
    ];

    return data;
}

function getChartElementStructure() {
    var element = { "Month": "", "Expense1": 0, "Expense2": 0, "Expense3": 0, "Expense4": 0, "Expense5": 0 };
    return element;
}

function getChartData(data, months) {
    var chartData = [];
    for (var i = 0; i < 12; i++) {
        var element = getChartElementStructure();
        switch (i) {
            case 0: {
                element.Month = months[i];
                element.Expense1 = data[0].Jan;
                element.Expense2 = data[1].Jan;
                element.Expense3 = data[2].Jan;
                element.Expense4 = data[3].Jan;
                element.Expense5 = data[4].Jan;
                break;
            }
            case 1: {
                element.Month = months[i];
                element.Expense1 = data[0].Feb;
                element.Expense2 = data[1].Feb;
                element.Expense3 = data[2].Feb;
                element.Expense4 = data[3].Feb;
                element.Expense5 = data[4].Feb;
                break;
            }
            case 2: {
                element.Month = months[i];
                element.Expense1 = data[0].Mar;
                element.Expense2 = data[1].Mar;
                element.Expense3 = data[2].Mar;
                element.Expense4 = data[3].Mar;
                element.Expense5 = data[4].Mar;
                break;
            }
            case 3: {
                element.Month = months[i];
                element.Expense1 = data[0].Apr;
                element.Expense2 = data[1].Apr;
                element.Expense3 = data[2].Apr;
                element.Expense4 = data[3].Apr;
                element.Expense5 = data[4].Apr;
                break;
            }
            case 4: {
                element.Month = months[i];
                element.Expense1 = data[0].May;
                element.Expense2 = data[1].May;
                element.Expense3 = data[2].May;
                element.Expense4 = data[3].May;
                element.Expense5 = data[4].May;
                break;
            }
            case 5: {
                element.Month = months[i];
                element.Expense1 = data[0].Jun;
                element.Expense2 = data[1].Jun;
                element.Expense3 = data[2].Jun;
                element.Expense4 = data[3].Jun;
                element.Expense5 = data[4].Jun;
                break;
            }
            case 6: {
                element.Month = months[i];
                element.Expense1 = data[0].Jul;
                element.Expense2 = data[1].Jul;
                element.Expense3 = data[2].Jul;
                element.Expense4 = data[3].Jul;
                element.Expense5 = data[4].Jul;
                break;
            }
            case 7: {
                element.Month = months[i];
                element.Expense1 = data[0].Aug;
                element.Expense2 = data[1].Aug;
                element.Expense3 = data[2].Aug;
                element.Expense4 = data[3].Aug;
                element.Expense5 = data[4].Aug;
                break;
            }
            case 8: {
                element.Month = months[i];
                element.Expense1 = data[0].Sep;
                element.Expense2 = data[1].Sep;
                element.Expense3 = data[2].Sep;
                element.Expense4 = data[3].Sep;
                element.Expense5 = data[4].Sep;
                break;
            }
            case 9: {
                element.Month = months[i];
                element.Expense1 = data[0].Oct;
                element.Expense2 = data[1].Oct;
                element.Expense3 = data[2].Oct;
                element.Expense4 = data[3].Oct;
                element.Expense5 = data[4].Oct;
                break;
            }
            case 10: {
                element.Month = months[i];
                element.Expense1 = data[0].Nov;
                element.Expense2 = data[1].Nov;
                element.Expense3 = data[2].Nov;
                element.Expense4 = data[3].Nov;
                element.Expense5 = data[4].Nov;
                break;
            }
            case 11: {
                element.Month = months[i];
                element.Expense1 = data[0].Dec;
                element.Expense2 = data[1].Dec;
                element.Expense3 = data[2].Dec;
                element.Expense4 = data[3].Dec;
                element.Expense5 = data[4].Dec;
                break;
            }
        }
        chartData.add(element);        
    }

    return chartData;
}