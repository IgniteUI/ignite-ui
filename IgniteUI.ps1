try
{
	npm install -g grunt-cli bower
	npm install
	npm cache clean
	grunt clean:all
	bower install
	grunt verify # jshint + instrumentation + qunit + coverage + send mail with errors
}
catch
{
	#do nothing
}