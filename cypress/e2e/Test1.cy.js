describe('Courses', () => {
  beforeEach(() => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
  })


  it('check the selenium text', () => {
    cy.contains('Web Table Example')
     .scrollIntoView()
     .should('be.visible');
 
      cy.get('#product td').each(($ht1) => {
        
  //const cellText = $cell.text().trim();
       if(ht1text.includes('Selenium')) {
         expect(ht1text).to.include('Selenium');
        }
      })
    

    })


  //});


  it('should select India', () => {
    cy.get('#autocomplete').should('be.visible');
    cy.get('#autocomplete').type('IND');
    cy.get('#ui-id-1').should('be.visible')
    cy.get('#ui-id-346').click();
  });

});


describe('Practice page', () => {
  beforeEach(() => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');

  })

  it('Verify that checkboxes', () => {
    cy.get('#checkBoxOption1').check().should('be.checked').and('have.value', 'option1');
    cy.get('#checkBoxOption1').uncheck().should('not.be.checked');
    cy.get('input[type="checkbox"]').check(['option2','option3']);
    
    // Select the dropdown
    cy.get('#dropdown-class-example').select('Option2').should('have.value','option2');
    
    //Dynamic dropdown
    cy.get('#autocomplete').type('ind')
    cy.get('.ui-menu-item div').each(($e1,index,$list) => {
      if($e1.text()==='India')
      {
        $e1.click();
      }
    
    })
  })


  // describe('Find all Selenium courses', () => {
  it('should find all courses with Selenium text', () => {
   // cy.visit('your-page-url'); // Replace with your actual page URL
    
    cy.contains('Web Table Example')
      .scrollIntoView()
      .should('be.visible'); // Ensure it's in view

    cy.get('#product td').each(($cell) => {
      const cellText = $cell.text().trim();

      if (cellText.includes('Selenium')) {
        cy.log(`Found: ${cellText}`);
        expect(cellText).to.include('Selenium');
      }
    });
  });
});

it.only('check the sign in button',() =>{
 
  cy.visit("https://www.amazon.in/");

  // Step 1: Check the Hello, sign in text
  cy.get('#nav-link-accountList-nav-line-1')
    .should('have.text', 'Hello, sign in');

  // Step 2: Hover over the "Account & Lists" menu
  cy.get('#nav-link-accountList')
    .trigger('mouseover');

  // Step 3: Verify the "Sign in" button is visible in the dropdown
  cy.get('span.nav-action-inner')
    .should('be.visible')
    .and('contain', 'Sign in');
});



//});



//});
