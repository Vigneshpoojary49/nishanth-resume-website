$(function () {
  $('#year').text(new Date().getFullYear());
  $('.menu-toggle').on('click', function () {
    $('.nav').toggleClass('open');
  });
  $('#printBtn').on('click', function () {
    window.print();
  });
  $('#contactForm').on('submit', function (event) {
    event.preventDefault();
    const name = $('#name').val().trim();
    const email = $('#email').val().trim();
    const message = $('#message').val().trim();
    const subject = encodeURIComponent('Website enquiry from ' + name);
    const body = encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message);
    $('#formStatus').text('Opening your email application...');
    window.location.href = 'mailto:Diedara8828@gmail.com?subject=' + subject + '&body=' + body;
  });
});