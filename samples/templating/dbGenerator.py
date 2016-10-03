file = open('C:\\work\\NetAdvantage\\DEV\\jQuery\\2012.1\\Samples\\demos.dev\\templating\\DB3.js', 'w')
jsonOpen = '['
jsonClose = ']'
itemOpen = '{'
itemClose = '}'
itemDelimiter = ','
item1 = 'Text: "Text {0}"'
item2 = 'Value: {0}'
item3 = 'ImageUrl: "http://someurl.com/image{0}.jpg"'
item4 = 'NavigateUrl: "http://someurl.com/?item={0}"'
jsonSize = 10000

file.write('var DB2 = ' + jsonOpen)

for i in range(jsonSize):
	file.write(itemOpen + item1.format(i) + itemDelimiter + item2.format(i) + itemDelimiter + item3.format(i) + itemDelimiter + item4.format(i) + itemClose)
	if i < jsonSize - 1:
		file.write(itemDelimiter)
	file.write('\n')
	
file.write(jsonClose)
file.close()