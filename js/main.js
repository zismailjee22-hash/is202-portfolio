// Zaara Ismailjee portfolio - small enhancements
document.addEventListener('DOMContentLoaded', function () {
  // Footer year
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }

  // Contact form: validate, then open the visitor's email app with a pre-filled message
  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        status.textContent = 'Please fix the highlighted fields and try again.';
        return;
      }
      var name = form.elements['name'].value.trim();
      var email = form.elements['email'].value.trim();
      var msg = form.elements['message'].value.trim();
      var subject = encodeURIComponent('Portfolio message from ' + name);
      var body = encodeURIComponent(msg + '\n\n- ' + name + ' (' + email + ')');
      status.textContent = 'Opening your email app with your message ready to send...';
      window.location.href = 'mailto:zismail1@umbc.edu?subject=' + subject + '&body=' + body;
    });
  }
});
