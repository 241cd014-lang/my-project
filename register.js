$(function(){
  $('#registerBtn').on('click', function(){
    let username = $('#username').val().trim();
    let email = $('#email').val().trim();
    let password = $('#password').val();

    if(!username || !email || !password){
      $('#alert').html('<div class="alert alert-danger">All fields are required</div>');
      return;
    }

    // Later: AJAX to register.php
    $('#alert').html('<div class="alert alert-success">✅ Registered successfully </div>');
  });
});