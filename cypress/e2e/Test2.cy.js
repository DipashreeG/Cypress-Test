describe('Check',()=>{
beforeEach(() =>{
 cy.visit("https://www.flipkart.com/");
})



it('block',() => {

 cy.get('//span[text() ='Login']').click();


})


})


