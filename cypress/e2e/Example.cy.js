
describe('Test',() =>{
BeforeEach(() => {
 cy.visit('https://example.cypress.io/todo');
 cy.fixture('dip').then(function(data)
 {
    this.data= data;
 });
});

//});

it('Fixture',() => {
 cy.get('#username').type(this.data.username);
 cy.get('#password').type(this.data.Password);

});
}); 


it('check  for options',() => {
  cy.get('#autocomplete').type('ind')
  cy.get('.ui-menu-item div').each(($e1,index,$list) => {
    if($e1.text()=='India'){
        $e1.click();
    }

  })
    cy.get('select').select('option3').should('have.value','option3');
    cy.get('#checkBoxOption1').check().should('be.checked').and('have.value','option1');
    cy.get('#checkBoxOption1').uncheck().should('not.be.checked');
    cy.get('input[type="checkbox"]').check(['option2,option3']);
     cy.get('tr td:nth-child(2)').each(($e1) => {
     const text = $e1.text().trim();
      if (text.includes('selenium')) {
    expect(text).to.include('selenium');
  }
});

})


describe('POST and GET API for countries data', () => {
  beforeEach(function () {
    cy.fixture('countries').as('countriesData');
  });

  it('should POST country records then GET one by country name', function () {
    // Send POST requests for each country
    cy.wrap(this.countriesData).each((ctry) => {
    //this.countriesData.forEach((ctry) => {
      cy.request('POST', '/api/countries', ctry).then((postResp) => {
        expect(postResp.status).to.be.oneOf([200,201]);
        expect(postResp.body).to.have.property('Country', ctry.Country);
        expect(postResp.body.Data.Capital).to.equal(ctry.Data.Capital);

        const createdId = postResp.body.id;

        // Now GET the same record by ID
        cy.request('GET', `/api/countries/${createdId}`).then((getResp) => {
          expect(getResp.status).to.equal(200);
          expect(getResp.body.Data.Capital).to.equal(ctry.Data.Capital);
        });
      });
    });
  });
});
