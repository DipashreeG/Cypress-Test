describe('check the new commands',() => {
beforEach(()=>{
    cy.session('admin-session',() => {
     cy.request('Post','/api/login',{
       email: 'admin@example.com',
       password: 'admin123'

    }).then((res) =>{
        }).then((res) => {
      window.localStorage.setItem('auth_token', res.body.token);
    });
  });
});
 });

  