$(function(){
  $('#saveBtn').on('click', function(){
    $('#alert').html('<div class="alert alert-success">✅ Profile updated </div>');
  });

  $('#logoutBtn').on('click', function(){
    $('#alert').html('<div class="alert alert-warning">🚪 Logged out</div>');
    setTimeout(() => { window.location = 'login.html'; }, 1000);
  });
});
