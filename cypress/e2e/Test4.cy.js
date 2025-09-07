describe('API', () => {

  it('GET Booking by ID', () => {
    cy.request({
      method: 'GET',
      url: 'https://restful-booker.herokuapp.com/booking/1',   // Replace 1 with any valid booking id
      headers: { "Content-Type": "application/json" }
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('firstname')
      expect(response.body).to.have.property('lastname')
    })
  })

})
