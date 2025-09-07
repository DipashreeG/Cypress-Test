describe('Test', () => {
    beforeEach(() => {
       cy.visit('https://example.cypress.io/todo');
         cy.fixture('profile').then(function(data)
        {
         this.data=data
       });
    });

     //npm install--save - dev cypress - file - upload




     it('fixture',() => {
    
     cy.get('#userame').type(this.data.email);
     cy.get('#password').type(this.data.password);



     

      //  import cypress-file - upload


        cy.get('input[type=file]').attachFile('filename.png');
        cy.get('input[value=Upload File]').click();
    })

});


describe('Fixture test',() => {
beforeEach(() =>{
   cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
   // cy.visit('https//example.cypress.io/todo');
   // cy.fixture('dip').then(function(data)
   // {
  //    this.data=data;
   // })
  })

  // after(()=> {
  //  cy.logOut();
  // });
  

 it.only('check fixture for username',() => {
   // cy.get('#username').type(this.data.username);
    //cy.get('#password').type(this.data.password);
    // Select the dropdown
    cy.get('#dropdown-class-example').select('Option2').should('have.value','option2');
    cy.get('#autocomplete').type('Ind');
    cy.get('.ui-menu-item div').each(($e1,index,$list) => {
     if($e1.text()=='India')
     {
        $e1.click();
     }
    
    })
     

    // select the common name selenium from column
     cy.contains('Web Table Example')
      .scrollIntoView()
      .should('be.visible');
    cy.get('#product td').each(($value) => {
      const text= $value.text().trim();

      if(text.includes('Selenium'))
        expect(text).to.include('Selenium');


    })
 })

 cy.request('GET','/api/login',{username:'user',password:'pass'}).then((response) => {
  expect(response.status).to.eq(200);
  expect(response.body).to.have.property('token');


 });


 it('check the dropdown',() => {
   cy.containst('web table').scrollIntoView().should('be.visible');
   cy.get('#product td').each(($dd) => {
    const ddtext= $dd.text().trim();
    if(ddtext.includes('selenium')){
      expect(ddtext).to.include('selenium')
    }
   })

 })

 cy.get('#xyz').type('ind');
 cy.get('').each(($e1,index,$list) => {
 if($e1.text()==india) {
    $e1.click();
 }

 })
});

cypress.command.add('login',(u,p) =>{
   cy.get('#username').type('dipashree');

})

cy.get('tr td:nth-child(2)').each($e1,index,$list).then(()=> {
  const d= $e1.text().trim();
  if(d.includes('selenium')) {
    expect(d).to.equal(selenium);
  }


  cy.get('element').type('ind');
  cy.get('ui.div').each(($e1,index,$list) => {
    if($e1.text()==india) {
      cy.wrap($e1).click();
    }
  })


})



