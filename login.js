$(function(){
  $('#loginBtn').on('click', function(){
    let identifier = $('#identifier').val().trim();
    let password = $('#password').val();

    if(!identifier || !password){
      $('#alert').html('<div class="alert alert-danger">All fields are required</div>');
      return;
    }

    // Later: AJAX to login.php
    $('#alert').html('<div class="alert alert-success">✅ Login successful </div>');
    setTimeout(() => { window.location = 'profile.html'; }, 1000);
  });
});