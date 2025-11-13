define([
  'handlebars'
], function (Handlebars) {

  Handlebars.registerHelper('inc', function (value) {
    return parseInt(value, 10) + 1;
  });
  Handlebars.registerHelper('inc2', function (value) {
    return parseInt(value, 10) + 2;
  });

});